(function() {
	var A = Object.create, t = Object.defineProperty, e = Object.getOwnPropertyDescriptor, i = Object.getOwnPropertyNames, a = Object.getPrototypeOf, g = Object.prototype.hasOwnProperty, s = (A, t, e) => () => {
		if (e) throw e[0];
		try {
			return A && (t = A(A = 0)), t;
		} catch (i) {
			throw e = [i], i;
		}
	}, I = (A, t) => () => (t || (A((t = { exports: {} }).exports, t, t.exports), A = null), t.exports), r = (A, e) => {
		let i = {};
		for (var a in A) t(i, a, {
			get: A[a],
			enumerable: !0
		});
		return e || t(i, Symbol.toStringTag, { value: "Module" }), i;
	}, o = (s, I, r) => (r = null != s ? A(a(s)) : {}, ((A, a, s, I) => {
		if (a && "object" == typeof a || "function" == typeof a) for (var r, o = i(a), n = 0, B = o.length; n < B; n++) r = o[n], g.call(A, r) || void 0 === r || t(A, r, {
			get: ((A) => a[A]).bind(null, r),
			enumerable: !(I = e(a, r)) || I.enumerable
		});
		return A;
	})(!I && s && s.__esModule && g.call(s, "default") ? r : t(r, "default", {
		value: s,
		enumerable: !0
	}), s));
	function n(A) {
		return (t, ...e) => C(A, t, e);
	}
	function B(A, t) {
		return n(l(A, t).get);
	}
	const { apply: C, construct: E, defineProperty: h, get: Q, getOwnPropertyDescriptor: l, getPrototypeOf: c, has: u, ownKeys: f, set: d, setPrototypeOf: w } = Reflect, { EPSILON: y, MAX_SAFE_INTEGER: D, isFinite: m, isNaN: S } = Number, { iterator: p, species: G, toStringTag: M, for: N } = Symbol, _ = Object, { create: k, defineProperty: b, freeze: F, is: R } = _, L = _.prototype, U = (L.__lookupGetter__ && L.__lookupGetter__, _.hasOwn || L.hasOwnProperty, Array), v = (U.isArray, U.prototype), x = (v.join, v.push, v.toLocaleString, v[p]), Y = n(x), { abs: K, trunc: q } = Math, H = ArrayBuffer, J = (H.isView, H.prototype), P = (J.slice, B(J, "byteLength"), "undefined" != typeof SharedArrayBuffer ? SharedArrayBuffer : null), O = (P && B(P.prototype, "byteLength"), c(Uint8Array)), T = (O.from, O.prototype), j = (T[p], T.keys, T.values, T.entries, T.set, T.reverse, T.fill, T.copyWithin, T.sort, T.slice, T.subarray, B(T, "buffer"), B(T, "byteOffset"), B(T, "length"), B(T, M), Uint8Array), z = Uint16Array, Z = Uint32Array, W = Float32Array, V = c([][p]()), X = n(V.next), $ = n(function* () {}().next), AA = c(V), tA = DataView.prototype, eA = n(tA.getUint16), iA = (tA.setUint16, WeakSet.prototype), aA = (iA.add, iA.has, WeakMap), gA = aA.prototype, sA = n(gA.get), IA = (gA.has, n(gA.set)), rA = new aA(), oA = k(null, {
		next: { value: function() {
			const A = sA(rA, this);
			return X(A);
		} },
		[p]: { value: function() {
			return this;
		} }
	}), nA = new aA(), BA = k(AA, { next: {
		value: function() {
			const A = sA(nA, this);
			return $(A);
		},
		writable: !0,
		configurable: !0
	} });
	for (const NB of f(V)) "next" !== NB && b(BA, NB, l(V, NB));
	const CA = new H(4), EA = new W(CA), hA = new Z(CA), QA = new z(512), lA = new j(512);
	for (let NB = 0; NB < 256; ++NB) {
		const A = NB - 127;
		A < -24 ? (QA[NB] = 0, QA[256 | NB] = 32768, lA[NB] = 24, lA[256 | NB] = 24) : A < -14 ? (QA[NB] = 1024 >> -A - 14, QA[256 | NB] = 1024 >> -A - 14 | 32768, lA[NB] = -A - 1, lA[256 | NB] = -A - 1) : A <= 15 ? (QA[NB] = A + 15 << 10, QA[256 | NB] = A + 15 << 10 | 32768, lA[NB] = 13, lA[256 | NB] = 13) : A < 128 ? (QA[NB] = 31744, QA[256 | NB] = 64512, lA[NB] = 24, lA[256 | NB] = 24) : (QA[NB] = 31744, QA[256 | NB] = 64512, lA[NB] = 13, lA[256 | NB] = 13);
	}
	const cA = new Z(2048);
	for (let NB = 1; NB < 1024; ++NB) {
		let A = NB << 13, t = 0;
		for (; !(8388608 & A);) A <<= 1, t -= 8388608;
		A &= -8388609, t += 947912704, cA[NB] = A | t;
	}
	for (let NB = 1024; NB < 2048; ++NB) cA[NB] = 939524096 + (NB - 1024 << 13);
	const uA = new Z(64);
	for (let NB = 1; NB < 31; ++NB) uA[NB] = NB << 23;
	uA[31] = 1199570944, uA[32] = 2147483648;
	for (let NB = 33; NB < 63; ++NB) uA[NB] = 2147483648 + (NB - 32 << 23);
	uA[63] = 3347054592;
	const fA = new z(64);
	for (let NB = 1; NB < 64; ++NB) 32 !== NB && (fA[NB] = 1024);
	function dA(A, t, ...e) {
		return function(A) {
			const t = A >> 10;
			return hA[0] = cA[fA[t] + (1023 & A)] + uA[t], EA[0];
		}(eA(A, t, ...function(A) {
			if (A[p] === x && V.next === X) return A;
			const t = k(oA);
			return IA(rA, t, Y(A)), t;
		}(e)));
	}
	function wA(A, t, e) {
		const i = e && e.debug || !1;
		i && console.log("[xml-utils] getting " + t + " in " + A);
		const a = "object" == typeof A ? A.outer : A, g = a.slice(0, a.indexOf(">") + 1), s = ["\"", "'"];
		for (let I = 0; I < s.length; I++) {
			const A = s[I], e = t + "\\=" + A + "([^" + A + "]*)" + A;
			i && console.log("[xml-utils] pattern:", e);
			const a = new RegExp(e).exec(g);
			if (i && console.log("[xml-utils] match:", a), a) return a[1];
		}
	}
	function yA(A, t, e) {
		const i = new RegExp(t).exec(A.slice(e));
		return i ? e + i.index + i[0].length - 1 : -1;
	}
	function DA(A, t) {
		const e = new RegExp(t, "g"), i = A.match(e);
		return i ? i.length : 0;
	}
	function mA(A, t, e) {
		const i = e && e.debug || !1, a = !(e && !1 === typeof e.nested), g = e && e.startIndex || 0;
		i && console.log("[xml-utils] starting findTagByName with", t, " and ", e);
		const s = function(A, t, e) {
			const i = new RegExp(t).exec(A.slice(e));
			return i ? e + i.index : -1;
		}(A, `<${t}[ \n>/]`, g);
		if (i && console.log("[xml-utils] start:", s), -1 === s) return;
		const I = A.slice(s + t.length);
		let r = yA(I, "^[^<]*[ /]>", 0);
		const o = -1 !== r && "/" === I[r - 1];
		if (i && console.log("[xml-utils] selfClosing:", o), !1 === o) if (a) {
			let A = 0, e = 1, i = 0;
			for (; -1 !== (r = yA(I, "[ /]" + t + ">", A));) {
				const a = I.substring(A, r + 1);
				if (e += DA(a, "<" + t + "[ \n	>]"), i += DA(a, "</" + t + ">"), i >= e) break;
				A = r;
			}
		} else r = yA(I, "[ /]" + t + ">", 0);
		const n = s + t.length + r + 1;
		if (i && console.log("[xml-utils] end:", n), -1 === n) return;
		const B = A.slice(s, n);
		let C;
		return C = o ? null : B.slice(B.indexOf(">") + 1, B.lastIndexOf("<")), {
			inner: C,
			outer: B,
			start: s,
			end: n
		};
	}
	function SA(A) {
		const t = NA[A];
		if (void 0 === t) throw new RangeError(`Invalid field type: ${A}`);
		return t;
	}
	function pA(A, t, e, i = !1, a = !1) {
		kA[t] = A, bA[A] = {
			tag: A,
			name: t,
			type: "string" == typeof e ? MA[e] : e,
			isArray: i,
			eager: a
		};
	}
	function GA(A) {
		return "number" == typeof A ? A : kA[A];
	}
	var MA, NA, _A, kA, bA, FA, RA, LA, UA, vA, xA, YA = s(() => {
		MA = {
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
		}, NA = {
			[MA.BYTE]: 1,
			[MA.ASCII]: 1,
			[MA.SBYTE]: 1,
			[MA.UNDEFINED]: 1,
			[MA.SHORT]: 2,
			[MA.SSHORT]: 2,
			[MA.LONG]: 4,
			[MA.SLONG]: 4,
			[MA.FLOAT]: 4,
			[MA.IFD]: 4,
			[MA.RATIONAL]: 8,
			[MA.SRATIONAL]: 8,
			[MA.DOUBLE]: 8,
			[MA.LONG8]: 8,
			[MA.SLONG8]: 8,
			[MA.IFD8]: 8
		}, _A = {
			NewSubfileType: {
				tag: 254,
				type: MA.LONG,
				eager: !0
			},
			SubfileType: {
				tag: 255,
				type: MA.SHORT,
				eager: !0
			},
			ImageWidth: {
				tag: 256,
				type: MA.SHORT,
				eager: !0
			},
			ImageLength: {
				tag: 257,
				type: MA.SHORT,
				eager: !0
			},
			BitsPerSample: {
				tag: 258,
				type: MA.SHORT,
				isArray: !0,
				eager: !0
			},
			Compression: {
				tag: 259,
				type: MA.SHORT,
				eager: !0
			},
			PhotometricInterpretation: {
				tag: 262,
				type: MA.SHORT,
				eager: !0
			},
			Threshholding: {
				tag: 263,
				type: MA.SHORT
			},
			CellWidth: {
				tag: 264,
				type: MA.SHORT
			},
			CellLength: {
				tag: 265,
				type: MA.SHORT
			},
			FillOrder: {
				tag: 266,
				type: MA.SHORT
			},
			DocumentName: {
				tag: 269,
				type: MA.ASCII
			},
			ImageDescription: {
				tag: 270,
				type: MA.ASCII
			},
			Make: {
				tag: 271,
				type: MA.ASCII
			},
			Model: {
				tag: 272,
				type: MA.ASCII
			},
			StripOffsets: {
				tag: 273,
				type: MA.SHORT,
				isArray: !0
			},
			Orientation: {
				tag: 274,
				type: MA.SHORT
			},
			SamplesPerPixel: {
				tag: 277,
				type: MA.SHORT,
				eager: !0
			},
			RowsPerStrip: {
				tag: 278,
				type: MA.SHORT,
				eager: !0
			},
			StripByteCounts: {
				tag: 279,
				type: MA.LONG,
				isArray: !0
			},
			MinSampleValue: {
				tag: 280,
				type: MA.SHORT,
				isArray: !0
			},
			MaxSampleValue: {
				tag: 281,
				type: MA.SHORT,
				isArray: !0
			},
			XResolution: {
				tag: 282,
				type: MA.RATIONAL
			},
			YResolution: {
				tag: 283,
				type: MA.RATIONAL
			},
			PlanarConfiguration: {
				tag: 284,
				type: MA.SHORT,
				eager: !0
			},
			PageName: {
				tag: 285,
				type: MA.ASCII
			},
			XPosition: {
				tag: 286,
				type: MA.RATIONAL
			},
			YPosition: {
				tag: 287,
				type: MA.RATIONAL
			},
			FreeOffsets: {
				tag: 288,
				type: MA.LONG
			},
			FreeByteCounts: {
				tag: 289,
				type: MA.LONG
			},
			GrayResponseUnit: {
				tag: 290,
				type: MA.SHORT
			},
			GrayResponseCurve: {
				tag: 291,
				type: MA.SHORT,
				isArray: !0
			},
			T4Options: {
				tag: 292,
				type: MA.LONG
			},
			T6Options: {
				tag: 293,
				type: MA.LONG
			},
			ResolutionUnit: {
				tag: 296,
				type: MA.SHORT
			},
			PageNumber: {
				tag: 297,
				type: MA.SHORT,
				isArray: !0
			},
			TransferFunction: {
				tag: 301,
				type: MA.SHORT,
				isArray: !0
			},
			Software: {
				tag: 305,
				type: MA.ASCII
			},
			DateTime: {
				tag: 306,
				type: MA.ASCII
			},
			Artist: {
				tag: 315,
				type: MA.ASCII
			},
			HostComputer: {
				tag: 316,
				type: MA.ASCII
			},
			Predictor: {
				tag: 317,
				type: MA.SHORT
			},
			WhitePoint: {
				tag: 318,
				type: MA.RATIONAL,
				isArray: !0
			},
			PrimaryChromaticities: {
				tag: 319,
				type: MA.RATIONAL,
				isArray: !0
			},
			ColorMap: {
				tag: 320,
				type: MA.SHORT,
				isArray: !0
			},
			HalftoneHints: {
				tag: 321,
				type: MA.SHORT,
				isArray: !0
			},
			TileWidth: {
				tag: 322,
				type: MA.SHORT,
				eager: !0
			},
			TileLength: {
				tag: 323,
				type: MA.SHORT,
				eager: !0
			},
			TileOffsets: {
				tag: 324,
				type: MA.LONG,
				isArray: !0
			},
			TileByteCounts: {
				tag: 325,
				type: MA.SHORT,
				isArray: !0
			},
			InkSet: {
				tag: 332,
				type: MA.SHORT
			},
			InkNames: {
				tag: 333,
				type: MA.ASCII
			},
			NumberOfInks: {
				tag: 334,
				type: MA.SHORT
			},
			DotRange: {
				tag: 336,
				type: MA.BYTE,
				isArray: !0
			},
			TargetPrinter: {
				tag: 337,
				type: MA.ASCII
			},
			ExtraSamples: {
				tag: 338,
				type: MA.BYTE,
				isArray: !0,
				eager: !0
			},
			SampleFormat: {
				tag: 339,
				type: MA.SHORT,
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
				type: MA.SHORT,
				isArray: !0
			},
			JPEGProc: {
				tag: 512,
				type: MA.SHORT
			},
			JPEGInterchangeFormat: {
				tag: 513,
				type: MA.LONG
			},
			JPEGInterchangeFormatLngth: {
				tag: 514,
				type: MA.LONG
			},
			JPEGRestartInterval: {
				tag: 515,
				type: MA.SHORT
			},
			JPEGLosslessPredictors: {
				tag: 517,
				type: MA.SHORT,
				isArray: !0
			},
			JPEGPointTransforms: {
				tag: 518,
				type: MA.SHORT,
				isArray: !0
			},
			JPEGQTables: {
				tag: 519,
				type: MA.LONG,
				isArray: !0
			},
			JPEGDCTables: {
				tag: 520,
				type: MA.LONG,
				isArray: !0
			},
			JPEGACTables: {
				tag: 521,
				type: MA.LONG,
				isArray: !0
			},
			YCbCrCoefficients: {
				tag: 529,
				type: MA.RATIONAL,
				isArray: !0
			},
			YCbCrSubSampling: {
				tag: 530,
				type: MA.SHORT,
				isArray: !0
			},
			YCbCrPositioning: {
				tag: 531,
				type: MA.SHORT
			},
			ReferenceBlackWhite: {
				tag: 532,
				type: MA.LONG,
				isArray: !0
			},
			Copyright: {
				tag: 33432,
				type: MA.ASCII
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
				type: MA.LONG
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
				type: MA.ASCII,
				eager: !0
			},
			Photoshop: { tag: 34377 },
			ModelPixelScale: {
				tag: 33550,
				type: MA.DOUBLE,
				isArray: !0,
				eager: !0
			},
			ModelTiepoint: {
				tag: 33922,
				type: MA.DOUBLE,
				isArray: !0,
				eager: !0
			},
			ModelTransformation: {
				tag: 34264,
				type: MA.DOUBLE,
				isArray: !0,
				eager: !0
			},
			GeoKeyDirectory: {
				tag: 34735,
				type: MA.SHORT,
				isArray: !0,
				eager: !0
			},
			GeoDoubleParams: {
				tag: 34736,
				type: MA.DOUBLE,
				isArray: !0,
				eager: !0
			},
			GeoAsciiParams: {
				tag: 34737,
				type: MA.ASCII,
				eager: !0
			},
			LercParameters: {
				tag: 50674,
				eager: !0
			}
		}, kA = {}, bA = {};
		for (const [A, t] of Object.entries(_A)) {
			const e = t;
			pA(e.tag, e.name || A, e.type, e.isArray, e.eager);
		}
		FA = {
			WhiteIsZero: 0,
			BlackIsZero: 1,
			RGB: 2,
			Palette: 3,
			TransparencyMask: 4,
			CMYK: 5,
			YCbCr: 6,
			CIELab: 8,
			ICCLab: 9
		}, RA = {
			Unspecified: 0,
			Assocalpha: 1,
			Unassalpha: 2
		}, LA = {
			Version: 0,
			AddCompression: 1
		}, UA = {
			None: 0,
			Deflate: 1,
			Zstandard: 2
		}, vA = {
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
		}, xA = {};
		for (const [A, t] of Object.entries(vA)) xA[t] = parseInt(A, 10);
	});
	function KA(A, t) {
		let e = A.length - t, i = 0;
		do {
			for (let e = t; e > 0; e--) A[i + t] += A[i], i++;
			e -= t;
		} while (e > 0);
	}
	function qA(A, t, e) {
		let i = 0, a = A.length;
		const g = a / e;
		for (; a > t;) {
			for (let e = t; e > 0; --e) A[i + t] += A[i], ++i;
			a -= t;
		}
		const s = A.slice();
		for (let I = 0; I < g; ++I) for (let t = 0; t < e; ++t) A[e * I + t] = s[(e - t - 1) * g + I];
	}
	var HA, JA, PA, OA, TA, jA, zA, ZA = s(() => {}), WA = s(() => {
		ZA(), HA = class {
			constructor(A) {
				this.parameters = A;
			}
			decodeBlock(A) {
				throw new Error("decodeBlock not implemented");
			}
			async decode(A) {
				const t = await this.decodeBlock(A), { tileWidth: e, tileHeight: i, predictor: a, bitsPerSample: g, planarConfiguration: s } = this.parameters;
				return 1 !== a ? function(A, t, e, i, a, g) {
					if (!t || 1 === t) return A;
					for (let r = 0; r < a.length; ++r) {
						if (a[r] % 8 != 0) throw new Error("When decoding with predictor, only multiple of 8 bits are supported.");
						if (a[r] !== a[0]) throw new Error("When decoding with predictor, all samples must have the same size.");
					}
					const s = a[0] / 8, I = 2 === g ? 1 : a.length;
					for (let r = 0; r < i && !(r * I * e * s >= A.byteLength); ++r) {
						let i;
						if (2 === t) {
							switch (a[0]) {
								case 8:
									i = new Uint8Array(A, r * I * e * s, I * e * s);
									break;
								case 16:
									i = new Uint16Array(A, r * I * e * s, I * e * s / 2);
									break;
								case 32:
									i = new Uint32Array(A, r * I * e * s, I * e * s / 4);
									break;
								default: throw new Error(`Predictor 2 not allowed with ${a[0]} bits per sample.`);
							}
							KA(i, I);
						} else 3 === t && (i = new Uint8Array(A, r * I * e * s, I * e * s), qA(i, I, s));
					}
					return A;
				}(t, a, e, i, Array.isArray(g) || ArrayBuffer.isView(g) ? Array.from(g) : [g], s) : t;
			}
		};
	}), VA = r({ default: () => JA }), XA = s(() => {
		WA(), JA = class extends HA {
			decodeBlock(A) {
				return A;
			}
		};
	}), $A = r({ default: () => zA });
	function At(A, t) {
		for (let e = t.length - 1; e >= 0; e--) A.push(t[e]);
		return A;
	}
	var tt, et, it, at, gt, st, It, rt, ot, nt, Bt, Ct = s(() => {
		WA(), PA = 9, OA = 256, TA = 257, jA = 12, zA = class extends HA {
			decodeBlock(A) {
				return function(A) {
					const t = /* @__PURE__ */ new Uint16Array(4093), e = /* @__PURE__ */ new Uint8Array(4093);
					for (let h = 0; h <= 257; h++) t[h] = 4096, e[h] = h;
					let i = 258, a = PA, g = 0;
					function s() {
						i = 258, a = PA;
					}
					function I(A) {
						const t = function(A, t, e) {
							const i = t % 8, a = Math.floor(t / 8), g = 8 - i, s = t + e - 8 * (a + 1);
							let I = 8 * (a + 2) - (t + e);
							const r = 8 * (a + 2) - t;
							if (I = Math.max(0, I), a >= A.length) return console.warn("ran off the end of the buffer before finding EOI_CODE (end on input code)"), TA;
							let o = A[a] & 2 ** (8 - i) - 1;
							o <<= e - g;
							let n = o;
							if (a + 1 < A.length) {
								let t = A[a + 1] >>> I;
								t <<= Math.max(0, e - r), n += t;
							}
							if (s > 8 && a + 2 < A.length) {
								const i = 8 * (a + 3) - (t + e);
								n += A[a + 2] >>> i;
							}
							return n;
						}(A, g, a);
						return g += a, t;
					}
					function r(A, a) {
						return e[i] = a, t[i] = A, i++, i - 1;
					}
					function o(A) {
						const i = [];
						for (let a = A; 4096 !== a; a = t[a]) i.push(e[a]);
						return i;
					}
					const n = [];
					s();
					const B = new Uint8Array(A);
					let C, E = I(B);
					for (; E !== TA;) {
						if (E === OA) {
							for (s(), E = I(B); E === OA;) E = I(B);
							if (E === TA) break;
							if (E > OA) throw new Error(`corrupted code at scanline ${E}`);
							At(n, o(E)), C = E;
						} else if (E < i) {
							const A = o(E);
							At(n, A), void 0 !== C && r(C, A[A.length - 1]), C = E;
						} else {
							if (void 0 === C) throw new Error(`Invalid LZW code: ${E} with no previous code`);
							const A = o(C);
							if (!A) throw new Error(`Bogus entry. Not in dictionary, ${C} / ${i}, position: ${g}`);
							At(n, A), n.push(A[A.length - 1]), r(C, A[A.length - 1]), C = E;
						}
						i + 1 >= 2 ** a && (a === jA ? C = void 0 : a++), E = I(B);
					}
					return new Uint8Array(n);
				}(A).buffer;
			}
		};
	}), Et = r({ default: () => Bt });
	function ht(A, t) {
		let e = 0;
		const i = [];
		let a = 16;
		for (; a > 0 && !A[a - 1];) --a;
		i.push({
			children: [],
			index: 0
		});
		let g, s = i[0];
		for (let I = 0; I < a; I++) {
			for (let a = 0; a < A[I]; a++) {
				if (s = i.pop(), !s) throw new Error("buildHuffmanTable: codeLength mismatch");
				for (s.children[s.index] = t[e]; s.index > 0;) if (s = i.pop(), !s) throw new Error("buildHuffmanTable: codeLength mismatch");
				for (s.index++, i.push(s); i.length <= I;) i.push(g = {
					children: [],
					index: 0
				}), s.children[s.index] = g.children, s = g;
				e++;
			}
			I + 1 < a && (i.push(g = {
				children: [],
				index: 0
			}), s.children[s.index] = g.children, s = g);
		}
		return i[0].children;
	}
	function Qt(A, t, e, i, a, g, s, I, r) {
		const { mcusPerLine: o, progressive: n } = e;
		if (i.length > 1 && (void 0 === o || void 0 === e.mcusPerColumn)) throw new Error("Missing MCU dimensions");
		if (1 === i.length && (void 0 === i[0].blocksPerLine || void 0 === i[0].blocksPerColumn)) throw new Error("Missing block dimensions");
		const B = t;
		let C = t, E = 0, h = 0;
		function Q() {
			if (h > 0) return h--, E >> h & 1;
			if (E = A[C++], 255 === E) {
				const t = A[C++];
				if (t) throw new Error(`unexpected marker: ${(E << 8 | t).toString(16)}`);
			}
			return h = 7, E >>> 7;
		}
		function l(A) {
			if (!A) throw new Error("Huffman table not found");
			let t, e = A;
			for (; null !== (t = Q());) {
				const A = e[t];
				if ("number" == typeof A) return A;
				if ("object" != typeof A) throw new Error("invalid huffman sequence");
				e = A;
			}
			return null;
		}
		function c(A) {
			let t = A, e = 0;
			for (; t > 0;) {
				const A = Q();
				if (null === A) return;
				e = e << 1 | A, --t;
			}
			return e;
		}
		function u(A) {
			const t = c(A);
			if (void 0 !== t) return t >= 1 << A - 1 ? t : t + (-1 << A) + 1;
		}
		let f, d = 0, w = 0;
		function y(A, t, e, i, a) {
			const g = e % o, s = (e / o | 0) * A.v + i, I = g * A.h + a;
			if (!A.blocks) throw new Error("Missing blocks");
			t(A, A.blocks[s][I]);
		}
		function D(A, t, e) {
			const i = e / A.blocksPerLine | 0, a = e % A.blocksPerLine;
			if (!A.blocks) throw new Error("Missing blocks");
			t(A, A.blocks[i][a]);
		}
		const m = i.length;
		let S, p, G, M, N, _;
		_ = n ? 0 === g ? 0 === I ? function(A, t) {
			const e = l(A.huffmanTableDC);
			if (null === e) throw new Error("Huffman error");
			const i = u(e);
			if (void 0 === i) throw new Error("Unexpected end of data in DC coefficient decoding");
			const a = 0 === e ? 0 : i << r;
			void 0 === A.pred && (A.pred = 0), A.pred += a, t[0] = A.pred;
		} : function(A, t) {
			const e = Q();
			if (null === e) throw new Error("Unexpected end of data in DC coefficient decoding");
			t[0] |= e << r;
		} : 0 === I ? function(A, t) {
			if (d > 0) return void d--;
			let e = g;
			const i = s;
			for (; e <= i;) {
				const i = l(A.huffmanTableAC);
				if (null === i) throw new Error("Unexpected end of data in AC coefficient decoding");
				const a = 15 & i, g = i >> 4;
				if (0 === a) {
					if (g < 15) {
						const A = c(g);
						if (void 0 === A) throw new Error("Unexpected end of data in AC coefficient decoding");
						d = A + (1 << g) - 1;
						break;
					}
					e += 16;
				} else {
					e += g;
					const A = tt[e], i = u(a);
					if (void 0 === i) throw new Error("Unexpected end of data in AC coefficient decoding");
					t[A] = i * (1 << r), e++;
				}
			}
		} : function(A, t) {
			let e = g;
			const i = s;
			let a = 0;
			for (; e <= i;) {
				const i = tt[e], g = t[i] < 0 ? -1 : 1;
				switch (w) {
					case 0: {
						const t = l(A.huffmanTableAC);
						if (null === t) throw new Error("Unexpected end of data in AC coefficient decoding");
						const e = 15 & t;
						if (a = t >> 4, 0 === e) if (a < 15) {
							const A = c(a);
							if (void 0 === A) throw new Error("Unexpected end of data in AC coefficient decoding");
							d = A + (1 << a), w = 4;
						} else a = 16, w = 1;
						else {
							if (1 !== e) throw new Error("invalid ACn encoding");
							const A = u(e);
							if (void 0 === A) throw new Error("Unexpected end of data in AC coefficient decoding");
							f = A, w = a ? 2 : 3;
						}
						continue;
					}
					case 1:
					case 2:
						if (t[i]) {
							const A = Q();
							if (null === A) throw new Error("Unexpected end of data in AC coefficient decoding");
							t[i] += (A << r) * g;
						} else a--, 0 === a && (w = 2 === w ? 3 : 0);
						break;
					case 3:
						if (t[i]) {
							const A = Q();
							if (null === A) throw new Error("Unexpected end of data in AC coefficient decoding");
							t[i] += (A << r) * g;
						} else t[i] = f << r, w = 0;
						break;
					case 4: if (t[i]) {
						const A = Q();
						if (null === A) throw new Error("Unexpected end of data in AC coefficient decoding");
						t[i] += (A << r) * g;
					}
				}
				e++;
			}
			4 === w && (d--, 0 === d && (w = 0));
		} : function(A, t) {
			const e = l(A.huffmanTableDC);
			if (null === e) throw new Error("Huffman error");
			const i = 0 === e ? 0 : u(e);
			if (void 0 === i) throw new Error("Unexpected end of stream");
			void 0 === A.pred && (A.pred = 0), A.pred += i, t[0] = A.pred;
			let a = 1;
			for (; a < 64;) {
				const e = l(A.huffmanTableAC);
				if (null === e) throw new Error("Unexpected end of data in AC coefficient decoding");
				const i = 15 & e, g = e >> 4;
				if (0 === i) {
					if (g < 15) break;
					a += 16;
				} else {
					a += g;
					const A = tt[a], e = u(i);
					if (void 0 === e) throw new Error("Unexpected end of stream");
					t[A] = e, a++;
				}
			}
		};
		let k, b, F = 0;
		b = 1 === m ? i[0].blocksPerLine * i[0].blocksPerColumn : o * e.mcusPerColumn;
		const R = a || b;
		for (; F < b;) {
			for (p = 0; p < m; p++) i[p].pred = 0;
			if (d = 0, 1 === m) for (S = i[0], N = 0; N < R; N++) D(S, _, F), F++;
			else for (N = 0; N < R; N++) {
				for (p = 0; p < m; p++) {
					S = i[p];
					const { h: A, v: t } = S;
					for (G = 0; G < t; G++) for (M = 0; M < A; M++) y(S, _, F, G, M);
				}
				if (F++, F === b) break;
			}
			if (h = 0, k = A[C] << 8 | A[C + 1], k < 65280) throw new Error("marker was not found");
			if (!(k >= 65488 && k <= 65495)) break;
			C += 2;
		}
		return C - B;
	}
	function lt(A) {
		const t = [], { blocksPerLine: e, blocksPerColumn: i } = A;
		if (!e || !i || !A.blocks) throw new Error("Missing component data");
		const a = e << 3, g = /* @__PURE__ */ new Int32Array(64), s = /* @__PURE__ */ new Uint8Array(64);
		function I(t, e, i) {
			const a = A.quantizationTable;
			if (!a) throw new Error("No quantization table found");
			let g, s, I, r, o, n, B, C, E;
			const h = i;
			let Q = 0;
			for (; Q < 64; Q++) h[Q] = t[Q] * a[Q];
			for (Q = 0; Q < 8; ++Q) {
				const A = 8 * Q;
				0 !== h[1 + A] || 0 !== h[2 + A] || 0 !== h[3 + A] || 0 !== h[4 + A] || 0 !== h[5 + A] || 0 !== h[6 + A] || 0 !== h[7 + A] ? (g = rt * h[0 + A] + 128 >> 8, s = rt * h[4 + A] + 128 >> 8, I = h[2 + A], r = h[6 + A], o = ot * (h[1 + A] - h[7 + A]) + 128 >> 8, C = ot * (h[1 + A] + h[7 + A]) + 128 >> 8, n = h[3 + A] << 4, B = h[5 + A] << 4, E = g - s + 1 >> 1, g = g + s + 1 >> 1, s = E, E = I * It + r * st + 128 >> 8, I = I * st - r * It + 128 >> 8, r = E, E = o - B + 1 >> 1, o = o + B + 1 >> 1, B = E, E = C + n + 1 >> 1, n = C - n + 1 >> 1, C = E, E = g - r + 1 >> 1, g = g + r + 1 >> 1, r = E, E = s - I + 1 >> 1, s = s + I + 1 >> 1, I = E, E = o * gt + C * at + 2048 >> 12, o = o * at - C * gt + 2048 >> 12, C = E, E = n * it + B * et + 2048 >> 12, n = n * et - B * it + 2048 >> 12, B = E, h[0 + A] = g + C, h[7 + A] = g - C, h[1 + A] = s + B, h[6 + A] = s - B, h[2 + A] = I + n, h[5 + A] = I - n, h[3 + A] = r + o, h[4 + A] = r - o) : (E = rt * h[0 + A] + 512 >> 10, h[0 + A] = E, h[1 + A] = E, h[2 + A] = E, h[3 + A] = E, h[4 + A] = E, h[5 + A] = E, h[6 + A] = E, h[7 + A] = E);
			}
			for (Q = 0; Q < 8; ++Q) {
				const A = Q;
				0 !== h[8 + A] || 0 !== h[16 + A] || 0 !== h[24 + A] || 0 !== h[32 + A] || 0 !== h[40 + A] || 0 !== h[48 + A] || 0 !== h[56 + A] ? (g = rt * h[0 + A] + 2048 >> 12, s = rt * h[32 + A] + 2048 >> 12, I = h[16 + A], r = h[48 + A], o = ot * (h[8 + A] - h[56 + A]) + 2048 >> 12, C = ot * (h[8 + A] + h[56 + A]) + 2048 >> 12, n = h[24 + A], B = h[40 + A], E = g - s + 1 >> 1, g = g + s + 1 >> 1, s = E, E = I * It + r * st + 2048 >> 12, I = I * st - r * It + 2048 >> 12, r = E, E = o - B + 1 >> 1, o = o + B + 1 >> 1, B = E, E = C + n + 1 >> 1, n = C - n + 1 >> 1, C = E, E = g - r + 1 >> 1, g = g + r + 1 >> 1, r = E, E = s - I + 1 >> 1, s = s + I + 1 >> 1, I = E, E = o * gt + C * at + 2048 >> 12, o = o * at - C * gt + 2048 >> 12, C = E, E = n * it + B * et + 2048 >> 12, n = n * et - B * it + 2048 >> 12, B = E, h[0 + A] = g + C, h[56 + A] = g - C, h[8 + A] = s + B, h[48 + A] = s - B, h[16 + A] = I + n, h[40 + A] = I - n, h[24 + A] = r + o, h[32 + A] = r - o) : (E = rt * i[Q + 0] + 8192 >> 14, h[0 + A] = E, h[8 + A] = E, h[16 + A] = E, h[24 + A] = E, h[32 + A] = E, h[40 + A] = E, h[48 + A] = E, h[56 + A] = E);
			}
			for (Q = 0; Q < 64; ++Q) {
				const A = 128 + (h[Q] + 8 >> 4);
				e[Q] = A < 0 ? 0 : A > 255 ? 255 : A;
			}
		}
		for (let r = 0; r < i; r++) {
			const i = r << 3;
			for (let A = 0; A < 8; A++) t.push(new Uint8Array(a));
			for (let a = 0; a < e; a++) {
				I(A.blocks[r][a], s, g);
				let e = 0;
				const o = a << 3;
				for (let A = 0; A < 8; A++) {
					const a = t[i + A];
					for (let A = 0; A < 8; A++) a[o + A] = s[e++];
				}
			}
		}
		return t;
	}
	var ct, ut, ft, dt, wt, yt, Dt, mt, St, pt, Gt, Mt, Nt, _t, kt, bt, Ft, Rt, Lt, Ut, vt, xt, Yt, Kt, qt, Ht, Jt, Pt, Ot, Tt, jt, zt, Zt, Wt, Vt, Xt, $t, Ae, te, ee, ie, ae, ge, se, Ie, re, oe, ne, Be, Ce, Ee, he, Qe, le, ce, ue, fe, de, we, ye, De, me, Se, pe, Ge, Me, Ne, _e, ke, be, Fe, Re, Le, Ue, ve, xe, Ye, Ke, qe, He, Je, Pe, Oe, Te, je, ze, Ze, We, Ve, Xe, $e, Ai, ti, ei, ii, ai, gi, si, Ii, ri, oi, ni, Bi, Ci, Ei, hi, Qi, li, ci, ui, fi, di, wi, yi, Di, mi, Si, pi, Gi, Mi, Ni, _i, ki, bi, Fi, Ri, Li, Ui, vi, xi, Yi, Ki, qi, Hi, Ji, Pi, Oi, Ti, ji, zi, Zi, Wi, Vi, Xi, $i, Aa, ta, ea, ia, aa, ga, sa, Ia, ra, oa, na, Ba, Ca, Ea, ha, Qa, la, ca, ua, fa, da, wa, ya, Da, ma, Sa, pa, Ga, Ma, Na, _a, ka, ba, Fa = s(() => {
		WA(), tt = new Int32Array([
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
		]), et = 4017, it = 799, at = 3406, gt = 2276, st = 1567, It = 3784, rt = 5793, ot = 2896, nt = class {
			constructor() {
				this.jfif = null, this.adobe = null, this.resetInterval = 0, this.quantizationTables = [], this.huffmanTablesAC = [], this.huffmanTablesDC = [], this.frames = [];
			}
			resetFrames() {
				this.frames = [];
			}
			parse(A) {
				let t = 0;
				function e() {
					const e = A[t] << 8 | A[t + 1];
					return t += 2, e;
				}
				function i() {
					const i = e(), a = A.subarray(t, t + i - 2);
					return t += a.length, a;
				}
				function a(A) {
					let t, e, i = 0, a = 0;
					for (e in A.components) A.components.hasOwnProperty(e) && (t = A.components[e], i < t.h && (i = t.h), a < t.v && (a = t.v));
					const g = Math.ceil(A.samplesPerLine / 8 / i), s = Math.ceil(A.scanLines / 8 / a);
					for (e in A.components) if (A.components.hasOwnProperty(e)) {
						t = A.components[e];
						const I = Math.ceil(Math.ceil(A.samplesPerLine / 8) * t.h / i), r = Math.ceil(Math.ceil(A.scanLines / 8) * t.v / a), o = g * t.h, n = s * t.v, B = [];
						for (let A = 0; A < n; A++) {
							const A = [];
							for (let t = 0; t < o; t++) A.push(/* @__PURE__ */ new Int32Array(64));
							B.push(A);
						}
						t.blocksPerLine = I, t.blocksPerColumn = r, t.blocks = B;
					}
					A.maxH = i, A.maxV = a, A.mcusPerLine = g, A.mcusPerColumn = s;
				}
				let g = e();
				if (65496 !== g) throw new Error("SOI not found");
				for (g = e(); 65497 !== g;) {
					switch (g) {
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
							const A = i();
							65504 === g && 74 === A[0] && 70 === A[1] && 73 === A[2] && 70 === A[3] && 0 === A[4] && (this.jfif = {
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
							}), 65518 === g && 65 === A[0] && 100 === A[1] && 111 === A[2] && 98 === A[3] && 101 === A[4] && 0 === A[5] && (this.adobe = {
								version: A[6],
								flags0: A[7] << 8 | A[8],
								flags1: A[9] << 8 | A[10],
								transformCode: A[11]
							});
							break;
						}
						case 65499: {
							const i = e() + t - 2;
							for (; t < i;) {
								const i = A[t++], a = /* @__PURE__ */ new Int32Array(64);
								if (i >> 4) {
									if (i >> 4 != 1) throw new Error("DQT: invalid table spec");
									for (let A = 0; A < 64; A++) a[tt[A]] = e();
								} else for (let e = 0; e < 64; e++) a[tt[e]] = A[t++];
								this.quantizationTables[15 & i] = a;
							}
							break;
						}
						case 65472:
						case 65473:
						case 65474: {
							e();
							const i = {
								extended: 65473 === g,
								progressive: 65474 === g,
								precision: A[t++],
								scanLines: e(),
								samplesPerLine: e(),
								components: {},
								componentsOrder: [],
								maxH: 0,
								maxV: 0,
								mcusPerLine: 0,
								mcusPerColumn: 0
							}, s = A[t++];
							let I;
							for (let e = 0; e < s; e++) {
								I = A[t];
								const e = A[t + 1] >> 4, a = 15 & A[t + 1], g = A[t + 2];
								i.componentsOrder.push(I), i.components[I] = {
									h: e,
									v: a,
									quantizationIdx: g,
									blocksPerLine: 0,
									blocksPerColumn: 0,
									blocks: []
								}, t += 3;
							}
							a(i), this.frames.push(i);
							break;
						}
						case 65476: {
							const i = e();
							for (let e = 2; e < i;) {
								const i = A[t++], a = /* @__PURE__ */ new Uint8Array(16);
								let g = 0;
								for (let e = 0; e < 16; e++, t++) a[e] = A[t], g += a[e];
								const s = new Uint8Array(g);
								for (let e = 0; e < g; e++, t++) s[e] = A[t];
								e += 17 + g, i >> 4 ? this.huffmanTablesAC[15 & i] = ht(a, s) : this.huffmanTablesDC[15 & i] = ht(a, s);
							}
							break;
						}
						case 65501:
							e(), this.resetInterval = e();
							break;
						case 65498: {
							e();
							const i = A[t++], a = [], g = this.frames[0];
							for (let e = 0; e < i; e++) {
								const e = g.components[A[t++]], i = A[t++];
								e.huffmanTableDC = this.huffmanTablesDC[i >> 4], e.huffmanTableAC = this.huffmanTablesAC[15 & i], a.push(e);
							}
							const s = A[t++], I = A[t++], r = A[t++], o = Qt(A, t, g, a, this.resetInterval, s, I, r >> 4, 15 & r);
							t += o;
							break;
						}
						case 65535:
							255 !== A[t] && t--;
							break;
						default:
							if (255 === A[t - 3] && A[t - 2] >= 192 && A[t - 2] <= 254) {
								t -= 3;
								break;
							}
							throw new Error(`unknown JPEG marker ${g.toString(16)}`);
					}
					g = e();
				}
			}
			getResult() {
				const { frames: A } = this;
				if (0 === this.frames.length) throw new Error("no frames were decoded");
				this.frames.length > 1 && console.warn("more than one frame is not supported");
				for (let o = 0; o < this.frames.length; o++) {
					const A = this.frames[o].components;
					for (const t of Object.keys(A)) {
						const e = A[t].quantizationIdx;
						"number" == typeof e && (A[t].quantizationTable = this.quantizationTables[e], delete A[t].quantizationIdx);
					}
				}
				const t = A[0];
				if (!t.maxH || !t.maxV) throw new Error("Invalid frame dimensions");
				const { components: e, componentsOrder: i } = t, a = [], g = t.samplesPerLine, s = t.scanLines;
				for (let o = 0; o < i.length; o++) {
					const A = e[i[o]];
					a.push({
						lines: lt(A),
						scaleX: A.h / t.maxH,
						scaleY: A.v / t.maxV
					});
				}
				const I = new Uint8Array(g * s * a.length);
				let r = 0;
				for (let o = 0; o < s; ++o) for (let A = 0; A < g; ++A) for (let t = 0; t < a.length; ++t) {
					const e = a[t];
					I[r] = e.lines[0 | o * e.scaleY][0 | A * e.scaleX], ++r;
				}
				return I;
			}
		}, Bt = class extends HA {
			constructor(A) {
				super(A), this.reader = new nt(), A.JPEGTables && this.reader.parse(A.JPEGTables);
			}
			decodeBlock(A) {
				return this.reader.resetFrames(), this.reader.parse(new Uint8Array(A)), this.reader.getResult().buffer;
			}
		};
	});
	function Ra(A) {
		let t = A.length;
		for (; --t >= 0;) A[t] = 0;
	}
	function La(A, t, e, i, a) {
		this.static_tree = A, this.extra_bits = t, this.extra_base = e, this.elems = i, this.max_length = a, this.has_stree = A && A.length;
	}
	function Ua(A, t) {
		this.dyn_tree = A, this.max_code = 0, this.stat_desc = t;
	}
	function va(A, t, e, i, a) {
		this.good_length = A, this.max_lazy = t, this.nice_length = e, this.max_chain = i, this.func = a;
	}
	function xa() {
		this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = Ge, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, this.window = null, this.window_size = 0, this.prev = null, this.head = null, this.ins_h = 0, this.legacy_hash = 0, this.hash_size = 0, this.hash_bits = 0, this.hash_mask = 0, this.hash_shift = 0, this.block_start = 0, this.match_length = 0, this.prev_match = 0, this.match_available = 0, this.strstart = 0, this.match_start = 0, this.lookahead = 0, this.prev_length = 0, this.max_chain_length = 0, this.max_lazy_match = 0, this.level = 0, this.strategy = 0, this.good_match = 0, this.nice_match = 0, this.dyn_ltree = new Uint16Array(2 * Me), this.dyn_dtree = /* @__PURE__ */ new Uint16Array(122), this.bl_tree = /* @__PURE__ */ new Uint16Array(78), Ue(this.dyn_ltree), Ue(this.dyn_dtree), Ue(this.bl_tree), this.l_desc = null, this.d_desc = null, this.bl_desc = null, this.bl_count = /* @__PURE__ */ new Uint16Array(16), this.heap = /* @__PURE__ */ new Uint16Array(573), Ue(this.heap), this.heap_len = 0, this.heap_max = 0, this.depth = /* @__PURE__ */ new Uint16Array(573), Ue(this.depth), this.sym_buf = 0, this.lit_bufsize = 0, this.sym_next = 0, this.sym_end = 0, this.opt_len = 0, this.static_len = 0, this.matches = 0, this.insert = 0, this.bi_buf = 0, this.bi_valid = 0;
	}
	function Ya() {
		this.input = null, this.next_in = 0, this.avail_in = 0, this.total_in = 0, this.output = null, this.next_out = 0, this.avail_out = 0, this.total_out = 0, this.msg = "", this.state = null, this.data_type = 2, this.adler = 0;
	}
	function Ka(A) {
		this.options = Ii.assign({}, Di, A || {});
		let t = this.options;
		t.raw && t.windowBits > 0 ? t.windowBits = -t.windowBits : t.gzip && t.windowBits > 0 && t.windowBits < 16 && (t.windowBits += 16), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new Ci(), this.strm.avail_out = 0;
		let e = ai.deflateInit2(this.strm, t.level, t.method, t.windowBits, t.memLevel, t.strategy, t.legacyHash);
		if (e !== ui) throw new Error(ie[e]);
		if (t.header && ai.deflateSetHeader(this.strm, t.header), t.dictionary) {
			let A;
			if (A = "string" == typeof t.dictionary ? Bi.string2buf(t.dictionary) : "[object ArrayBuffer]" === Ei.call(t.dictionary) ? new Uint8Array(t.dictionary) : t.dictionary, e = ai.deflateSetDictionary(this.strm, A), e !== ui) throw new Error(ie[e]);
			this._dict_set = !0;
		}
	}
	function qa(A, t) {
		const e = new Ka(t);
		if (e.push(A, !0), e.err) throw e.msg || ie[e.err];
		return e.result;
	}
	function Ha(A, t) {
		return (t = t || {}).raw = !0, qa(A, t);
	}
	function Ja(A, t) {
		return (t = t || {}).gzip = !0, qa(A, t);
	}
	function Pa() {
		this.strm = null, this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = 0, this.offset = 0, this.extra = 0, this.lencode = null, this.distcode = null, this.lenbits = 0, this.distbits = 0, this.ncode = 0, this.nlen = 0, this.ndist = 0, this.have = 0, this.next = null, this.lens = /* @__PURE__ */ new Uint16Array(320), this.work = /* @__PURE__ */ new Uint16Array(288), this.lendyn = null, this.distdyn = null, this.sane = 0, this.back = 0, this.was = 0;
	}
	function Oa() {
		this.text = 0, this.time = 0, this.xflags = 0, this.os = 0, this.extra = null, this.extra_len = 0, this.name = "", this.comment = "", this.hcrc = 0, this.done = !1;
	}
	function Ta(A) {
		this.options = Ii.assign({}, ya, A || {});
		const t = this.options;
		t.raw && t.windowBits >= 0 && t.windowBits < 16 && (t.windowBits = -t.windowBits, 0 === t.windowBits && (t.windowBits = -15)), !(t.windowBits >= 0 && t.windowBits < 16) || A && A.windowBits || (t.windowBits += 32), t.windowBits > 15 && t.windowBits < 48 && (15 & t.windowBits || (t.windowBits |= 15)), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new Ci(), this.strm.avail_out = 0;
		let e = na.inflateInit2(this.strm, t.windowBits);
		if (e !== Qa) throw new Error(ie[e]);
		if (this.header = new Ba(), na.inflateGetHeader(this.strm, this.header), t.dictionary && ("string" == typeof t.dictionary ? t.dictionary = Bi.string2buf(t.dictionary) : "[object ArrayBuffer]" === Ca.call(t.dictionary) && (t.dictionary = new Uint8Array(t.dictionary)), t.raw && (e = na.inflateSetDictionary(this.strm, t.dictionary), e !== Qa))) throw new Error(ie[e]);
	}
	function ja(A, t) {
		const e = new Ta(t);
		if (e.push(A, !0), e.err) throw e.msg || ie[e.err];
		return e.result;
	}
	function za(A, t) {
		return (t = t || {}).raw = !0, ja(A, t);
	}
	var Za, Wa, Va, Xa, $a, Ag, tg, eg, ig, ag, gg, sg, Ig, rg, og, ng, Bg, Cg, Eg, hg, Qg, lg = s(() => {
		ct = new Uint8Array([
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
		]), ut = new Uint8Array([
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
		]), ft = new Uint8Array([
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
		]), dt = new Uint8Array([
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
		]), Ra(wt = new Array(576)), Ra(yt = new Array(60)), Ra(Dt = new Array(512)), Ra(mt = new Array(256)), Ra(St = new Array(29)), Ra(pt = new Array(30)), _t = (A) => A < 256 ? Dt[A] : Dt[256 + (A >>> 7)], kt = (A, t) => {
			A.pending_buf[A.pending++] = 255 & t, A.pending_buf[A.pending++] = t >>> 8 & 255;
		}, bt = (A, t, e) => {
			A.bi_valid > 16 - e ? (A.bi_buf |= t << A.bi_valid & 65535, kt(A, A.bi_buf), A.bi_buf = t >> 16 - A.bi_valid, A.bi_valid += e - 16) : (A.bi_buf |= t << A.bi_valid & 65535, A.bi_valid += e);
		}, Ft = (A, t, e) => {
			bt(A, e[2 * t], e[2 * t + 1]);
		}, Rt = (A, t) => {
			let e = 0;
			do
				e |= 1 & A, A >>>= 1, e <<= 1;
			while (--t > 0);
			return e >>> 1;
		}, Lt = (A) => {
			16 === A.bi_valid ? (kt(A, A.bi_buf), A.bi_buf = 0, A.bi_valid = 0) : A.bi_valid >= 8 && (A.pending_buf[A.pending++] = 255 & A.bi_buf, A.bi_buf >>= 8, A.bi_valid -= 8);
		}, Ut = (A, t) => {
			const e = t.dyn_tree, i = t.max_code, a = t.stat_desc.static_tree, g = t.stat_desc.has_stree, s = t.stat_desc.extra_bits, I = t.stat_desc.extra_base, r = t.stat_desc.max_length;
			let o, n, B, C, E, h, Q = 0;
			for (C = 0; C <= 15; C++) A.bl_count[C] = 0;
			for (e[2 * A.heap[A.heap_max] + 1] = 0, o = A.heap_max + 1; o < 573; o++) n = A.heap[o], C = e[2 * e[2 * n + 1] + 1] + 1, C > r && (C = r, Q++), e[2 * n + 1] = C, n > i || (A.bl_count[C]++, E = 0, n >= I && (E = s[n - I]), h = e[2 * n], A.opt_len += h * (C + E), g && (A.static_len += h * (a[2 * n + 1] + E)));
			if (0 !== Q) {
				do {
					for (C = r - 1; 0 === A.bl_count[C];) C--;
					A.bl_count[C]--, A.bl_count[C + 1] += 2, A.bl_count[r]--, Q -= 2;
				} while (Q > 0);
				for (C = r; 0 !== C; C--) for (n = A.bl_count[C]; 0 !== n;) B = A.heap[--o], B > i || (e[2 * B + 1] !== C && (A.opt_len += (C - e[2 * B + 1]) * e[2 * B], e[2 * B + 1] = C), n--);
			}
		}, vt = (A, t, e) => {
			const i = new Array(16);
			let a, g, s = 0;
			for (a = 1; a <= 15; a++) s = s + e[a - 1] << 1, i[a] = s;
			for (g = 0; g <= t; g++) {
				let t = A[2 * g + 1];
				0 !== t && (A[2 * g] = Rt(i[t]++, t));
			}
		}, xt = () => {
			let A, t, e, i, a;
			const g = new Array(16);
			for (e = 0, i = 0; i < 28; i++) for (St[i] = e, A = 0; A < 1 << ct[i]; A++) mt[e++] = i;
			for (mt[e - 1] = i, a = 0, i = 0; i < 16; i++) for (pt[i] = a, A = 0; A < 1 << ut[i]; A++) Dt[a++] = i;
			for (a >>= 7; i < 30; i++) for (pt[i] = a << 7, A = 0; A < 1 << ut[i] - 7; A++) Dt[256 + a++] = i;
			for (t = 0; t <= 15; t++) g[t] = 0;
			for (A = 0; A <= 143;) wt[2 * A + 1] = 8, A++, g[8]++;
			for (; A <= 255;) wt[2 * A + 1] = 9, A++, g[9]++;
			for (; A <= 279;) wt[2 * A + 1] = 7, A++, g[7]++;
			for (; A <= 287;) wt[2 * A + 1] = 8, A++, g[8]++;
			for (vt(wt, 287, g), A = 0; A < 30; A++) yt[2 * A + 1] = 5, yt[2 * A] = Rt(A, 5);
			Gt = new La(wt, ct, 257, 286, 15), Mt = new La(yt, ut, 0, 30, 15), Nt = new La(new Array(0), ft, 0, 19, 7);
		}, Yt = (A) => {
			let t = 0;
			for (; t < 286; t++) A.dyn_ltree[2 * t] = 0;
			for (t = 0; t < 30; t++) A.dyn_dtree[2 * t] = 0;
			for (t = 0; t < 19; t++) A.bl_tree[2 * t] = 0;
			A.dyn_ltree[512] = 1, A.opt_len = A.static_len = 0, A.sym_next = A.matches = 0;
		}, Kt = (A) => {
			A.bi_valid > 8 ? kt(A, A.bi_buf) : A.bi_valid > 0 && (A.pending_buf[A.pending++] = A.bi_buf), A.bi_buf = 0, A.bi_valid = 0;
		}, qt = (A, t, e, i) => {
			const a = 2 * t, g = 2 * e;
			return A[a] < A[g] || A[a] === A[g] && i[t] <= i[e];
		}, Ht = (A, t, e) => {
			const i = A.heap[e];
			let a = e << 1;
			for (; a <= A.heap_len && (a < A.heap_len && qt(t, A.heap[a + 1], A.heap[a], A.depth) && a++, !qt(t, i, A.heap[a], A.depth));) A.heap[e] = A.heap[a], e = a, a <<= 1;
			A.heap[e] = i;
		}, Jt = (A, t, e) => {
			let i, a, g, s, I = 0;
			if (0 !== A.sym_next) do
				i = 255 & A.pending_buf[A.sym_buf + I++], i += (255 & A.pending_buf[A.sym_buf + I++]) << 8, a = A.pending_buf[A.sym_buf + I++], 0 === i ? Ft(A, a, t) : (g = mt[a], Ft(A, g + 256 + 1, t), s = ct[g], 0 !== s && (a -= St[g], bt(A, a, s)), i--, g = _t(i), Ft(A, g, e), s = ut[g], 0 !== s && (i -= pt[g], bt(A, i, s)));
			while (I < A.sym_next);
			Ft(A, 256, t);
		}, Pt = (A, t) => {
			const e = t.dyn_tree, i = t.stat_desc.static_tree, a = t.stat_desc.has_stree, g = t.stat_desc.elems;
			let s, I, r, o = -1;
			for (A.heap_len = 0, A.heap_max = 573, s = 0; s < g; s++) 0 !== e[2 * s] ? (A.heap[++A.heap_len] = o = s, A.depth[s] = 0) : e[2 * s + 1] = 0;
			for (; A.heap_len < 2;) r = A.heap[++A.heap_len] = o < 2 ? ++o : 0, e[2 * r] = 1, A.depth[r] = 0, A.opt_len--, a && (A.static_len -= i[2 * r + 1]);
			for (t.max_code = o, s = A.heap_len >> 1; s >= 1; s--) Ht(A, e, s);
			r = g;
			do
				s = A.heap[1], A.heap[1] = A.heap[A.heap_len--], Ht(A, e, 1), I = A.heap[1], A.heap[--A.heap_max] = s, A.heap[--A.heap_max] = I, e[2 * r] = e[2 * s] + e[2 * I], A.depth[r] = (A.depth[s] >= A.depth[I] ? A.depth[s] : A.depth[I]) + 1, e[2 * s + 1] = e[2 * I + 1] = r, A.heap[1] = r++, Ht(A, e, 1);
			while (A.heap_len >= 2);
			A.heap[--A.heap_max] = A.heap[1], Ut(A, t), vt(e, o, A.bl_count);
		}, Ot = (A, t, e) => {
			let i, a, g = -1, s = t[1], I = 0, r = 7, o = 4;
			for (0 === s && (r = 138, o = 3), t[2 * (e + 1) + 1] = 65535, i = 0; i <= e; i++) a = s, s = t[2 * (i + 1) + 1], ++I < r && a === s || (I < o ? A.bl_tree[2 * a] += I : 0 !== a ? (a !== g && A.bl_tree[2 * a]++, A.bl_tree[32]++) : I <= 10 ? A.bl_tree[34]++ : A.bl_tree[36]++, I = 0, g = a, 0 === s ? (r = 138, o = 3) : a === s ? (r = 6, o = 3) : (r = 7, o = 4));
		}, Tt = (A, t, e) => {
			let i, a, g = -1, s = t[1], I = 0, r = 7, o = 4;
			for (0 === s && (r = 138, o = 3), i = 0; i <= e; i++) if (a = s, s = t[2 * (i + 1) + 1], !(++I < r && a === s)) {
				if (I < o) do
					Ft(A, a, A.bl_tree);
				while (0 !== --I);
				else 0 !== a ? (a !== g && (Ft(A, a, A.bl_tree), I--), Ft(A, 16, A.bl_tree), bt(A, I - 3, 2)) : I <= 10 ? (Ft(A, 17, A.bl_tree), bt(A, I - 3, 3)) : (Ft(A, 18, A.bl_tree), bt(A, I - 11, 7));
				I = 0, g = a, 0 === s ? (r = 138, o = 3) : a === s ? (r = 6, o = 3) : (r = 7, o = 4);
			}
		}, jt = (A) => {
			let t;
			for (Ot(A, A.dyn_ltree, A.l_desc.max_code), Ot(A, A.dyn_dtree, A.d_desc.max_code), Pt(A, A.bl_desc), t = 18; t >= 3 && 0 === A.bl_tree[2 * dt[t] + 1]; t--);
			return A.opt_len += 3 * (t + 1) + 5 + 5 + 4, t;
		}, zt = (A, t, e, i) => {
			let a;
			for (bt(A, t - 257, 5), bt(A, e - 1, 5), bt(A, i - 4, 4), a = 0; a < i; a++) bt(A, A.bl_tree[2 * dt[a] + 1], 3);
			Tt(A, A.dyn_ltree, t - 1), Tt(A, A.dyn_dtree, e - 1);
		}, Zt = (A) => {
			let t = 4093624447, e = 0;
			for (; e <= 31; e++, t >>>= 1) if (1 & t && 0 !== A.dyn_ltree[2 * e]) return 0;
			if (0 !== A.dyn_ltree[18] || 0 !== A.dyn_ltree[20] || 0 !== A.dyn_ltree[26]) return 1;
			for (e = 32; e < 256; e++) if (0 !== A.dyn_ltree[2 * e]) return 1;
			return 0;
		}, Wt = !1, Xt = (A, t, e, i) => {
			let a, g, s = 0;
			A.level > 0 ? (2 === A.strm.data_type && (A.strm.data_type = Zt(A)), Pt(A, A.l_desc), Pt(A, A.d_desc), s = jt(A), a = A.opt_len + 3 + 7 >>> 3, g = A.static_len + 3 + 7 >>> 3, g <= a && (a = g)) : a = g = e + 5, e + 4 <= a && -1 !== t ? Vt(A, t, e, i) : 4 === A.strategy || g === a ? (bt(A, 2 + (i ? 1 : 0), 3), Jt(A, wt, yt)) : (bt(A, 4 + (i ? 1 : 0), 3), zt(A, A.l_desc.max_code + 1, A.d_desc.max_code + 1, s + 1), Jt(A, A.dyn_ltree, A.dyn_dtree)), Yt(A), i && Kt(A);
		}, $t = {
			_tr_init: (A) => {
				Wt || (xt(), Wt = !0), A.l_desc = new Ua(A.dyn_ltree, Gt), A.d_desc = new Ua(A.dyn_dtree, Mt), A.bl_desc = new Ua(A.bl_tree, Nt), A.bi_buf = 0, A.bi_valid = 0, Yt(A);
			},
			_tr_stored_block: Vt = (A, t, e, i) => {
				bt(A, 0 + (i ? 1 : 0), 3), Kt(A), kt(A, e), kt(A, ~e), e && A.pending_buf.set(A.window.subarray(t, t + e), A.pending), A.pending += e;
			},
			_tr_flush_block: Xt,
			_tr_tally: (A, t, e) => (A.pending_buf[A.sym_buf + A.sym_next++] = t, A.pending_buf[A.sym_buf + A.sym_next++] = t >> 8, A.pending_buf[A.sym_buf + A.sym_next++] = e, 0 === t ? A.dyn_ltree[2 * e]++ : (A.matches++, t--, A.dyn_ltree[2 * (mt[e] + 256 + 1)]++, A.dyn_dtree[2 * _t(t)]++), A.sym_next === A.sym_end),
			_tr_align: (A) => {
				bt(A, 2, 3), Ft(A, 256, wt), Lt(A);
			}
		}, Ae = (A, t, e, i) => {
			let a = 65535 & A, g = A >>> 16 & 65535, s = 0;
			for (; 0 !== e;) {
				s = e > 2e3 ? 2e3 : e, e -= s;
				do
					a = a + t[i++] | 0, g = g + a | 0;
				while (--s);
				a %= 65521, g %= 65521;
			}
			return a | g << 16;
		}, te = new Uint32Array((() => {
			let A, t = [];
			for (var e = 0; e < 256; e++) {
				A = e;
				for (var i = 0; i < 8; i++) A = 1 & A ? 3988292384 ^ A >>> 1 : A >>> 1;
				t[e] = A;
			}
			return t;
		})()), ee = (A, t, e, i) => {
			const a = te, g = i + e;
			A ^= -1;
			for (let s = i; s < g; s++) A = A >>> 8 ^ a[255 & (A ^ t[s])];
			return -1 ^ A;
		}, ie = {
			2: "need dictionary",
			1: "stream end",
			0: "",
			"-1": "file error",
			"-2": "stream error",
			"-3": "data error",
			"-4": "insufficient memory",
			"-5": "buffer error",
			"-6": "incompatible version"
		}, ae = {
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
		}, {_tr_init: ge, _tr_stored_block: se, _tr_flush_block: Ie, _tr_tally: re, _tr_align: oe} = $t, {Z_NO_FLUSH: ne, Z_PARTIAL_FLUSH: Be, Z_FULL_FLUSH: Ce, Z_FINISH: Ee, Z_BLOCK: he, Z_OK: Qe, Z_STREAM_END: le, Z_STREAM_ERROR: ce, Z_DATA_ERROR: ue, Z_BUF_ERROR: fe, Z_DEFAULT_COMPRESSION: de, Z_FILTERED: we, Z_HUFFMAN_ONLY: ye, Z_RLE: De, Z_FIXED: me, Z_DEFAULT_STRATEGY: Se, Z_UNKNOWN: pe, Z_DEFLATED: Ge} = ae, Me = 573, Ne = 258, _e = 262, ke = 42, be = 113, Fe = 666, Re = (A, t) => (A.msg = ie[t], t), Le = (A) => 2 * A - (A > 4 ? 9 : 0), Ue = (A) => {
			let t = A.length;
			for (; --t >= 0;) A[t] = 0;
		}, ve = (A) => {
			let t, e, i, a = A.w_size;
			t = A.hash_size, i = t;
			do
				e = A.head[--i], A.head[i] = e >= a ? e - a : 0;
			while (--t);
			t = a, i = t;
			do
				e = A.prev[--i], A.prev[i] = e >= a ? e - a : 0;
			while (--t);
		}, xe = (A, t, e) => (t << A.hash_shift ^ e) & A.hash_mask, Ye = (A, t) => {
			let e;
			if (A.legacy_hash) e = A.ins_h = xe(A, A.ins_h, A.window[t + 3 - 1]);
			else {
				const i = A.window, a = i[t] | i[t + 1] << 8 | i[t + 2] << 16 | i[t + 3] << 24;
				e = A.ins_h = Math.imul(a, 66521) + 66521 >>> 16 & A.hash_mask;
			}
			const i = A.prev[t & A.w_mask] = A.head[e];
			return A.head[e] = t, i;
		}, Ke = (A) => {
			const t = A.state;
			let e = t.pending;
			e > A.avail_out && (e = A.avail_out), 0 !== e && (A.output.set(t.pending_buf.subarray(t.pending_out, t.pending_out + e), A.next_out), A.next_out += e, t.pending_out += e, A.total_out += e, A.avail_out -= e, t.pending -= e, 0 === t.pending && (t.pending_out = 0));
		}, qe = (A, t) => {
			Ie(A, A.block_start >= 0 ? A.block_start : -1, A.strstart - A.block_start, t), A.block_start = A.strstart, Ke(A.strm);
		}, He = (A, t) => {
			A.pending_buf[A.pending++] = t;
		}, Je = (A, t) => {
			A.pending_buf[A.pending++] = t >>> 8 & 255, A.pending_buf[A.pending++] = 255 & t;
		}, Pe = (A, t, e, i) => {
			let a = A.avail_in;
			return a > i && (a = i), 0 === a ? 0 : (A.avail_in -= a, t.set(A.input.subarray(A.next_in, A.next_in + a), e), 1 === A.state.wrap ? A.adler = Ae(A.adler, t, a, e) : 2 === A.state.wrap && (A.adler = ee(A.adler, t, a, e)), A.next_in += a, A.total_in += a, a);
		}, Oe = (A, t) => {
			let e, i, a = A.max_chain_length, g = A.strstart, s = A.prev_length, I = A.nice_match;
			const r = A.strstart > A.w_size - _e ? A.strstart - (A.w_size - _e) : 0, o = A.window, n = A.w_mask, B = A.prev, C = A.strstart + Ne;
			let E = o[g + s - 1], h = o[g + s];
			A.prev_length >= A.good_match && (a >>= 2), I > A.lookahead && (I = A.lookahead);
			do
				if (e = t, o[e + s] === h && o[e + s - 1] === E && o[e] === o[g] && o[++e] === o[g + 1]) {
					g += 2, e++;
					do;
					while (o[++g] === o[++e] && o[++g] === o[++e] && o[++g] === o[++e] && o[++g] === o[++e] && o[++g] === o[++e] && o[++g] === o[++e] && o[++g] === o[++e] && o[++g] === o[++e] && g < C);
					if (i = Ne - (C - g), g = C - Ne, i > s) {
						if (A.match_start = t, s = i, i >= I) break;
						E = o[g + s - 1], h = o[g + s];
					}
				}
			while ((t = B[t & n]) > r && 0 !== --a);
			return s <= A.lookahead ? s : A.lookahead;
		}, Te = (A) => {
			const t = A.w_size;
			let e, i, a;
			do {
				if (i = A.window_size - A.lookahead - A.strstart, A.strstart >= t + (t - _e) && (A.window.set(A.window.subarray(t, t + t - i), 0), A.match_start -= t, A.strstart -= t, A.block_start -= t, A.insert > A.strstart && (A.insert = A.strstart), ve(A), i += t), 0 === A.strm.avail_in) break;
				if (e = Pe(A.strm, A.window, A.strstart + A.lookahead, i), A.lookahead += e, A.legacy_hash) {
					if (A.lookahead + A.insert >= 3) for (a = A.strstart - A.insert, A.ins_h = A.window[a], A.ins_h = xe(A, A.ins_h, A.window[a + 1]); A.insert && (Ye(A, a), a++, A.insert--, !(A.lookahead + A.insert < 3)););
				} else if (A.lookahead + A.insert > 3) for (a = A.strstart - A.insert; A.insert && (Ye(A, a), a++, A.insert--, !(A.lookahead + A.insert <= 3)););
			} while (A.lookahead < _e && 0 !== A.strm.avail_in);
		}, ze = (A, t) => {
			let e, i;
			for (;;) {
				if (A.lookahead < _e) {
					if (Te(A), A.lookahead < _e && t === ne) return 1;
					if (0 === A.lookahead) break;
				}
				if (e = 0, A.lookahead >= 3 && (e = Ye(A, A.strstart)), 0 !== e && A.strstart - e <= A.w_size - _e && (A.match_length = Oe(A, e)), A.match_length >= 3) if (i = re(A, A.strstart - A.match_start, A.match_length - 3), A.lookahead -= A.match_length, A.match_length <= A.max_lazy_match && A.lookahead >= 3) {
					A.match_length--;
					do
						A.strstart++, e = Ye(A, A.strstart);
					while (0 !== --A.match_length);
					A.strstart++;
				} else A.strstart += A.match_length, A.match_length = 0, A.legacy_hash && (A.ins_h = A.window[A.strstart], A.ins_h = xe(A, A.ins_h, A.window[A.strstart + 1]));
				else i = re(A, 0, A.window[A.strstart]), A.lookahead--, A.strstart++;
				if (i && (qe(A, !1), 0 === A.strm.avail_out)) return 1;
			}
			return A.insert = A.strstart < 2 ? A.strstart : 2, t === Ee ? (qe(A, !0), 0 === A.strm.avail_out ? 3 : 4) : A.sym_next && (qe(A, !1), 0 === A.strm.avail_out) ? 1 : 2;
		}, Ze = (A, t) => {
			let e, i, a;
			for (;;) {
				if (A.lookahead < _e) {
					if (Te(A), A.lookahead < _e && t === ne) return 1;
					if (0 === A.lookahead) break;
				}
				if (e = 0, A.lookahead >= 3 && (e = Ye(A, A.strstart)), A.prev_length = A.match_length, A.prev_match = A.match_start, A.match_length = 2, 0 !== e && A.prev_length < A.max_lazy_match && A.strstart - e <= A.w_size - _e && (A.match_length = Oe(A, e), A.match_length <= 5 && (A.strategy === we || 3 === A.match_length && A.strstart - A.match_start > 4096) && (A.match_length = 2)), A.prev_length >= 3 && A.match_length <= A.prev_length) {
					a = A.strstart + A.lookahead - 3, i = re(A, A.strstart - 1 - A.prev_match, A.prev_length - 3), A.lookahead -= A.prev_length - 1, A.prev_length -= 2;
					do
						++A.strstart <= a && (e = Ye(A, A.strstart));
					while (0 !== --A.prev_length);
					if (A.match_available = 0, A.match_length = 2, A.strstart++, i && (qe(A, !1), 0 === A.strm.avail_out)) return 1;
				} else if (A.match_available) {
					if (i = re(A, 0, A.window[A.strstart - 1]), i && qe(A, !1), A.strstart++, A.lookahead--, 0 === A.strm.avail_out) return 1;
				} else A.match_available = 1, A.strstart++, A.lookahead--;
			}
			return A.match_available && (i = re(A, 0, A.window[A.strstart - 1]), A.match_available = 0), A.insert = A.strstart < 2 ? A.strstart : 2, t === Ee ? (qe(A, !0), 0 === A.strm.avail_out ? 3 : 4) : A.sym_next && (qe(A, !1), 0 === A.strm.avail_out) ? 1 : 2;
		}, We = (A, t) => {
			let e, i, a, g;
			const s = A.window;
			for (;;) {
				if (A.lookahead <= Ne) {
					if (Te(A), A.lookahead <= Ne && t === ne) return 1;
					if (0 === A.lookahead) break;
				}
				if (A.match_length = 0, A.lookahead >= 3 && A.strstart > 0 && (a = A.strstart - 1, i = s[a], i === s[++a] && i === s[++a] && i === s[++a])) {
					g = A.strstart + Ne;
					do;
					while (i === s[++a] && i === s[++a] && i === s[++a] && i === s[++a] && i === s[++a] && i === s[++a] && i === s[++a] && i === s[++a] && a < g);
					A.match_length = Ne - (g - a), A.match_length > A.lookahead && (A.match_length = A.lookahead);
				}
				if (A.match_length >= 3 ? (e = re(A, 1, A.match_length - 3), A.lookahead -= A.match_length, A.strstart += A.match_length, A.match_length = 0) : (e = re(A, 0, A.window[A.strstart]), A.lookahead--, A.strstart++), e && (qe(A, !1), 0 === A.strm.avail_out)) return 1;
			}
			return A.insert = 0, t === Ee ? (qe(A, !0), 0 === A.strm.avail_out ? 3 : 4) : A.sym_next && (qe(A, !1), 0 === A.strm.avail_out) ? 1 : 2;
		}, Ve = (A, t) => {
			let e;
			for (;;) {
				if (0 === A.lookahead && (Te(A), 0 === A.lookahead)) {
					if (t === ne) return 1;
					break;
				}
				if (A.match_length = 0, e = re(A, 0, A.window[A.strstart]), A.lookahead--, A.strstart++, e && (qe(A, !1), 0 === A.strm.avail_out)) return 1;
			}
			return A.insert = 0, t === Ee ? (qe(A, !0), 0 === A.strm.avail_out ? 3 : 4) : A.sym_next && (qe(A, !1), 0 === A.strm.avail_out) ? 1 : 2;
		}, Xe = [
			new va(0, 0, 0, 0, je = (A, t) => {
				let e, i, a, g = A.pending_buf_size - 5 > A.w_size ? A.w_size : A.pending_buf_size - 5, s = 0, I = A.strm.avail_in;
				do {
					if (e = 65535, a = A.bi_valid + 42 >> 3, A.strm.avail_out < a) break;
					if (a = A.strm.avail_out - a, i = A.strstart - A.block_start, e > i + A.strm.avail_in && (e = i + A.strm.avail_in), e > a && (e = a), e < g && (0 === e && t !== Ee || t === ne || e !== i + A.strm.avail_in)) break;
					s = t === Ee && e === i + A.strm.avail_in ? 1 : 0, se(A, 0, 0, s), A.pending_buf[A.pending - 4] = e, A.pending_buf[A.pending - 3] = e >> 8, A.pending_buf[A.pending - 2] = ~e, A.pending_buf[A.pending - 1] = ~e >> 8, Ke(A.strm), i && (i > e && (i = e), A.strm.output.set(A.window.subarray(A.block_start, A.block_start + i), A.strm.next_out), A.strm.next_out += i, A.strm.avail_out -= i, A.strm.total_out += i, A.block_start += i, e -= i), e && (Pe(A.strm, A.strm.output, A.strm.next_out, e), A.strm.next_out += e, A.strm.avail_out -= e, A.strm.total_out += e);
				} while (0 === s);
				return I -= A.strm.avail_in, I && (I >= A.w_size ? (A.matches = 2, A.window.set(A.strm.input.subarray(A.strm.next_in - A.w_size, A.strm.next_in), 0), A.strstart = A.w_size, A.insert = A.strstart) : (A.window_size - A.strstart <= I && (A.strstart -= A.w_size, A.window.set(A.window.subarray(A.w_size, A.w_size + A.strstart), 0), A.matches < 2 && A.matches++, A.insert > A.strstart && (A.insert = A.strstart)), A.window.set(A.strm.input.subarray(A.strm.next_in - I, A.strm.next_in), A.strstart), A.strstart += I, A.insert += I > A.w_size - A.insert ? A.w_size - A.insert : I), A.block_start = A.strstart), A.high_water < A.strstart && (A.high_water = A.strstart), s ? 4 : t !== ne && t !== Ee && 0 === A.strm.avail_in && A.strstart === A.block_start ? 2 : (a = A.window_size - A.strstart, A.strm.avail_in > a && A.block_start >= A.w_size && (A.block_start -= A.w_size, A.strstart -= A.w_size, A.window.set(A.window.subarray(A.w_size, A.w_size + A.strstart), 0), A.matches < 2 && A.matches++, a += A.w_size, A.insert > A.strstart && (A.insert = A.strstart)), a > A.strm.avail_in && (a = A.strm.avail_in), a && (Pe(A.strm, A.window, A.strstart, a), A.strstart += a, A.insert += a > A.w_size - A.insert ? A.w_size - A.insert : a), A.high_water < A.strstart && (A.high_water = A.strstart), a = A.bi_valid + 42 >> 3, a = A.pending_buf_size - a > 65535 ? 65535 : A.pending_buf_size - a, g = a > A.w_size ? A.w_size : a, i = A.strstart - A.block_start, (i >= g || (i || t === Ee) && t !== ne && 0 === A.strm.avail_in && i <= a) && (e = i > a ? a : i, s = t === Ee && 0 === A.strm.avail_in && e === i ? 1 : 0, se(A, A.block_start, e, s), A.block_start += e, Ke(A.strm)), s ? 3 : 1);
			}),
			new va(4, 4, 8, 4, ze),
			new va(4, 5, 16, 8, ze),
			new va(4, 6, 32, 32, ze),
			new va(4, 4, 16, 16, Ze),
			new va(8, 16, 32, 32, Ze),
			new va(8, 16, 128, 128, Ze),
			new va(8, 32, 128, 256, Ze),
			new va(32, 128, 258, 1024, Ze),
			new va(32, 258, 258, 4096, Ze)
		], $e = (A) => {
			A.window_size = 2 * A.w_size, Ue(A.head), A.max_lazy_match = Xe[A.level].max_lazy, A.good_match = Xe[A.level].good_length, A.nice_match = Xe[A.level].nice_length, A.max_chain_length = Xe[A.level].max_chain, A.strstart = 0, A.block_start = 0, A.lookahead = 0, A.insert = 0, A.match_length = A.prev_length = 2, A.match_available = 0, A.ins_h = 0;
		}, Ai = (A) => {
			if (!A) return 1;
			const t = A.state;
			return !t || t.strm !== A || t.status !== ke && 57 !== t.status && 69 !== t.status && 73 !== t.status && 91 !== t.status && 103 !== t.status && t.status !== be && t.status !== Fe ? 1 : 0;
		}, ai = {
			deflateInit: (A, t) => ii(A, t, Ge, 15, 8, Se),
			deflateInit2: ii = (A, t, e, i, a, g, s) => {
				if (!A) return ce;
				let I = 1;
				if (t === de && (t = 6), i < 0 ? (I = 0, i = -i) : i > 15 && (I = 2, i -= 16), a < 1 || a > 9 || e !== Ge || i < 8 || i > 15 || t < 0 || t > 9 || g < 0 || g > me || 8 === i && 1 !== I) return Re(A, ce);
				8 === i && (i = 9);
				const r = new xa();
				return A.state = r, r.strm = A, r.status = ke, r.wrap = I, r.gzhead = null, r.w_bits = i, r.w_size = 1 << r.w_bits, r.w_mask = r.w_size - 1, r.legacy_hash = s ? 1 : 0, r.hash_bits = a + 7, !r.legacy_hash && r.hash_bits < 15 && (r.hash_bits = 15), r.hash_size = 1 << r.hash_bits, r.hash_mask = r.hash_size - 1, r.hash_shift = ~~((r.hash_bits + 3 - 1) / 3), r.window = new Uint8Array(2 * r.w_size), r.head = new Uint16Array(r.hash_size), r.prev = new Uint16Array(r.w_size), r.lit_bufsize = 1 << a + 6, r.pending_buf_size = 4 * r.lit_bufsize, r.pending_buf = new Uint8Array(r.pending_buf_size), r.sym_buf = r.lit_bufsize, r.sym_end = 3 * (r.lit_bufsize - 1), r.level = t, r.strategy = g, r.method = e, ei(A);
			},
			deflateReset: ei = (A) => {
				const t = ti(A);
				return t === Qe && $e(A.state), t;
			},
			deflateResetKeep: ti = (A) => {
				if (Ai(A)) return Re(A, ce);
				A.total_in = A.total_out = 0, A.data_type = pe;
				const t = A.state;
				return t.pending = 0, t.pending_out = 0, t.wrap < 0 && (t.wrap = -t.wrap), t.status = 2 === t.wrap ? 57 : t.wrap ? ke : be, A.adler = 2 === t.wrap ? 0 : 1, t.last_flush = -2, ge(t), Qe;
			},
			deflateSetHeader: (A, t) => Ai(A) || 2 !== A.state.wrap ? ce : (A.state.gzhead = t, Qe),
			deflate: (A, t) => {
				if (Ai(A) || t > he || t < 0) return A ? Re(A, ce) : ce;
				const e = A.state;
				if (!A.output || 0 !== A.avail_in && !A.input || e.status === Fe && t !== Ee) return Re(A, 0 === A.avail_out ? fe : ce);
				const i = e.last_flush;
				if (e.last_flush = t, 0 !== e.pending) {
					if (Ke(A), 0 === A.avail_out) return e.last_flush = -1, Qe;
				} else if (0 === A.avail_in && Le(t) <= Le(i) && t !== Ee) return Re(A, fe);
				if (e.status === Fe && 0 !== A.avail_in) return Re(A, fe);
				if (e.status === ke && 0 === e.wrap && (e.status = be), e.status === ke) {
					let t = Ge + (e.w_bits - 8 << 4) << 8, i = -1;
					if (i = e.strategy >= ye || e.level < 2 ? 0 : e.level < 6 ? 1 : 6 === e.level ? 2 : 3, t |= i << 6, 0 !== e.strstart && (t |= 32), t += 31 - t % 31, Je(e, t), 0 !== e.strstart && (Je(e, A.adler >>> 16), Je(e, 65535 & A.adler)), A.adler = 1, e.status = be, Ke(A), 0 !== e.pending) return e.last_flush = -1, Qe;
				}
				if (57 === e.status) {
					if (A.adler = 0, He(e, 31), He(e, 139), He(e, 8), e.gzhead) He(e, (e.gzhead.text ? 1 : 0) + (e.gzhead.hcrc ? 2 : 0) + (e.gzhead.extra ? 4 : 0) + (e.gzhead.name ? 8 : 0) + (e.gzhead.comment ? 16 : 0)), He(e, 255 & e.gzhead.time), He(e, e.gzhead.time >> 8 & 255), He(e, e.gzhead.time >> 16 & 255), He(e, e.gzhead.time >> 24 & 255), He(e, 9 === e.level ? 2 : e.strategy >= ye || e.level < 2 ? 4 : 0), He(e, 255 & e.gzhead.os), e.gzhead.extra && e.gzhead.extra.length && (He(e, 255 & e.gzhead.extra.length), He(e, e.gzhead.extra.length >> 8 & 255)), e.gzhead.hcrc && (A.adler = ee(A.adler, e.pending_buf, e.pending, 0)), e.gzindex = 0, e.status = 69;
					else if (He(e, 0), He(e, 0), He(e, 0), He(e, 0), He(e, 0), He(e, 9 === e.level ? 2 : e.strategy >= ye || e.level < 2 ? 4 : 0), He(e, 3), e.status = be, Ke(A), 0 !== e.pending) return e.last_flush = -1, Qe;
				}
				if (69 === e.status) {
					if (e.gzhead.extra) {
						let t = e.pending, i = (65535 & e.gzhead.extra.length) - e.gzindex;
						for (; e.pending + i > e.pending_buf_size;) {
							let a = e.pending_buf_size - e.pending;
							if (e.pending_buf.set(e.gzhead.extra.subarray(e.gzindex, e.gzindex + a), e.pending), e.pending = e.pending_buf_size, e.gzhead.hcrc && e.pending > t && (A.adler = ee(A.adler, e.pending_buf, e.pending - t, t)), e.gzindex += a, Ke(A), 0 !== e.pending) return e.last_flush = -1, Qe;
							t = 0, i -= a;
						}
						let a = new Uint8Array(e.gzhead.extra);
						e.pending_buf.set(a.subarray(e.gzindex, e.gzindex + i), e.pending), e.pending += i, e.gzhead.hcrc && e.pending > t && (A.adler = ee(A.adler, e.pending_buf, e.pending - t, t)), e.gzindex = 0;
					}
					e.status = 73;
				}
				if (73 === e.status) {
					if (e.gzhead.name) {
						let t, i = e.pending;
						do {
							if (e.pending === e.pending_buf_size) {
								if (e.gzhead.hcrc && e.pending > i && (A.adler = ee(A.adler, e.pending_buf, e.pending - i, i)), Ke(A), 0 !== e.pending) return e.last_flush = -1, Qe;
								i = 0;
							}
							t = e.gzindex < e.gzhead.name.length ? 255 & e.gzhead.name.charCodeAt(e.gzindex++) : 0, He(e, t);
						} while (0 !== t);
						e.gzhead.hcrc && e.pending > i && (A.adler = ee(A.adler, e.pending_buf, e.pending - i, i)), e.gzindex = 0;
					}
					e.status = 91;
				}
				if (91 === e.status) {
					if (e.gzhead.comment) {
						let t, i = e.pending;
						do {
							if (e.pending === e.pending_buf_size) {
								if (e.gzhead.hcrc && e.pending > i && (A.adler = ee(A.adler, e.pending_buf, e.pending - i, i)), Ke(A), 0 !== e.pending) return e.last_flush = -1, Qe;
								i = 0;
							}
							t = e.gzindex < e.gzhead.comment.length ? 255 & e.gzhead.comment.charCodeAt(e.gzindex++) : 0, He(e, t);
						} while (0 !== t);
						e.gzhead.hcrc && e.pending > i && (A.adler = ee(A.adler, e.pending_buf, e.pending - i, i));
					}
					e.status = 103;
				}
				if (103 === e.status) {
					if (e.gzhead.hcrc) {
						if (e.pending + 2 > e.pending_buf_size && (Ke(A), 0 !== e.pending)) return e.last_flush = -1, Qe;
						He(e, 255 & A.adler), He(e, A.adler >> 8 & 255), A.adler = 0;
					}
					if (e.status = be, Ke(A), 0 !== e.pending) return e.last_flush = -1, Qe;
				}
				if (0 !== A.avail_in || 0 !== e.lookahead || t !== ne && e.status !== Fe) {
					let i = 0 === e.level ? je(e, t) : e.strategy === ye ? Ve(e, t) : e.strategy === De ? We(e, t) : Xe[e.level].func(e, t);
					if (3 !== i && 4 !== i || (e.status = Fe), 1 === i || 3 === i) return 0 === A.avail_out && (e.last_flush = -1), Qe;
					if (2 === i && (t === Be ? oe(e) : t !== he && (se(e, 0, 0, !1), t === Ce && (Ue(e.head), 0 === e.lookahead && (e.strstart = 0, e.block_start = 0, e.insert = 0))), Ke(A), 0 === A.avail_out)) return e.last_flush = -1, Qe;
				}
				return t !== Ee ? Qe : e.wrap <= 0 ? le : (2 === e.wrap ? (He(e, 255 & A.adler), He(e, A.adler >> 8 & 255), He(e, A.adler >> 16 & 255), He(e, A.adler >> 24 & 255), He(e, 255 & A.total_in), He(e, A.total_in >> 8 & 255), He(e, A.total_in >> 16 & 255), He(e, A.total_in >> 24 & 255)) : (Je(e, A.adler >>> 16), Je(e, 65535 & A.adler)), Ke(A), e.wrap > 0 && (e.wrap = -e.wrap), 0 !== e.pending ? Qe : le);
			},
			deflateEnd: (A) => {
				if (Ai(A)) return ce;
				const t = A.state.status;
				return A.state = null, t === be ? Re(A, ue) : Qe;
			},
			deflateSetDictionary: (A, t) => {
				let e = t.length;
				if (Ai(A)) return ce;
				const i = A.state, a = i.wrap;
				if (2 === a || 1 === a && i.status !== ke || i.lookahead) return ce;
				if (1 === a && (A.adler = Ae(A.adler, t, e, 0)), i.wrap = 0, e >= i.w_size) {
					0 === a && (Ue(i.head), i.strstart = 0, i.block_start = 0, i.insert = 0);
					let A = new Uint8Array(i.w_size);
					A.set(t.subarray(e - i.w_size, e), 0), t = A, e = i.w_size;
				}
				const g = A.avail_in, s = A.next_in, I = A.input;
				for (A.avail_in = e, A.next_in = 0, A.input = t, Te(i); i.lookahead >= 3;) {
					let A = i.strstart, t = i.lookahead - 2;
					do
						Ye(i, A), A++;
					while (--t);
					i.strstart = A, i.lookahead = 2, Te(i);
				}
				return i.strstart += i.lookahead, i.block_start = i.strstart, i.insert = i.lookahead, i.lookahead = 0, i.match_length = i.prev_length = 2, i.match_available = 0, A.next_in = s, A.input = I, A.avail_in = g, i.wrap = a, Qe;
			},
			deflateInfo: "pako deflate (from Nodeca project)"
		}, gi = (A, t) => Object.prototype.hasOwnProperty.call(A, t), si = function(A) {
			const t = Array.prototype.slice.call(arguments, 1);
			for (; t.length;) {
				const e = t.shift();
				if (e) {
					if ("object" != typeof e) throw new TypeError(e + "must be non-object");
					for (const t in e) gi(e, t) && (A[t] = e[t]);
				}
			}
			return A;
		}, Ii = {
			assign: si,
			flattenChunks: (A) => {
				let t = 0;
				for (let i = 0, a = A.length; i < a; i++) t += A[i].length;
				const e = new Uint8Array(t);
				for (let i = 0, a = 0, g = A.length; i < g; i++) {
					let t = A[i];
					e.set(t, a), a += t.length;
				}
				return e;
			}
		}, ri = !0;
		try {
			String.fromCharCode.apply(null, /* @__PURE__ */ new Uint8Array(1));
		} catch (A) {
			ri = !1;
		}
		oi = /* @__PURE__ */ new Uint8Array(256);
		for (let t = 0; t < 256; t++) oi[t] = t >= 252 ? 6 : t >= 248 ? 5 : t >= 240 ? 4 : t >= 224 ? 3 : t >= 192 ? 2 : 1;
		oi[254] = oi[255] = 1, ni = (A, t) => {
			if (t < 65534 && A.subarray && ri) return String.fromCharCode.apply(null, A.length === t ? A : A.subarray(0, t));
			let e = "";
			for (let i = 0; i < t; i++) e += String.fromCharCode(A[i]);
			return e;
		}, Bi = {
			string2buf: (A) => {
				if ("function" == typeof TextEncoder && TextEncoder.prototype.encode) return new TextEncoder().encode(A);
				let t, e, i, a, g, s = A.length, I = 0;
				for (a = 0; a < s; a++) e = A.charCodeAt(a), 55296 == (64512 & e) && a + 1 < s && (i = A.charCodeAt(a + 1), 56320 == (64512 & i) && (e = 65536 + (e - 55296 << 10) + (i - 56320), a++)), I += e < 128 ? 1 : e < 2048 ? 2 : e < 65536 ? 3 : 4;
				for (t = new Uint8Array(I), g = 0, a = 0; g < I; a++) e = A.charCodeAt(a), 55296 == (64512 & e) && a + 1 < s && (i = A.charCodeAt(a + 1), 56320 == (64512 & i) && (e = 65536 + (e - 55296 << 10) + (i - 56320), a++)), e < 128 ? t[g++] = e : e < 2048 ? (t[g++] = 192 | e >>> 6, t[g++] = 128 | 63 & e) : e < 65536 ? (t[g++] = 224 | e >>> 12, t[g++] = 128 | e >>> 6 & 63, t[g++] = 128 | 63 & e) : (t[g++] = 240 | e >>> 18, t[g++] = 128 | e >>> 12 & 63, t[g++] = 128 | e >>> 6 & 63, t[g++] = 128 | 63 & e);
				return t;
			},
			buf2string: (A, t) => {
				const e = t || A.length;
				if ("function" == typeof TextDecoder && TextDecoder.prototype.decode) return new TextDecoder().decode(A.subarray(0, t));
				let i, a;
				const g = new Array(2 * e);
				for (a = 0, i = 0; i < e;) {
					let t = A[i++];
					if (t < 128) {
						g[a++] = t;
						continue;
					}
					let s = oi[t];
					if (s > 4) g[a++] = 65533, i += s - 1;
					else {
						for (t &= 2 === s ? 31 : 3 === s ? 15 : 7; s > 1 && i < e;) t = t << 6 | 63 & A[i++], s--;
						s > 1 ? g[a++] = 65533 : t < 65536 ? g[a++] = t : (t -= 65536, g[a++] = 55296 | t >> 10 & 1023, g[a++] = 56320 | 1023 & t);
					}
				}
				return ni(g, a);
			},
			utf8border: (A, t) => {
				(t = t || A.length) > A.length && (t = A.length);
				let e = t - 1;
				for (; e >= 0 && 128 == (192 & A[e]);) e--;
				return e < 0 || 0 === e ? t : e + oi[A[e]] > t ? e : t;
			}
		}, Ci = Ya, Ei = Object.prototype.toString, {Z_NO_FLUSH: hi, Z_SYNC_FLUSH: Qi, Z_FULL_FLUSH: li, Z_FINISH: ci, Z_OK: ui, Z_STREAM_END: fi, Z_DEFAULT_COMPRESSION: di, Z_DEFAULT_STRATEGY: wi, Z_DEFLATED: yi} = ae, Di = {
			level: di,
			method: yi,
			chunkSize: 16384,
			windowBits: 15,
			memLevel: 8,
			strategy: wi,
			legacyHash: !0
		}, Ka.prototype.push = function(A, t) {
			const e = this.strm, i = this.options.chunkSize;
			let a, g;
			if (this.ended) return !1;
			for (g = t === ~~t ? t : !0 === t ? ci : hi, "string" == typeof A ? e.input = Bi.string2buf(A) : "[object ArrayBuffer]" === Ei.call(A) ? e.input = new Uint8Array(A) : e.input = A, e.next_in = 0, e.avail_in = e.input.length;;) if (0 === e.avail_out && (e.output = new Uint8Array(i), e.next_out = 0, e.avail_out = i), (g === Qi || g === li) && e.avail_out <= 6) this.onData(e.output.subarray(0, e.next_out)), e.avail_out = 0;
			else {
				if (a = ai.deflate(e, g), a === fi) return e.next_out > 0 && this.onData(e.output.subarray(0, e.next_out)), a = ai.deflateEnd(this.strm), this.onEnd(a), this.ended = !0, a === ui;
				if (0 !== e.avail_out) {
					if (g > 0 && e.next_out > 0) this.onData(e.output.subarray(0, e.next_out)), e.avail_out = 0;
					else if (0 === e.avail_in) break;
				} else this.onData(e.output);
			}
			return !0;
		}, Ka.prototype.onData = function(A) {
			this.chunks.push(A);
		}, Ka.prototype.onEnd = function(A) {
			A === ui && (this.result = Ii.flattenChunks(this.chunks)), this.chunks = [], this.err = A, this.msg = this.strm.msg;
		}, mi = {
			Deflate: Ka,
			deflate: qa,
			deflateRaw: Ha,
			gzip: Ja,
			constants: ae
		}, Si = 16209, pi = function(A, t) {
			let e, i, a, g, s, I, r, o, n, B, C, E, h, Q, l, c, u, f, d, w, y, D, m, S;
			const p = A.state;
			e = A.next_in, m = A.input, i = e + (A.avail_in - 5), a = A.next_out, S = A.output, g = a - (t - A.avail_out), s = a + (A.avail_out - 257), I = p.dmax, r = p.wsize, o = p.whave, n = p.wnext, B = p.window, C = p.hold, E = p.bits, h = p.lencode, Q = p.distcode, l = (1 << p.lenbits) - 1, c = (1 << p.distbits) - 1;
			A: do {
				E < 15 && (C += m[e++] << E, E += 8, C += m[e++] << E, E += 8), u = h[C & l];
				t: for (;;) {
					if (f = u >>> 24, C >>>= f, E -= f, f = u >>> 16 & 255, 0 === f) S[a++] = 65535 & u;
					else {
						if (!(16 & f)) {
							if (64 & f) {
								if (32 & f) {
									p.mode = 16191;
									break A;
								}
								A.msg = "invalid literal/length code", p.mode = Si;
								break A;
							}
							u = h[(65535 & u) + (C & (1 << f) - 1)];
							continue t;
						}
						for (d = 65535 & u, f &= 15, f && (E < f && (C += m[e++] << E, E += 8), d += C & (1 << f) - 1, C >>>= f, E -= f), E < 15 && (C += m[e++] << E, E += 8, C += m[e++] << E, E += 8), u = Q[C & c];;) {
							if (f = u >>> 24, C >>>= f, E -= f, f = u >>> 16 & 255, 16 & f) {
								if (w = 65535 & u, f &= 15, E < f && (C += m[e++] << E, E += 8, E < f && (C += m[e++] << E, E += 8)), w += C & (1 << f) - 1, w > I) {
									A.msg = "invalid distance too far back", p.mode = Si;
									break A;
								}
								if (C >>>= f, E -= f, f = a - g, w > f) {
									if (f = w - f, f > o && p.sane) {
										A.msg = "invalid distance too far back", p.mode = Si;
										break A;
									}
									if (y = 0, D = B, 0 === n) {
										if (y += r - f, f < d) {
											d -= f;
											do
												S[a++] = B[y++];
											while (--f);
											y = a - w, D = S;
										}
									} else if (n < f) {
										if (y += r + n - f, f -= n, f < d) {
											d -= f;
											do
												S[a++] = B[y++];
											while (--f);
											if (y = 0, n < d) {
												f = n, d -= f;
												do
													S[a++] = B[y++];
												while (--f);
												y = a - w, D = S;
											}
										}
									} else if (y += n - f, f < d) {
										d -= f;
										do
											S[a++] = B[y++];
										while (--f);
										y = a - w, D = S;
									}
									for (; d > 2;) S[a++] = D[y++], S[a++] = D[y++], S[a++] = D[y++], d -= 3;
									d && (S[a++] = D[y++], d > 1 && (S[a++] = D[y++]));
								} else {
									y = a - w;
									do
										S[a++] = S[y++], S[a++] = S[y++], S[a++] = S[y++], d -= 3;
									while (d > 2);
									d && (S[a++] = S[y++], d > 1 && (S[a++] = S[y++]));
								}
								break;
							}
							if (64 & f) {
								A.msg = "invalid distance code", p.mode = Si;
								break A;
							}
							u = Q[(65535 & u) + (C & (1 << f) - 1)];
						}
					}
					break;
				}
			} while (e < i && a < s);
			d = E >> 3, e -= d, E -= d << 3, C &= (1 << E) - 1, A.next_in = e, A.next_out = a, A.avail_in = e < i ? i - e + 5 : 5 - (e - i), A.avail_out = a < s ? s - a + 257 : 257 - (a - s), p.hold = C, p.bits = E;
		}, Gi = new Uint16Array([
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
		]), Mi = new Uint8Array([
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
		]), Ni = new Uint16Array([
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
		]), _i = new Uint8Array([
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
		]), ki = (A, t, e, i, a, g, s, I) => {
			const r = I.bits;
			let o, n, B, C, E, h, Q = 0, l = 0, c = 0, u = 0, f = 0, d = 0, w = 0, y = 0, D = 0, m = 0, S = null;
			const p = /* @__PURE__ */ new Uint16Array(16), G = /* @__PURE__ */ new Uint16Array(16);
			let M, N, _, k = null;
			for (Q = 0; Q <= 15; Q++) p[Q] = 0;
			for (l = 0; l < i; l++) p[t[e + l]]++;
			for (f = r, u = 15; u >= 1 && 0 === p[u]; u--);
			if (f > u && (f = u), 0 === u) return a[g++] = 20971520, a[g++] = 20971520, I.bits = 1, 0;
			for (c = 1; c < u && 0 === p[c]; c++);
			for (f < c && (f = c), y = 1, Q = 1; Q <= 15; Q++) if (y <<= 1, y -= p[Q], y < 0) return -1;
			if (y > 0 && (0 === A || 1 !== u)) return -1;
			for (G[1] = 0, Q = 1; Q < 15; Q++) G[Q + 1] = G[Q] + p[Q];
			for (l = 0; l < i; l++) 0 !== t[e + l] && (s[G[t[e + l]]++] = l);
			if (0 === A ? (S = k = s, h = 20) : 1 === A ? (S = Gi, k = Mi, h = 257) : (S = Ni, k = _i, h = 0), m = 0, l = 0, Q = c, E = g, d = f, w = 0, B = -1, D = 1 << f, C = D - 1, 1 === A && D > 852 || 2 === A && D > 592) return 1;
			for (;;) {
				M = Q - w, s[l] + 1 < h ? (N = 0, _ = s[l]) : s[l] >= h ? (N = k[s[l] - h], _ = S[s[l] - h]) : (N = 96, _ = 0), o = 1 << Q - w, n = 1 << d, c = n;
				do
					n -= o, a[E + (m >> w) + n] = M << 24 | N << 16 | _;
				while (0 !== n);
				for (o = 1 << Q - 1; m & o;) o >>= 1;
				if (0 !== o ? (m &= o - 1, m += o) : m = 0, l++, 0 === --p[Q]) {
					if (Q === u) break;
					Q = t[e + s[l]];
				}
				if (Q > f && (m & C) !== B) {
					for (0 === w && (w = f), E += c, d = Q - w, y = 1 << d; d + w < u && (y -= p[d + w], !(y <= 0));) d++, y <<= 1;
					if (D += 1 << d, 1 === A && D > 852 || 2 === A && D > 592) return 1;
					B = m & C, a[B] = f << 24 | d << 16 | E - g;
				}
			}
			return 0 !== m && (a[E + m] = Q - w << 24 | 4194304), I.bits = f, 0;
		}, bi = ki, {Z_FINISH: Fi, Z_BLOCK: Ri, Z_TREES: Li, Z_OK: Ui, Z_STREAM_END: vi, Z_NEED_DICT: xi, Z_STREAM_ERROR: Yi, Z_DATA_ERROR: Ki, Z_MEM_ERROR: qi, Z_BUF_ERROR: Hi, Z_DEFLATED: Ji} = ae, Pi = 16180, Oi = 16190, Ti = 16191, ji = 16192, zi = 16194, Zi = 16199, Wi = 16200, Vi = 16206, Xi = 16209, $i = (A) => (A >>> 24 & 255) + (A >>> 8 & 65280) + ((65280 & A) << 8) + ((255 & A) << 24), Aa = (A) => {
			if (!A) return 1;
			const t = A.state;
			return !t || t.strm !== A || t.mode < Pi || t.mode > 16211 ? 1 : 0;
		}, ia = (A, t) => {
			let e;
			if (Aa(A)) return Yi;
			const i = A.state;
			return t < 0 ? (e = 0, t = -t) : (e = 5 + (t >> 4), t < 48 && (t &= 15)), t && (t < 8 || t > 15) ? Yi : (null !== i.window && i.wbits !== t && (i.window = null), i.wrap = e, i.wbits = t, ea(A));
		}, aa = (A, t) => {
			if (!A) return Yi;
			const e = new Pa();
			A.state = e, e.strm = A, e.window = null, e.mode = Pi;
			const i = ia(A, t);
			return i !== Ui && (A.state = null), i;
		}, ga = !0, ra = (A) => {
			if (ga) {
				sa = /* @__PURE__ */ new Int32Array(512), Ia = /* @__PURE__ */ new Int32Array(32);
				let t = 0;
				for (; t < 144;) A.lens[t++] = 8;
				for (; t < 256;) A.lens[t++] = 9;
				for (; t < 280;) A.lens[t++] = 7;
				for (; t < 288;) A.lens[t++] = 8;
				for (bi(1, A.lens, 0, 288, sa, 0, A.work, { bits: 9 }), t = 0; t < 32;) A.lens[t++] = 5;
				bi(2, A.lens, 0, 32, Ia, 0, A.work, { bits: 5 }), ga = !1;
			}
			A.lencode = sa, A.lenbits = 9, A.distcode = Ia, A.distbits = 5;
		}, oa = (A, t, e, i) => {
			let a;
			const g = A.state;
			return null === g.window && (g.window = new Uint8Array(1 << g.wbits)), 0 === g.wsize && (g.wsize = 1 << g.wbits, g.wnext = 0, g.whave = 0), i >= g.wsize ? (g.window.set(t.subarray(e - g.wsize, e), 0), g.wnext = 0, g.whave = g.wsize) : (a = g.wsize - g.wnext, a > i && (a = i), g.window.set(t.subarray(e - i, e - i + a), g.wnext), (i -= a) ? (g.window.set(t.subarray(e - i, e), 0), g.wnext = i, g.whave = g.wsize) : (g.wnext += a, g.wnext === g.wsize && (g.wnext = 0), g.whave < g.wsize && (g.whave += a))), 0;
		}, na = {
			inflateReset: ea = (A) => {
				if (Aa(A)) return Yi;
				const t = A.state;
				return t.wsize = 0, t.whave = 0, t.wnext = 0, ta(A);
			},
			inflateReset2: ia,
			inflateResetKeep: ta = (A) => {
				if (Aa(A)) return Yi;
				const t = A.state;
				return A.total_in = A.total_out = t.total = 0, A.msg = "", t.wrap && (A.adler = 1 & t.wrap), t.mode = Pi, t.last = 0, t.havedict = 0, t.flags = -1, t.dmax = 32768, t.head = null, t.hold = 0, t.bits = 0, t.lencode = t.lendyn = /* @__PURE__ */ new Int32Array(852), t.distcode = t.distdyn = /* @__PURE__ */ new Int32Array(592), t.sane = 1, t.back = -1, Ui;
			},
			inflateInit: (A) => aa(A, 15),
			inflateInit2: aa,
			inflate: (A, t) => {
				let e, i, a, g, s, I, r, o, n, B, C, E, h, Q, l, c, u, f, d, w, y, D, m = 0;
				const S = /* @__PURE__ */ new Uint8Array(4);
				let p, G;
				const M = new Uint8Array([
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
				if (Aa(A) || !A.output || !A.input && 0 !== A.avail_in) return Yi;
				e = A.state, e.mode === Ti && (e.mode = ji), s = A.next_out, a = A.output, r = A.avail_out, g = A.next_in, i = A.input, I = A.avail_in, o = e.hold, n = e.bits, B = I, C = r, D = Ui;
				A: for (;;) switch (e.mode) {
					case Pi:
						if (0 === e.wrap) {
							e.mode = ji;
							break;
						}
						for (; n < 16;) {
							if (0 === I) break A;
							I--, o += i[g++] << n, n += 8;
						}
						if (2 & e.wrap && 35615 === o) {
							0 === e.wbits && (e.wbits = 15), e.check = 0, S[0] = 255 & o, S[1] = o >>> 8 & 255, e.check = ee(e.check, S, 2, 0), o = 0, n = 0, e.mode = 16181;
							break;
						}
						if (e.head && (e.head.done = !1), !(1 & e.wrap) || (((255 & o) << 8) + (o >> 8)) % 31) {
							A.msg = "incorrect header check", e.mode = Xi;
							break;
						}
						if ((15 & o) !== Ji) {
							A.msg = "unknown compression method", e.mode = Xi;
							break;
						}
						if (o >>>= 4, n -= 4, y = 8 + (15 & o), 0 === e.wbits && (e.wbits = y), y > 15 || y > e.wbits) {
							A.msg = "invalid window size", e.mode = Xi;
							break;
						}
						e.dmax = 1 << e.wbits, e.flags = 0, A.adler = e.check = 1, e.mode = 512 & o ? 16189 : Ti, o = 0, n = 0;
						break;
					case 16181:
						for (; n < 16;) {
							if (0 === I) break A;
							I--, o += i[g++] << n, n += 8;
						}
						if (e.flags = o, (255 & e.flags) !== Ji) {
							A.msg = "unknown compression method", e.mode = Xi;
							break;
						}
						if (57344 & e.flags) {
							A.msg = "unknown header flags set", e.mode = Xi;
							break;
						}
						e.head && (e.head.text = o >> 8 & 1), 512 & e.flags && 4 & e.wrap && (S[0] = 255 & o, S[1] = o >>> 8 & 255, e.check = ee(e.check, S, 2, 0)), o = 0, n = 0, e.mode = 16182;
					case 16182:
						for (; n < 32;) {
							if (0 === I) break A;
							I--, o += i[g++] << n, n += 8;
						}
						e.head && (e.head.time = o), 512 & e.flags && 4 & e.wrap && (S[0] = 255 & o, S[1] = o >>> 8 & 255, S[2] = o >>> 16 & 255, S[3] = o >>> 24 & 255, e.check = ee(e.check, S, 4, 0)), o = 0, n = 0, e.mode = 16183;
					case 16183:
						for (; n < 16;) {
							if (0 === I) break A;
							I--, o += i[g++] << n, n += 8;
						}
						e.head && (e.head.xflags = 255 & o, e.head.os = o >> 8), 512 & e.flags && 4 & e.wrap && (S[0] = 255 & o, S[1] = o >>> 8 & 255, e.check = ee(e.check, S, 2, 0)), o = 0, n = 0, e.mode = 16184;
					case 16184:
						if (1024 & e.flags) {
							for (; n < 16;) {
								if (0 === I) break A;
								I--, o += i[g++] << n, n += 8;
							}
							e.length = o, e.head && (e.head.extra_len = o), 512 & e.flags && 4 & e.wrap && (S[0] = 255 & o, S[1] = o >>> 8 & 255, e.check = ee(e.check, S, 2, 0)), o = 0, n = 0;
						} else e.head && (e.head.extra = null);
						e.mode = 16185;
					case 16185:
						if (1024 & e.flags && (E = e.length, E > I && (E = I), E && (e.head && (y = e.head.extra_len - e.length, e.head.extra || (e.head.extra = new Uint8Array(e.head.extra_len)), e.head.extra.set(i.subarray(g, g + E), y)), 512 & e.flags && 4 & e.wrap && (e.check = ee(e.check, i, E, g)), I -= E, g += E, e.length -= E), e.length)) break A;
						e.length = 0, e.mode = 16186;
					case 16186:
						if (2048 & e.flags) {
							if (0 === I) break A;
							E = 0;
							do
								y = i[g + E++], e.head && y && e.length < 65536 && (e.head.name += String.fromCharCode(y));
							while (y && E < I);
							if (512 & e.flags && 4 & e.wrap && (e.check = ee(e.check, i, E, g)), I -= E, g += E, y) break A;
						} else e.head && (e.head.name = null);
						e.length = 0, e.mode = 16187;
					case 16187:
						if (4096 & e.flags) {
							if (0 === I) break A;
							E = 0;
							do
								y = i[g + E++], e.head && y && e.length < 65536 && (e.head.comment += String.fromCharCode(y));
							while (y && E < I);
							if (512 & e.flags && 4 & e.wrap && (e.check = ee(e.check, i, E, g)), I -= E, g += E, y) break A;
						} else e.head && (e.head.comment = null);
						e.mode = 16188;
					case 16188:
						if (512 & e.flags) {
							for (; n < 16;) {
								if (0 === I) break A;
								I--, o += i[g++] << n, n += 8;
							}
							if (4 & e.wrap && o !== (65535 & e.check)) {
								A.msg = "header crc mismatch", e.mode = Xi;
								break;
							}
							o = 0, n = 0;
						}
						e.head && (e.head.hcrc = e.flags >> 9 & 1, e.head.done = !0), A.adler = e.check = 0, e.mode = Ti;
						break;
					case 16189:
						for (; n < 32;) {
							if (0 === I) break A;
							I--, o += i[g++] << n, n += 8;
						}
						A.adler = e.check = $i(o), o = 0, n = 0, e.mode = Oi;
					case Oi:
						if (0 === e.havedict) return A.next_out = s, A.avail_out = r, A.next_in = g, A.avail_in = I, e.hold = o, e.bits = n, xi;
						A.adler = e.check = 1, e.mode = Ti;
					case Ti: if (t === Ri || t === Li) break A;
					case ji:
						if (e.last) {
							o >>>= 7 & n, n -= 7 & n, e.mode = Vi;
							break;
						}
						for (; n < 3;) {
							if (0 === I) break A;
							I--, o += i[g++] << n, n += 8;
						}
						switch (e.last = 1 & o, o >>>= 1, n -= 1, 3 & o) {
							case 0:
								e.mode = 16193;
								break;
							case 1:
								if (ra(e), e.mode = Zi, t === Li) {
									o >>>= 2, n -= 2;
									break A;
								}
								break;
							case 2:
								e.mode = 16196;
								break;
							case 3: A.msg = "invalid block type", e.mode = Xi;
						}
						o >>>= 2, n -= 2;
						break;
					case 16193:
						for (o >>>= 7 & n, n -= 7 & n; n < 32;) {
							if (0 === I) break A;
							I--, o += i[g++] << n, n += 8;
						}
						if ((65535 & o) != (o >>> 16 ^ 65535)) {
							A.msg = "invalid stored block lengths", e.mode = Xi;
							break;
						}
						if (e.length = 65535 & o, o = 0, n = 0, e.mode = zi, t === Li) break A;
					case zi: e.mode = 16195;
					case 16195:
						if (E = e.length, E) {
							if (E > I && (E = I), E > r && (E = r), 0 === E) break A;
							a.set(i.subarray(g, g + E), s), I -= E, g += E, r -= E, s += E, e.length -= E;
							break;
						}
						e.mode = Ti;
						break;
					case 16196:
						for (; n < 14;) {
							if (0 === I) break A;
							I--, o += i[g++] << n, n += 8;
						}
						if (e.nlen = 257 + (31 & o), o >>>= 5, n -= 5, e.ndist = 1 + (31 & o), o >>>= 5, n -= 5, e.ncode = 4 + (15 & o), o >>>= 4, n -= 4, e.nlen > 286 || e.ndist > 30) {
							A.msg = "too many length or distance symbols", e.mode = Xi;
							break;
						}
						e.have = 0, e.mode = 16197;
					case 16197:
						for (; e.have < e.ncode;) {
							for (; n < 3;) {
								if (0 === I) break A;
								I--, o += i[g++] << n, n += 8;
							}
							e.lens[M[e.have++]] = 7 & o, o >>>= 3, n -= 3;
						}
						for (; e.have < 19;) e.lens[M[e.have++]] = 0;
						if (e.lencode = e.lendyn, e.lenbits = 7, p = { bits: e.lenbits }, D = bi(0, e.lens, 0, 19, e.lencode, 0, e.work, p), e.lenbits = p.bits, D) {
							A.msg = "invalid code lengths set", e.mode = Xi;
							break;
						}
						e.have = 0, e.mode = 16198;
					case 16198:
						for (; e.have < e.nlen + e.ndist;) {
							for (; m = e.lencode[o & (1 << e.lenbits) - 1], l = m >>> 24, c = m >>> 16 & 255, u = 65535 & m, !(l <= n);) {
								if (0 === I) break A;
								I--, o += i[g++] << n, n += 8;
							}
							if (u < 16) o >>>= l, n -= l, e.lens[e.have++] = u;
							else {
								if (16 === u) {
									for (G = l + 2; n < G;) {
										if (0 === I) break A;
										I--, o += i[g++] << n, n += 8;
									}
									if (o >>>= l, n -= l, 0 === e.have) {
										A.msg = "invalid bit length repeat", e.mode = Xi;
										break;
									}
									y = e.lens[e.have - 1], E = 3 + (3 & o), o >>>= 2, n -= 2;
								} else if (17 === u) {
									for (G = l + 3; n < G;) {
										if (0 === I) break A;
										I--, o += i[g++] << n, n += 8;
									}
									o >>>= l, n -= l, y = 0, E = 3 + (7 & o), o >>>= 3, n -= 3;
								} else {
									for (G = l + 7; n < G;) {
										if (0 === I) break A;
										I--, o += i[g++] << n, n += 8;
									}
									o >>>= l, n -= l, y = 0, E = 11 + (127 & o), o >>>= 7, n -= 7;
								}
								if (e.have + E > e.nlen + e.ndist) {
									A.msg = "invalid bit length repeat", e.mode = Xi;
									break;
								}
								for (; E--;) e.lens[e.have++] = y;
							}
						}
						if (e.mode === Xi) break;
						if (0 === e.lens[256]) {
							A.msg = "invalid code -- missing end-of-block", e.mode = Xi;
							break;
						}
						if (e.lenbits = 9, p = { bits: e.lenbits }, D = bi(1, e.lens, 0, e.nlen, e.lencode, 0, e.work, p), e.lenbits = p.bits, D) {
							A.msg = "invalid literal/lengths set", e.mode = Xi;
							break;
						}
						if (e.distbits = 6, e.distcode = e.distdyn, p = { bits: e.distbits }, D = bi(2, e.lens, e.nlen, e.ndist, e.distcode, 0, e.work, p), e.distbits = p.bits, D) {
							A.msg = "invalid distances set", e.mode = Xi;
							break;
						}
						if (e.mode = Zi, t === Li) break A;
					case Zi: e.mode = Wi;
					case Wi:
						if (I >= 6 && r >= 258) {
							A.next_out = s, A.avail_out = r, A.next_in = g, A.avail_in = I, e.hold = o, e.bits = n, pi(A, C), s = A.next_out, a = A.output, r = A.avail_out, g = A.next_in, i = A.input, I = A.avail_in, o = e.hold, n = e.bits, e.mode === Ti && (e.back = -1);
							break;
						}
						for (e.back = 0; m = e.lencode[o & (1 << e.lenbits) - 1], l = m >>> 24, c = m >>> 16 & 255, u = 65535 & m, !(l <= n);) {
							if (0 === I) break A;
							I--, o += i[g++] << n, n += 8;
						}
						if (c && !(240 & c)) {
							for (f = l, d = c, w = u; m = e.lencode[w + ((o & (1 << f + d) - 1) >> f)], l = m >>> 24, c = m >>> 16 & 255, u = 65535 & m, !(f + l <= n);) {
								if (0 === I) break A;
								I--, o += i[g++] << n, n += 8;
							}
							o >>>= f, n -= f, e.back += f;
						}
						if (o >>>= l, n -= l, e.back += l, e.length = u, 0 === c) {
							e.mode = 16205;
							break;
						}
						if (32 & c) {
							e.back = -1, e.mode = Ti;
							break;
						}
						if (64 & c) {
							A.msg = "invalid literal/length code", e.mode = Xi;
							break;
						}
						e.extra = 15 & c, e.mode = 16201;
					case 16201:
						if (e.extra) {
							for (G = e.extra; n < G;) {
								if (0 === I) break A;
								I--, o += i[g++] << n, n += 8;
							}
							e.length += o & (1 << e.extra) - 1, o >>>= e.extra, n -= e.extra, e.back += e.extra;
						}
						e.was = e.length, e.mode = 16202;
					case 16202:
						for (; m = e.distcode[o & (1 << e.distbits) - 1], l = m >>> 24, c = m >>> 16 & 255, u = 65535 & m, !(l <= n);) {
							if (0 === I) break A;
							I--, o += i[g++] << n, n += 8;
						}
						if (!(240 & c)) {
							for (f = l, d = c, w = u; m = e.distcode[w + ((o & (1 << f + d) - 1) >> f)], l = m >>> 24, c = m >>> 16 & 255, u = 65535 & m, !(f + l <= n);) {
								if (0 === I) break A;
								I--, o += i[g++] << n, n += 8;
							}
							o >>>= f, n -= f, e.back += f;
						}
						if (o >>>= l, n -= l, e.back += l, 64 & c) {
							A.msg = "invalid distance code", e.mode = Xi;
							break;
						}
						e.offset = u, e.extra = 15 & c, e.mode = 16203;
					case 16203:
						if (e.extra) {
							for (G = e.extra; n < G;) {
								if (0 === I) break A;
								I--, o += i[g++] << n, n += 8;
							}
							e.offset += o & (1 << e.extra) - 1, o >>>= e.extra, n -= e.extra, e.back += e.extra;
						}
						if (e.offset > e.dmax) {
							A.msg = "invalid distance too far back", e.mode = Xi;
							break;
						}
						e.mode = 16204;
					case 16204:
						if (0 === r) break A;
						if (E = C - r, e.offset > E) {
							if (E = e.offset - E, E > e.whave && e.sane) {
								A.msg = "invalid distance too far back", e.mode = Xi;
								break;
							}
							E > e.wnext ? (E -= e.wnext, h = e.wsize - E) : h = e.wnext - E, E > e.length && (E = e.length), Q = e.window;
						} else Q = a, h = s - e.offset, E = e.length;
						E > r && (E = r), r -= E, e.length -= E;
						do
							a[s++] = Q[h++];
						while (--E);
						0 === e.length && (e.mode = Wi);
						break;
					case 16205:
						if (0 === r) break A;
						a[s++] = e.length, r--, e.mode = Wi;
						break;
					case Vi:
						if (e.wrap) {
							for (; n < 32;) {
								if (0 === I) break A;
								I--, o |= i[g++] << n, n += 8;
							}
							if (C -= r, A.total_out += C, e.total += C, 4 & e.wrap && C && (A.adler = e.check = e.flags ? ee(e.check, a, C, s - C) : Ae(e.check, a, C, s - C)), C = r, 4 & e.wrap && (e.flags ? o : $i(o)) !== e.check) {
								A.msg = "incorrect data check", e.mode = Xi;
								break;
							}
							o = 0, n = 0;
						}
						e.mode = 16207;
					case 16207:
						if (e.wrap && e.flags) {
							for (; n < 32;) {
								if (0 === I) break A;
								I--, o += i[g++] << n, n += 8;
							}
							if (4 & e.wrap && o !== (4294967295 & e.total)) {
								A.msg = "incorrect length check", e.mode = Xi;
								break;
							}
							o = 0, n = 0;
						}
						e.mode = 16208;
					case 16208:
						D = vi;
						break A;
					case Xi:
						D = Ki;
						break A;
					case 16210: return qi;
					default: return Yi;
				}
				return A.next_out = s, A.avail_out = r, A.next_in = g, A.avail_in = I, e.hold = o, e.bits = n, (e.wsize || C !== A.avail_out && e.mode < Xi && (e.mode < Vi || t !== Fi)) && oa(A, A.output, A.next_out, C - A.avail_out), B -= A.avail_in, C -= A.avail_out, A.total_in += B, A.total_out += C, e.total += C, 4 & e.wrap && C && (A.adler = e.check = e.flags ? ee(e.check, a, C, A.next_out - C) : Ae(e.check, a, C, A.next_out - C)), A.data_type = e.bits + (e.last ? 64 : 0) + (e.mode === Ti ? 128 : 0) + (e.mode === Zi || e.mode === zi ? 256 : 0), (0 === B && 0 === C || t === Fi) && D === Ui && (D = Hi), D;
			},
			inflateEnd: (A) => {
				if (Aa(A)) return Yi;
				let t = A.state;
				return t.window && (t.window = null), A.state = null, Ui;
			},
			inflateGetHeader: (A, t) => {
				if (Aa(A)) return Yi;
				const e = A.state;
				return 2 & e.wrap ? (e.head = t, t.done = !1, Ui) : Yi;
			},
			inflateSetDictionary: (A, t) => {
				const e = t.length;
				let i, a, g;
				return Aa(A) ? Yi : (i = A.state, 0 !== i.wrap && i.mode !== Oi ? Yi : i.mode === Oi && (a = 1, a = Ae(a, t, e, 0), a !== i.check) ? Ki : (g = oa(A, t, e, e), g ? (i.mode = 16210, qi) : (i.havedict = 1, Ui)));
			},
			inflateInfo: "pako inflate (from Nodeca project)"
		}, Ba = Oa, Ca = Object.prototype.toString, {Z_NO_FLUSH: Ea, Z_FINISH: ha, Z_OK: Qa, Z_STREAM_END: la, Z_NEED_DICT: ca, Z_STREAM_ERROR: ua, Z_DATA_ERROR: fa, Z_MEM_ERROR: da, Z_BUF_ERROR: wa} = ae, ya = {
			chunkSize: 65536,
			windowBits: 15,
			to: ""
		}, Ta.prototype.push = function(A, t) {
			const e = this.strm, i = this.options.chunkSize, a = this.options.dictionary;
			let g, s, I;
			if (this.ended) return !1;
			for (s = t === ~~t ? t : !0 === t ? ha : Ea, "[object ArrayBuffer]" === Ca.call(A) ? e.input = new Uint8Array(A) : e.input = A, e.next_in = 0, e.avail_in = e.input.length;;) {
				for (0 === e.avail_out && (e.output = new Uint8Array(i), e.next_out = 0, e.avail_out = i), g = na.inflate(e, s), g === ca && a && (g = na.inflateSetDictionary(e, a), g === Qa ? g = na.inflate(e, s) : g === fa && (g = ca)); e.avail_in > 0 && g === la && 2 & e.state.wrap && 0 !== e.state.flags && 0 !== e.input[e.next_in];) na.inflateReset(e), g = na.inflate(e, s);
				switch (g) {
					case ua:
					case fa:
					case ca:
					case da: return this.onEnd(g), this.ended = !0, !1;
				}
				if (I = e.avail_out, e.next_out && (0 === e.avail_out || g === la || s > 0)) if ("string" === this.options.to) {
					let A = Bi.utf8border(e.output, e.next_out), t = e.next_out - A, a = Bi.buf2string(e.output, A);
					e.next_out = t, e.avail_out = i - t, t && e.output.set(e.output.subarray(A, A + t), 0), this.onData(a);
				} else this.onData(e.output.length === e.next_out ? e.output : e.output.subarray(0, e.next_out)), e.avail_out = 0, e.next_out = 0;
				if (g !== Qa && g !== wa || 0 !== I) {
					if (g === la) return g = na.inflateEnd(this.strm), this.onEnd(g), this.ended = !0, !0;
					if (0 === e.avail_in) {
						if (s === ha) return g = na.inflateEnd(this.strm), this.onEnd(g === Qa ? wa : g), this.ended = !0, !1;
						break;
					}
				}
			}
			return !0;
		}, Ta.prototype.onData = function(A) {
			this.chunks.push(A);
		}, Ta.prototype.onEnd = function(A) {
			A === Qa && ("string" === this.options.to ? this.result = this.chunks.join("") : this.result = Ii.flattenChunks(this.chunks)), this.chunks = [], this.err = A, this.msg = this.strm.msg;
		}, Da = {
			Inflate: Ta,
			inflate: ja,
			inflateRaw: za,
			ungzip: ja,
			constants: ae
		}, {Deflate: ma, deflate: Sa, deflateRaw: pa, gzip: Ga} = mi, {Inflate: Ma, inflate: Na, inflateRaw: _a, ungzip: ka} = Da, ba = Na;
	}), cg = r({ default: () => Za }), ug = s(() => {
		lg(), WA(), Za = class extends HA {
			decodeBlock(A) {
				return ba(new Uint8Array(A)).buffer;
			}
		};
	}), fg = r({ default: () => Wa }), dg = s(() => {
		WA(), Wa = class extends HA {
			decodeBlock(A) {
				const t = new DataView(A), e = [];
				for (let i = 0; i < A.byteLength; ++i) {
					let A = t.getInt8(i);
					if (A < 0) {
						const a = t.getUint8(i + 1);
						A = -A;
						for (let t = 0; t <= A; ++t) e.push(a);
						i += 1;
					} else {
						for (let a = 0; a <= A; ++a) e.push(t.getUint8(i + a + 1));
						i += A + 1;
					}
				}
				return new Uint8Array(e).buffer;
			}
		};
	}), wg = I((A, t) => {
		(function() {
			var A, e, i = function() {
				var A = {
					defaultNoDataValue: -34027999387901484e22,
					decode: function(g, s) {
						var I = (s = s || {}).encodedMaskData || null === s.encodedMaskData, r = a(g, s.inputOffset || 0, I), o = null !== s.noDataValue ? s.noDataValue : A.defaultNoDataValue, n = t(r, s.pixelType || Float32Array, s.encodedMaskData, o, s.returnMask), B = {
							width: r.width,
							height: r.height,
							pixelData: n.resultPixels,
							minValue: n.minValue,
							maxValue: r.pixels.maxValue,
							noDataValue: o
						};
						return n.resultMask && (B.maskData = n.resultMask), s.returnEncodedMask && r.mask && (B.encodedMaskData = r.mask.bitset ? r.mask.bitset : null), s.returnFileInfo && (B.fileInfo = e(r), s.computeUsedBitDepths && (B.fileInfo.bitDepths = i(r))), B;
					}
				}, t = function(A, t, e, i, a) {
					var s, I = 0, r = A.pixels.numBlocksX, o = A.pixels.numBlocksY, n = Math.floor(A.width / r), B = Math.floor(A.height / o), C = 2 * A.maxZError, E = Number.MAX_VALUE;
					e = e || (A.mask ? A.mask.bitset : null);
					var h, Q = new t(A.width * A.height);
					a && e && (h = new Uint8Array(A.width * A.height));
					for (var l, c, u = new Float32Array(n * B), f = 0; f <= o; f++) {
						var d = f !== o ? B : A.height % o;
						if (0 !== d) for (var w = 0; w <= r; w++) {
							var y = w !== r ? n : A.width % r;
							if (0 !== y) {
								var D, m, S, p, G = f * A.width * B + w * n, M = A.width - y, N = A.pixels.blocks[I];
								if (N.encoding < 2 ? (0 === N.encoding ? D = N.rawData : (g(N.stuffedData, N.bitsPerPixel, N.numValidPixels, N.offset, C, u, A.pixels.maxValue), D = u), m = 0) : S = 2 === N.encoding ? 0 : N.offset, e) for (c = 0; c < d; c++) {
									for (7 & G && (p = e[G >> 3], p <<= 7 & G), l = 0; l < y; l++) 7 & G || (p = e[G >> 3]), 128 & p ? (h && (h[G] = 1), E = E > (s = N.encoding < 2 ? D[m++] : S) ? s : E, Q[G++] = s) : (h && (h[G] = 0), Q[G++] = i), p <<= 1;
									G += M;
								}
								else if (N.encoding < 2) for (c = 0; c < d; c++) {
									for (l = 0; l < y; l++) E = E > (s = D[m++]) ? s : E, Q[G++] = s;
									G += M;
								}
								else for (E = E > S ? S : E, c = 0; c < d; c++) {
									for (l = 0; l < y; l++) Q[G++] = S;
									G += M;
								}
								if (1 === N.encoding && m !== N.numValidPixels) throw "Block and Mask do not match";
								I++;
							}
						}
					}
					return {
						resultPixels: Q,
						resultMask: h,
						minValue: E
					};
				}, e = function(A) {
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
				}, i = function(A) {
					for (var t = A.pixels.numBlocksX * A.pixels.numBlocksY, e = {}, i = 0; i < t; i++) {
						var a = A.pixels.blocks[i];
						0 === a.encoding ? e.float32 = !0 : 1 === a.encoding ? e[a.bitsPerPixel] = !0 : e[0] = !0;
					}
					return Object.keys(e);
				}, a = function(A, t, e) {
					var i = {}, a = new Uint8Array(A, t, 10);
					if (i.fileIdentifierString = String.fromCharCode.apply(null, a), "CntZImage" !== i.fileIdentifierString.trim()) throw "Unexpected file identifier string: " + i.fileIdentifierString;
					t += 10;
					var g = new DataView(A, t, 24);
					if (i.fileVersion = g.getInt32(0, !0), i.imageType = g.getInt32(4, !0), i.height = g.getUint32(8, !0), i.width = g.getUint32(12, !0), i.maxZError = g.getFloat64(16, !0), t += 24, !e) if (g = new DataView(A, t, 16), i.mask = {}, i.mask.numBlocksY = g.getUint32(0, !0), i.mask.numBlocksX = g.getUint32(4, !0), i.mask.numBytes = g.getUint32(8, !0), i.mask.maxValue = g.getFloat32(12, !0), t += 16, i.mask.numBytes > 0) {
						var s = new Uint8Array(Math.ceil(i.width * i.height / 8)), I = (g = new DataView(A, t, i.mask.numBytes)).getInt16(0, !0), r = 2, o = 0;
						do {
							if (I > 0) for (; I--;) s[o++] = g.getUint8(r++);
							else {
								var n = g.getUint8(r++);
								for (I = -I; I--;) s[o++] = n;
							}
							I = g.getInt16(r, !0), r += 2;
						} while (r < i.mask.numBytes);
						if (-32768 !== I || o < s.length) throw "Unexpected end of mask RLE encoding";
						i.mask.bitset = s, t += i.mask.numBytes;
					} else 0 === (i.mask.numBytes | i.mask.numBlocksY | i.mask.maxValue) && (i.mask.bitset = new Uint8Array(Math.ceil(i.width * i.height / 8)));
					g = new DataView(A, t, 16), i.pixels = {}, i.pixels.numBlocksY = g.getUint32(0, !0), i.pixels.numBlocksX = g.getUint32(4, !0), i.pixels.numBytes = g.getUint32(8, !0), i.pixels.maxValue = g.getFloat32(12, !0), t += 16;
					var B = i.pixels.numBlocksX, C = i.pixels.numBlocksY, E = B + (i.width % B > 0 ? 1 : 0), h = C + (i.height % C > 0 ? 1 : 0);
					i.pixels.blocks = new Array(E * h);
					for (var Q = 0, l = 0; l < h; l++) for (var c = 0; c < E; c++) {
						var u = 0, f = A.byteLength - t;
						g = new DataView(A, t, Math.min(10, f));
						var d = {};
						i.pixels.blocks[Q++] = d;
						var w = g.getUint8(0);
						if (u++, d.encoding = 63 & w, d.encoding > 3) throw "Invalid block encoding (" + d.encoding + ")";
						if (2 !== d.encoding) {
							if (0 !== w && 2 !== w) {
								if (w >>= 6, d.offsetType = w, 2 === w) d.offset = g.getInt8(1), u++;
								else if (1 === w) d.offset = g.getInt16(1, !0), u += 2;
								else {
									if (0 !== w) throw "Invalid block offset type";
									d.offset = g.getFloat32(1, !0), u += 4;
								}
								if (1 === d.encoding) if (w = g.getUint8(u), u++, d.bitsPerPixel = 63 & w, w >>= 6, d.numValidPixelsType = w, 2 === w) d.numValidPixels = g.getUint8(u), u++;
								else if (1 === w) d.numValidPixels = g.getUint16(u, !0), u += 2;
								else {
									if (0 !== w) throw "Invalid valid pixel count type";
									d.numValidPixels = g.getUint32(u, !0), u += 4;
								}
							}
							var y;
							if (t += u, 3 !== d.encoding) {
								if (0 === d.encoding) {
									var D = (i.pixels.numBytes - 1) / 4;
									if (D !== Math.floor(D)) throw "uncompressed block has invalid length";
									y = /* @__PURE__ */ new ArrayBuffer(4 * D), new Uint8Array(y).set(new Uint8Array(A, t, 4 * D)), d.rawData = new Float32Array(y), t += 4 * D;
								} else if (1 === d.encoding) {
									var m = Math.ceil(d.numValidPixels * d.bitsPerPixel / 8), S = Math.ceil(m / 4);
									y = /* @__PURE__ */ new ArrayBuffer(4 * S), new Uint8Array(y).set(new Uint8Array(A, t, m)), d.stuffedData = new Uint32Array(y), t += m;
								}
							}
						} else t++;
					}
					return i.eofOffset = t, i;
				}, g = function(A, t, e, i, a, g, s) {
					var I, r, o, n = (1 << t) - 1, B = 0, C = 0, E = Math.ceil((s - i) / a), h = 4 * A.length - Math.ceil(t * e / 8);
					for (A[A.length - 1] <<= 8 * h, I = 0; I < e; I++) {
						if (0 === C && (o = A[B++], C = 32), C >= t) r = o >>> C - t & n, C -= t;
						else {
							var Q = t - C;
							r = (o & n) << Q & n, r += (o = A[B++]) >>> (C = 32 - Q);
						}
						g[I] = r < E ? i + r * a : s;
					}
					return g;
				};
				return A;
			}(), a = function() {
				"use strict";
				var A = function(A, t, e, i, a, g, s, I) {
					var r, o, n, B, C, E = (1 << e) - 1, h = 0, Q = 0, l = 4 * A.length - Math.ceil(e * i / 8);
					if (A[A.length - 1] <<= 8 * l, a) for (r = 0; r < i; r++) 0 === Q && (n = A[h++], Q = 32), Q >= e ? (o = n >>> Q - e & E, Q -= e) : (o = (n & E) << (B = e - Q) & E, o += (n = A[h++]) >>> (Q = 32 - B)), t[r] = a[o];
					else for (C = Math.ceil((I - g) / s), r = 0; r < i; r++) 0 === Q && (n = A[h++], Q = 32), Q >= e ? (o = n >>> Q - e & E, Q -= e) : (o = (n & E) << (B = e - Q) & E, o += (n = A[h++]) >>> (Q = 32 - B)), t[r] = o < C ? g + o * s : I;
				}, t = function(A, t, e, i, a, g, s, I) {
					var r, o, n, B, C = (1 << e) - 1, E = 0, h = 0, Q = 0;
					if (a) for (r = 0; r < i; r++) 0 === h && (n = A[E++], h = 32, Q = 0), h >= e ? (o = n >>> Q & C, h -= e, Q += e) : (o = n >>> Q & C, h = 32 - (B = e - h), o |= ((n = A[E++]) & (1 << B) - 1) << e - B, Q = B), t[r] = a[o];
					else {
						var l = Math.ceil((I - g) / s);
						for (r = 0; r < i; r++) 0 === h && (n = A[E++], h = 32, Q = 0), h >= e ? (o = n >>> Q & C, h -= e, Q += e) : (o = n >>> Q & C, h = 32 - (B = e - h), o |= ((n = A[E++]) & (1 << B) - 1) << e - B, Q = B), t[r] = o < l ? g + o * s : I;
					}
					return t;
				}, e = {
					HUFFMAN_LUT_BITS_MAX: 12,
					computeChecksumFletcher32: function(A) {
						for (var t = 65535, e = 65535, i = A.length, a = Math.floor(i / 2), g = 0; a;) {
							var s = a >= 359 ? 359 : a;
							a -= s;
							do
								t += A[g++] << 8, e += t += A[g++];
							while (--s);
							t = (65535 & t) + (t >>> 16), e = (65535 & e) + (e >>> 16);
						}
						return 1 & i && (e += t += A[g] << 8), ((e = (65535 & e) + (e >>> 16)) << 16 | (t = (65535 & t) + (t >>> 16))) >>> 0;
					},
					readHeaderInfo: function(A, t) {
						var e = t.ptr, i = new Uint8Array(A, e, 6), a = {};
						if (a.fileIdentifierString = String.fromCharCode.apply(null, i), 0 !== a.fileIdentifierString.lastIndexOf("Lerc2", 0)) throw "Unexpected file identifier string (expect Lerc2 ): " + a.fileIdentifierString;
						e += 6;
						var g, s = new DataView(A, e, 8), I = s.getInt32(0, !0);
						if (a.fileVersion = I, e += 4, I >= 3 && (a.checksum = s.getUint32(4, !0), e += 4), s = new DataView(A, e, 12), a.height = s.getUint32(0, !0), a.width = s.getUint32(4, !0), e += 8, I >= 4 ? (a.numDims = s.getUint32(8, !0), e += 4) : a.numDims = 1, s = new DataView(A, e, 40), a.numValidPixel = s.getUint32(0, !0), a.microBlockSize = s.getInt32(4, !0), a.blobSize = s.getInt32(8, !0), a.imageType = s.getInt32(12, !0), a.maxZError = s.getFloat64(16, !0), a.zMin = s.getFloat64(24, !0), a.zMax = s.getFloat64(32, !0), e += 40, t.headerInfo = a, t.ptr = e, I >= 3 && (g = I >= 4 ? 52 : 48, this.computeChecksumFletcher32(new Uint8Array(A, e - g, a.blobSize - 14)) !== a.checksum)) throw "Checksum failed.";
						return !0;
					},
					checkMinMaxRanges: function(A, t) {
						var e = t.headerInfo, i = this.getDataTypeArray(e.imageType), a = e.numDims * this.getDataTypeSize(e.imageType), g = this.readSubArray(A, t.ptr, i, a), s = this.readSubArray(A, t.ptr + a, i, a);
						t.ptr += 2 * a;
						var I, r = !0;
						for (I = 0; I < e.numDims; I++) if (g[I] !== s[I]) {
							r = !1;
							break;
						}
						return e.minValues = g, e.maxValues = s, r;
					},
					readSubArray: function(A, t, e, i) {
						var a;
						if (e === Uint8Array) a = new Uint8Array(A, t, i);
						else {
							var g = new ArrayBuffer(i);
							new Uint8Array(g).set(new Uint8Array(A, t, i)), a = new e(g);
						}
						return a;
					},
					readMask: function(A, t) {
						var e, i, a = t.ptr, g = t.headerInfo, s = g.width * g.height, I = g.numValidPixel, r = new DataView(A, a, 4), o = {};
						if (o.numBytes = r.getUint32(0, !0), a += 4, (0 === I || s === I) && 0 !== o.numBytes) throw "invalid mask";
						if (0 === I) e = new Uint8Array(Math.ceil(s / 8)), o.bitset = e, i = new Uint8Array(s), t.pixels.resultMask = i, a += o.numBytes;
						else if (o.numBytes > 0) {
							e = new Uint8Array(Math.ceil(s / 8));
							var n = (r = new DataView(A, a, o.numBytes)).getInt16(0, !0), B = 2, C = 0, E = 0;
							do {
								if (n > 0) for (; n--;) e[C++] = r.getUint8(B++);
								else for (E = r.getUint8(B++), n = -n; n--;) e[C++] = E;
								n = r.getInt16(B, !0), B += 2;
							} while (B < o.numBytes);
							if (-32768 !== n || C < e.length) throw "Unexpected end of mask RLE encoding";
							i = new Uint8Array(s);
							var h = 0, Q = 0;
							for (Q = 0; Q < s; Q++) 7 & Q ? (h = e[Q >> 3], h <<= 7 & Q) : h = e[Q >> 3], 128 & h && (i[Q] = 1);
							t.pixels.resultMask = i, o.bitset = e, a += o.numBytes;
						}
						return t.ptr = a, t.mask = o, !0;
					},
					readDataOneSweep: function(A, t, i, a) {
						var g, s = t.ptr, I = t.headerInfo, r = I.numDims, o = I.width * I.height, n = I.imageType, B = I.numValidPixel * e.getDataTypeSize(n) * r, C = t.pixels.resultMask;
						if (i === Uint8Array) g = new Uint8Array(A, s, B);
						else {
							var E = new ArrayBuffer(B);
							new Uint8Array(E).set(new Uint8Array(A, s, B)), g = new i(E);
						}
						if (g.length === o * r) t.pixels.resultPixels = a ? e.swapDimensionOrder(g, o, r, i, !0) : g;
						else {
							t.pixels.resultPixels = new i(o * r);
							var h = 0, Q = 0, l = 0, c = 0;
							if (r > 1) {
								if (a) {
									for (Q = 0; Q < o; Q++) if (C[Q]) for (c = Q, l = 0; l < r; l++, c += o) t.pixels.resultPixels[c] = g[h++];
								} else for (Q = 0; Q < o; Q++) if (C[Q]) for (c = Q * r, l = 0; l < r; l++) t.pixels.resultPixels[c + l] = g[h++];
							} else for (Q = 0; Q < o; Q++) C[Q] && (t.pixels.resultPixels[Q] = g[h++]);
						}
						return s += B, t.ptr = s, !0;
					},
					readHuffmanTree: function(A, t) {
						var a = this.HUFFMAN_LUT_BITS_MAX, g = new DataView(A, t.ptr, 16);
						if (t.ptr += 16, g.getInt32(0, !0) < 2) throw "unsupported Huffman version";
						var s = g.getInt32(4, !0), I = g.getInt32(8, !0), r = g.getInt32(12, !0);
						if (I >= r) return !1;
						var o = new Uint32Array(r - I);
						e.decodeBits(A, t, o);
						for (var n, B, C, E = [], h = I; h < r; h++) E[n = h - (h < s ? 0 : s)] = {
							first: o[h - I],
							second: null
						};
						var Q = A.byteLength - t.ptr, l = Math.ceil(Q / 4), c = /* @__PURE__ */ new ArrayBuffer(4 * l);
						new Uint8Array(c).set(new Uint8Array(A, t.ptr, Q));
						var u, f = new Uint32Array(c), d = 0, w = 0;
						for (u = f[0], h = I; h < r; h++) (C = E[n = h - (h < s ? 0 : s)].first) > 0 && (E[n].second = u << d >>> 32 - C, 32 - d >= C ? 32 === (d += C) && (d = 0, u = f[++w]) : (d += C - 32, u = f[++w], E[n].second |= u >>> 32 - d));
						var y, D = 0, m = new i();
						for (h = 0; h < E.length; h++) void 0 !== E[h] && (D = Math.max(D, E[h].first));
						y = D >= a ? a : D;
						var S, p, G, M, N, _ = [];
						for (h = I; h < r; h++) if ((C = E[n = h - (h < s ? 0 : s)].first) > 0) if (S = [C, n], C <= y) for (p = E[n].second << y - C, G = 1 << y - C, B = 0; B < G; B++) _[p | B] = S;
						else for (p = E[n].second, N = m, M = C - 1; M >= 0; M--) p >>> M & 1 ? (N.right || (N.right = new i()), N = N.right) : (N.left || (N.left = new i()), N = N.left), 0 !== M || N.val || (N.val = S[1]);
						return {
							decodeLut: _,
							numBitsLUTQick: y,
							numBitsLUT: D,
							tree: m,
							stuffedData: f,
							srcPtr: w,
							bitPos: d
						};
					},
					readHuffman: function(A, t, i, a) {
						var g, s, I, r, o, n, B, C, E, h = t.headerInfo.numDims, Q = t.headerInfo.height, l = t.headerInfo.width, c = l * Q, u = this.readHuffmanTree(A, t), f = u.decodeLut, d = u.tree, w = u.stuffedData, y = u.srcPtr, D = u.bitPos, m = u.numBitsLUTQick, S = u.numBitsLUT, p = 0 === t.headerInfo.imageType ? 128 : 0, G = t.pixels.resultMask, M = 0;
						D > 0 && (y++, D = 0);
						var N, _ = w[y], k = 1 === t.encodeMode, b = new i(c * h), F = b;
						if (h < 2 || k) {
							for (N = 0; N < h; N++) if (h > 1 && (F = new i(b.buffer, c * N, c), M = 0), t.headerInfo.numValidPixel === l * Q) for (C = 0, n = 0; n < Q; n++) for (B = 0; B < l; B++, C++) {
								if (s = 0, o = r = _ << D >>> 32 - m, 32 - D < m && (o = r |= w[y + 1] >>> 64 - D - m), f[o]) s = f[o][1], D += f[o][0];
								else for (o = r = _ << D >>> 32 - S, 32 - D < S && (o = r |= w[y + 1] >>> 64 - D - S), g = d, E = 0; E < S; E++) if (!(g = r >>> S - E - 1 & 1 ? g.right : g.left).left && !g.right) {
									s = g.val, D = D + E + 1;
									break;
								}
								D >= 32 && (D -= 32, _ = w[++y]), I = s - p, k ? (I += B > 0 ? M : n > 0 ? F[C - l] : M, I &= 255, F[C] = I, M = I) : F[C] = I;
							}
							else for (C = 0, n = 0; n < Q; n++) for (B = 0; B < l; B++, C++) if (G[C]) {
								if (s = 0, o = r = _ << D >>> 32 - m, 32 - D < m && (o = r |= w[y + 1] >>> 64 - D - m), f[o]) s = f[o][1], D += f[o][0];
								else for (o = r = _ << D >>> 32 - S, 32 - D < S && (o = r |= w[y + 1] >>> 64 - D - S), g = d, E = 0; E < S; E++) if (!(g = r >>> S - E - 1 & 1 ? g.right : g.left).left && !g.right) {
									s = g.val, D = D + E + 1;
									break;
								}
								D >= 32 && (D -= 32, _ = w[++y]), I = s - p, k ? (B > 0 && G[C - 1] ? I += M : n > 0 && G[C - l] ? I += F[C - l] : I += M, I &= 255, F[C] = I, M = I) : F[C] = I;
							}
						} else for (C = 0, n = 0; n < Q; n++) for (B = 0; B < l; B++) if (C = n * l + B, !G || G[C]) for (N = 0; N < h; N++, C += c) {
							if (s = 0, o = r = _ << D >>> 32 - m, 32 - D < m && (o = r |= w[y + 1] >>> 64 - D - m), f[o]) s = f[o][1], D += f[o][0];
							else for (o = r = _ << D >>> 32 - S, 32 - D < S && (o = r |= w[y + 1] >>> 64 - D - S), g = d, E = 0; E < S; E++) if (!(g = r >>> S - E - 1 & 1 ? g.right : g.left).left && !g.right) {
								s = g.val, D = D + E + 1;
								break;
							}
							D >= 32 && (D -= 32, _ = w[++y]), I = s - p, F[C] = I;
						}
						t.ptr = t.ptr + 4 * (y + 1) + (D > 0 ? 4 : 0), t.pixels.resultPixels = b, h > 1 && !a && (t.pixels.resultPixels = e.swapDimensionOrder(b, c, h, i));
					},
					decodeBits: function(e, i, a, g, s) {
						var I = i.headerInfo, r = I.fileVersion, o = 0, n = e.byteLength - i.ptr >= 5 ? 5 : e.byteLength - i.ptr, B = new DataView(e, i.ptr, n), C = B.getUint8(0);
						o++;
						var E = C >> 6, h = 0 === E ? 4 : 3 - E, Q = (32 & C) > 0, l = 31 & C, c = 0;
						if (1 === h) c = B.getUint8(o), o++;
						else if (2 === h) c = B.getUint16(o, !0), o += 2;
						else {
							if (4 !== h) throw "Invalid valid pixel count type";
							c = B.getUint32(o, !0), o += 4;
						}
						var u, f, d, w, y, D, m, S, p, G = 2 * I.maxZError, M = I.numDims > 1 ? I.maxValues[s] : I.zMax;
						if (Q) {
							for (i.counter.lut++, S = B.getUint8(o), o++, w = Math.ceil((S - 1) * l / 8), y = Math.ceil(w / 4), f = /* @__PURE__ */ new ArrayBuffer(4 * y), d = new Uint8Array(f), i.ptr += o, d.set(new Uint8Array(e, i.ptr, w)), m = new Uint32Array(f), i.ptr += w, p = 0; S - 1 >>> p;) p++;
							w = Math.ceil(c * p / 8), y = Math.ceil(w / 4), f = /* @__PURE__ */ new ArrayBuffer(4 * y), (d = new Uint8Array(f)).set(new Uint8Array(e, i.ptr, w)), u = new Uint32Array(f), i.ptr += w, D = r >= 3 ? function(A, t, e, i, a, g) {
								var s, I = (1 << t) - 1, r = 0, o = 0, n = 0, B = 0, C = 0, E = 0, h = [], Q = Math.ceil((g - i) / a);
								for (o = 0; o < e; o++) 0 === B && (s = A[r++], B = 32, E = 0), B >= t ? (C = s >>> E & I, B -= t, E += t) : (C = s >>> E & I, B = 32 - (n = t - B), C |= ((s = A[r++]) & (1 << n) - 1) << t - n, E = n), h[o] = C < Q ? i + C * a : g;
								return h.unshift(i), h;
							}(m, l, S - 1, g, G, M) : function(A, t, e, i, a, g) {
								var s, I = (1 << t) - 1, r = 0, o = 0, n = 0, B = 0, C = 0, E = [], h = 4 * A.length - Math.ceil(t * e / 8);
								A[A.length - 1] <<= 8 * h;
								var Q = Math.ceil((g - i) / a);
								for (o = 0; o < e; o++) 0 === B && (s = A[r++], B = 32), B >= t ? (C = s >>> B - t & I, B -= t) : (C = (s & I) << (n = t - B) & I, C += (s = A[r++]) >>> (B = 32 - n)), E[o] = C < Q ? i + C * a : g;
								return E.unshift(i), E;
							}(m, l, S - 1, g, G, M), r >= 3 ? t(u, a, p, c, D) : A(u, a, p, c, D);
						} else i.counter.bitstuffer++, p = l, i.ptr += o, p > 0 && (w = Math.ceil(c * p / 8), y = Math.ceil(w / 4), f = /* @__PURE__ */ new ArrayBuffer(4 * y), (d = new Uint8Array(f)).set(new Uint8Array(e, i.ptr, w)), u = new Uint32Array(f), i.ptr += w, r >= 3 ? null == g ? function(A, t, e, i) {
							var a, g, s, I, r = (1 << e) - 1, o = 0, n = 0, B = 0;
							for (a = 0; a < i; a++) 0 === n && (s = A[o++], n = 32, B = 0), n >= e ? (g = s >>> B & r, n -= e, B += e) : (g = s >>> B & r, n = 32 - (I = e - n), g |= ((s = A[o++]) & (1 << I) - 1) << e - I, B = I), t[a] = g;
						}(u, a, p, c) : t(u, a, p, c, !1, g, G, M) : null == g ? function(A, t, e, i) {
							var a, g, s, I, r = (1 << e) - 1, o = 0, n = 0, B = 4 * A.length - Math.ceil(e * i / 8);
							for (A[A.length - 1] <<= 8 * B, a = 0; a < i; a++) 0 === n && (s = A[o++], n = 32), n >= e ? (g = s >>> n - e & r, n -= e) : (g = (s & r) << (I = e - n) & r, g += (s = A[o++]) >>> (n = 32 - I)), t[a] = g;
						}(u, a, p, c) : A(u, a, p, c, !1, g, G, M));
					},
					readTiles: function(A, t, i, a) {
						var g = t.headerInfo, s = g.width, I = g.height, r = s * I, o = g.microBlockSize, n = g.imageType, B = e.getDataTypeSize(n), C = Math.ceil(s / o), E = Math.ceil(I / o);
						t.pixels.numBlocksY = E, t.pixels.numBlocksX = C, t.pixels.ptr = 0;
						var h, Q, l, c, u, f, d, w, y, D, m = 0, S = 0, p = 0, G = 0, M = 0, N = 0, _ = 0, k = 0, b = 0, F = 0, R = 0, L = 0, U = 0, v = 0, x = 0, Y = new i(o * o), K = I % o || o, q = s % o || o, H = g.numDims, J = t.pixels.resultMask, P = t.pixels.resultPixels, O = g.fileVersion >= 5 ? 14 : 15, T = g.zMax;
						for (p = 0; p < E; p++) for (M = p !== E - 1 ? o : K, G = 0; G < C; G++) for (F = p * s * o + G * o, R = s - (N = G !== C - 1 ? o : q), w = 0; w < H; w++) {
							if (H > 1 ? (D = P, F = p * s * o + G * o, P = new i(t.pixels.resultPixels.buffer, r * w * B, r), T = g.maxValues[w]) : D = null, _ = A.byteLength - t.ptr, Q = {}, x = 0, k = (h = new DataView(A, t.ptr, Math.min(10, _))).getUint8(0), x++, y = g.fileVersion >= 5 ? 4 & k : 0, b = k >> 6 & 255, (k >> 2 & O) != (G * o >> 3 & O)) throw "integrity issue";
							if (y && 0 === w) throw "integrity issue";
							if ((u = 3 & k) > 3) throw t.ptr += x, "Invalid block encoding (" + u + ")";
							if (2 !== u) if (0 === u) {
								if (y) throw "integrity issue";
								if (t.counter.uncompressed++, t.ptr += x, L = (L = M * N * B) < (U = A.byteLength - t.ptr) ? L : U, l = new ArrayBuffer(L % B === 0 ? L : L + B - L % B), new Uint8Array(l).set(new Uint8Array(A, t.ptr, L)), c = new i(l), v = 0, J) for (m = 0; m < M; m++) {
									for (S = 0; S < N; S++) J[F] && (P[F] = c[v++]), F++;
									F += R;
								}
								else for (m = 0; m < M; m++) {
									for (S = 0; S < N; S++) P[F++] = c[v++];
									F += R;
								}
								t.ptr += v * B;
							} else if (f = e.getDataTypeUsed(y && n < 6 ? 4 : n, b), d = e.getOnePixel(Q, x, f, h), x += e.getDataTypeSize(f), 3 === u) if (t.ptr += x, t.counter.constantoffset++, J) for (m = 0; m < M; m++) {
								for (S = 0; S < N; S++) J[F] && (P[F] = y ? Math.min(T, D[F] + d) : d), F++;
								F += R;
							}
							else for (m = 0; m < M; m++) {
								for (S = 0; S < N; S++) P[F] = y ? Math.min(T, D[F] + d) : d, F++;
								F += R;
							}
							else if (t.ptr += x, e.decodeBits(A, t, Y, d, w), x = 0, y) if (J) for (m = 0; m < M; m++) {
								for (S = 0; S < N; S++) J[F] && (P[F] = Y[x++] + D[F]), F++;
								F += R;
							}
							else for (m = 0; m < M; m++) {
								for (S = 0; S < N; S++) P[F] = Y[x++] + D[F], F++;
								F += R;
							}
							else if (J) for (m = 0; m < M; m++) {
								for (S = 0; S < N; S++) J[F] && (P[F] = Y[x++]), F++;
								F += R;
							}
							else for (m = 0; m < M; m++) {
								for (S = 0; S < N; S++) P[F++] = Y[x++];
								F += R;
							}
							else {
								if (y) if (J) for (m = 0; m < M; m++) for (S = 0; S < N; S++) J[F] && (P[F] = D[F]), F++;
								else for (m = 0; m < M; m++) for (S = 0; S < N; S++) P[F] = D[F], F++;
								t.counter.constant++, t.ptr += x;
							}
						}
						H > 1 && !a && (t.pixels.resultPixels = e.swapDimensionOrder(t.pixels.resultPixels, r, H, i));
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
							pixelType: e.getPixelType(A.headerInfo.imageType),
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
					constructConstantSurface: function(A, t) {
						var e = A.headerInfo.zMax, i = A.headerInfo.zMin, a = A.headerInfo.maxValues, g = A.headerInfo.numDims, s = A.headerInfo.height * A.headerInfo.width, I = 0, r = 0, o = 0, n = A.pixels.resultMask, B = A.pixels.resultPixels;
						if (n) if (g > 1) {
							if (t) for (I = 0; I < g; I++) for (o = I * s, e = a[I], r = 0; r < s; r++) n[r] && (B[o + r] = e);
							else for (r = 0; r < s; r++) if (n[r]) for (o = r * g, I = 0; I < g; I++) B[o + g] = a[I];
						} else for (r = 0; r < s; r++) n[r] && (B[r] = e);
						else if (g > 1 && i !== e) if (t) for (I = 0; I < g; I++) for (o = I * s, e = a[I], r = 0; r < s; r++) B[o + r] = e;
						else for (r = 0; r < s; r++) for (o = r * g, I = 0; I < g; I++) B[o + I] = a[I];
						else for (r = 0; r < s * g; r++) B[r] = e;
					},
					getDataTypeArray: function(A) {
						var t;
						switch (A) {
							case 0:
								t = Int8Array;
								break;
							case 1:
								t = Uint8Array;
								break;
							case 2:
								t = Int16Array;
								break;
							case 3:
								t = Uint16Array;
								break;
							case 4:
								t = Int32Array;
								break;
							case 5:
								t = Uint32Array;
								break;
							case 6:
							default:
								t = Float32Array;
								break;
							case 7: t = Float64Array;
						}
						return t;
					},
					getPixelType: function(A) {
						var t;
						switch (A) {
							case 0:
								t = "S8";
								break;
							case 1:
								t = "U8";
								break;
							case 2:
								t = "S16";
								break;
							case 3:
								t = "U16";
								break;
							case 4:
								t = "S32";
								break;
							case 5:
								t = "U32";
								break;
							case 6:
							default:
								t = "F32";
								break;
							case 7: t = "F64";
						}
						return t;
					},
					isValidPixelValue: function(A, t) {
						if (null == t) return !1;
						var e;
						switch (A) {
							case 0:
								e = t >= -128 && t <= 127;
								break;
							case 1:
								e = t >= 0 && t <= 255;
								break;
							case 2:
								e = t >= -32768 && t <= 32767;
								break;
							case 3:
								e = t >= 0 && t <= 65536;
								break;
							case 4:
								e = t >= -2147483648 && t <= 2147483647;
								break;
							case 5:
								e = t >= 0 && t <= 4294967296;
								break;
							case 6:
								e = t >= -34027999387901484e22 && t <= 34027999387901484e22;
								break;
							case 7:
								e = t >= -17976931348623157e292 && t <= 17976931348623157e292;
								break;
							default: e = !1;
						}
						return e;
					},
					getDataTypeSize: function(A) {
						var t = 0;
						switch (A) {
							case 0:
							case 1:
								t = 1;
								break;
							case 2:
							case 3:
								t = 2;
								break;
							case 4:
							case 5:
							case 6:
								t = 4;
								break;
							case 7:
								t = 8;
								break;
							default: t = A;
						}
						return t;
					},
					getDataTypeUsed: function(A, t) {
						var e = A;
						switch (A) {
							case 2:
							case 4:
								e = A - t;
								break;
							case 3:
							case 5:
								e = A - 2 * t;
								break;
							case 6:
								e = 0 === t ? A : 1 === t ? 2 : 1;
								break;
							case 7:
								e = 0 === t ? A : A - 2 * t + 1;
								break;
							default: e = A;
						}
						return e;
					},
					getOnePixel: function(A, t, e, i) {
						var a = 0;
						switch (e) {
							case 0:
								a = i.getInt8(t);
								break;
							case 1:
								a = i.getUint8(t);
								break;
							case 2:
								a = i.getInt16(t, !0);
								break;
							case 3:
								a = i.getUint16(t, !0);
								break;
							case 4:
								a = i.getInt32(t, !0);
								break;
							case 5:
								a = i.getUInt32(t, !0);
								break;
							case 6:
								a = i.getFloat32(t, !0);
								break;
							case 7:
								a = i.getFloat64(t, !0);
								break;
							default: throw "the decoder does not understand this pixel type";
						}
						return a;
					},
					swapDimensionOrder: function(A, t, e, i, a) {
						var g = 0, s = 0, I = 0, r = 0, o = A;
						if (e > 1) if (o = new i(t * e), a) for (g = 0; g < t; g++) for (r = g, I = 0; I < e; I++, r += t) o[r] = A[s++];
						else for (g = 0; g < t; g++) for (r = g, I = 0; I < e; I++, r += t) o[s++] = A[r];
						return o;
					}
				}, i = function(A, t, e) {
					this.val = A, this.left = t, this.right = e;
				};
				return {
					decode: function(A, t) {
						var i = (t = t || {}).noDataValue, a = 0, g = {};
						if (g.ptr = t.inputOffset || 0, g.pixels = {}, e.readHeaderInfo(A, g)) {
							var s = g.headerInfo, I = s.fileVersion, r = e.getDataTypeArray(s.imageType);
							if (I > 5) throw "unsupported lerc version 2." + I;
							e.readMask(A, g), s.numValidPixel === s.width * s.height || g.pixels.resultMask || (g.pixels.resultMask = t.maskData);
							var o = s.width * s.height;
							g.pixels.resultPixels = new r(o * s.numDims), g.counter = {
								onesweep: 0,
								uncompressed: 0,
								lut: 0,
								bitstuffer: 0,
								constant: 0,
								constantoffset: 0
							};
							var n, B = !t.returnPixelInterleavedDims;
							if (0 !== s.numValidPixel) if (s.zMax === s.zMin) e.constructConstantSurface(g, B);
							else if (I >= 4 && e.checkMinMaxRanges(A, g)) e.constructConstantSurface(g, B);
							else {
								var C = new DataView(A, g.ptr, 2), E = C.getUint8(0);
								if (g.ptr++, E) e.readDataOneSweep(A, g, r, B);
								else if (I > 1 && s.imageType <= 1 && Math.abs(s.maxZError - .5) < 1e-5) {
									var h = C.getUint8(1);
									if (g.ptr++, g.encodeMode = h, h > 2 || I < 4 && h > 1) throw "Invalid Huffman flag " + h;
									h ? e.readHuffman(A, g, r, B) : e.readTiles(A, g, r, B);
								} else e.readTiles(A, g, r, B);
							}
							g.eofOffset = g.ptr, t.inputOffset ? (n = g.headerInfo.blobSize + t.inputOffset - g.ptr, Math.abs(n) >= 1 && (g.eofOffset = t.inputOffset + g.headerInfo.blobSize)) : (n = g.headerInfo.blobSize - g.ptr, Math.abs(n) >= 1 && (g.eofOffset = g.headerInfo.blobSize));
							var Q = {
								width: s.width,
								height: s.height,
								pixelData: g.pixels.resultPixels,
								minValue: s.zMin,
								maxValue: s.zMax,
								validPixelCount: s.numValidPixel,
								dimCount: s.numDims,
								dimStats: {
									minValues: s.minValues,
									maxValues: s.maxValues
								},
								maskData: g.pixels.resultMask
							};
							if (g.pixels.resultMask && e.isValidPixelValue(s.imageType, i)) {
								var l = g.pixels.resultMask;
								for (a = 0; a < o; a++) l[a] || (Q.pixelData[a] = i);
								Q.noDataValue = i;
							}
							return g.noDataValue = i, t.returnFileInfo && (Q.fileInfo = e.formatFileInfo(g)), Q;
						}
					},
					getBandCount: function(A) {
						for (var t = 0, i = 0, a = {
							ptr: 0,
							pixels: {}
						}; i < A.byteLength - 58;) e.readHeaderInfo(A, a), i += a.headerInfo.blobSize, t++, a.ptr = i;
						return t;
					}
				};
			}(), g = (A = /* @__PURE__ */ new ArrayBuffer(4), e = new Uint8Array(A), new Uint32Array(A)[0] = 1, 1 === e[0]), s = { decode: function(A, t) {
				if (!g) throw "Big endian system is not supported.";
				var e, s, I = (t = t || {}).inputOffset || 0, r = new Uint8Array(A, I, 10), o = String.fromCharCode.apply(null, r);
				if ("CntZImage" === o.trim()) e = i, s = 1;
				else {
					if ("Lerc2" !== o.substring(0, 5)) throw "Unexpected file identifier string: " + o;
					e = a, s = 2;
				}
				for (var n, B, C, E, h, Q, l = 0, c = A.byteLength - 10, u = [], f = {
					width: 0,
					height: 0,
					pixels: [],
					pixelType: t.pixelType,
					mask: null,
					statistics: []
				}, d = 0; I < c;) {
					var w = e.decode(A, {
						inputOffset: I,
						encodedMaskData: n,
						maskData: C,
						returnMask: 0 === l,
						returnEncodedMask: 0 === l,
						returnFileInfo: !0,
						returnPixelInterleavedDims: t.returnPixelInterleavedDims,
						pixelType: t.pixelType || null,
						noDataValue: t.noDataValue || null
					});
					I = w.fileInfo.eofOffset, C = w.maskData, 0 === l && (n = w.encodedMaskData, f.width = w.width, f.height = w.height, f.dimCount = w.dimCount || 1, f.pixelType = w.pixelType || w.fileInfo.pixelType, f.mask = C), s > 1 && (C && u.push(C), w.fileInfo.mask && w.fileInfo.mask.numBytes > 0 && d++), l++, f.pixels.push(w.pixelData), f.statistics.push({
						minValue: w.minValue,
						maxValue: w.maxValue,
						noDataValue: w.noDataValue,
						dimStats: w.dimStats
					});
				}
				if (s > 1 && d > 1) {
					for (Q = f.width * f.height, f.bandMasks = u, (C = new Uint8Array(Q)).set(u[0]), E = 1; E < u.length; E++) for (B = u[E], h = 0; h < Q; h++) C[h] = C[h] & B[h];
					f.maskData = C;
				}
				return f;
			} };
			"function" == typeof define && define.amd ? define([], function() {
				return s;
			}) : void 0 !== t && t.exports ? t.exports = s : this.Lerc = s;
		})();
	}), yg = s(() => {
		Ag = { env: { emscripten_notify_memory_growth: (A) => {
			$a = new Uint8Array(Xa.exports.memory.buffer);
		} } }, tg = class {
			init() {
				return Va || (Va = "undefined" != typeof fetch ? fetch(`data:application/wasm;base64,${eg}`).then((A) => A.arrayBuffer()).then((A) => WebAssembly.instantiate(A, Ag)).then(this._init) : WebAssembly.instantiate(Buffer.from(eg, "base64"), Ag).then(this._init));
			}
			_init(A) {
				Xa = A.instance, Ag.env.emscripten_notify_memory_growth(0);
			}
			decode(A, t = 0) {
				if (!Xa) throw new Error("ZSTDDecoder: Await .init() before decoding.");
				const e = A.byteLength, i = Xa.exports.malloc(e);
				$a.set(A, i), t = t || Number(Xa.exports.ZSTD_findDecompressedSize(i, e));
				const a = Xa.exports.malloc(t), g = Xa.exports.ZSTD_decompress(a, t, i, e), s = $a.slice(a, a + g);
				return Xa.exports.free(i), Xa.exports.free(a), s;
			}
		}, eg = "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AikACDcACCAHIDo3AAAgEUEZSA0BIARBGGohBANAIAIpABAhOiAEIAIpABg3AAggBCA6NwAAIAIpACAhOiAEIAIpACg3ABggBCA6NwAQIAJBIGohAiAEQSBqIgQgCkkNAAsMAQsCQAJAIAUoAswCIhEgBUHgAWogJUEHcUEMbGoiDygCACICaiIHIBxLDQAgCSAPKAIEIgogAmoiBmogG0sNACAGQSBqIBQgCWtNDQELIAUgDygCCDYCoAEgBSAPKQIANwOYASAJIBQgBUGYAWogBUHMAmogHCALIBcgIhAgIQYMAQsgAiAJaiEEIA8oAgghFSARKQAAITogCSARKQAINwAIIAkgOjcAAAJAIAJBEUkNACARKQAQITogCSARKQAYNwAYIAkgOjcAECACQRBrQRFIDQAgEUEQaiECIAlBIGohEgNAIAIpABAhOiASIAIpABg3AAggEiA6NwAAIAIpACAhOiASIAIpACg3ABggEiA6NwAQIAJBIGohAiASQSBqIhIgBEkNAAsLIAQgFWshAiAFIAc2AswCIAQgC2sgFUkEQCAVIAQgF2tLDQwgIiAiIAIgC2siD2oiByAKak8EQCAKRQ0CIAQgByAK/AoAAAwCC0EAIA9rIgIEQCAEIAcgAvwKAAALIAogD2ohCiAEIA9rIQQgCyECCyAVQRBPBEAgAikAACE6IAQgAikACDcACCAEIDo3AAAgCkERSA0BIAQgCmohByAEQRBqIQQDQCACKQAQITogBCACKQAYNwAIIAQgOjcAACACKQAgITogBCACKQAoNwAYIAQgOjcAECACQSBqIQIgBEEgaiIEIAdJDQALDAELAkAgFUEHTQRAIAQgAi0AADoAACAEIAItAAE6AAEgBCACLQACOgACIAQgAi0AAzoAAyAEIAIgFUECdCIHQeAaaigCAGoiAigAADYABCACIAdBgBtqKAIAayECDAELIAQgAikAADcAAAsgCkEJSQ0AIAQgCmohDyAEQQhqIgcgAkEIaiICa0EPTARAA0AgByACKQAANwAAIAJBCGohAiAHQQhqIgcgD0kNAAwCCwALIAIpAAAhOiAHIAIpAAg3AAggByA6NwAAIApBGUgNACAEQRhqIQQDQCACKQAQITogBCACKQAYNwAIIAQgOjcAACACKQAgITogBCACKQAoNwAYIAQgOjcAECACQSBqIQIgBEEgaiIEIA9JDQALCyAGQYh/SwRAIAYhAwwLCyAFQeABaiAlQQdxQQxsaiICIA02AgggAiAMNgIEIAIgEDYCAAsgBiAJaiEJICVBAWohJSAQIC1qIAxqIS0MAQsLIAUoArABIAUoArQBRw0HIAUoAqwBQSBHDQcgDiAoayEQA0ACQCAOIBBMBEBBACECA0AgAkEDRg0CIDIgAkECdCIDaiADICZqKAIANgIAIAJBAWohAgwACwALIAVB4AFqIBBBB3FBDGxqIQoCfwJAIAgoAoTsAUECRgRAIAUoAswCIg8gCigCACIEaiIHIAgoAoDsASICSwRAIAIgD0cEQCACIA9rIgIgFCAJa0sNCyAJIA8gAhAfIAogBCACayIENgIAIAIgCWohCQsgBSAWNgLMAiAIQQA2AoTsAQJAAkACQCAEQYCABEoNACAJIAooAgQiDSAEaiIGaiAbSw0AIAZBIGogFCAJa00NAQsgBSAKKAIINgJQIAUgCikCADcDSCAJIBQgBUHIAGogBUHMAmogGSALIBcgIhAgIQYMAQsgBCAWaiEHIAQgCWohDCAKKAIIIQogFikAACE6IAkgFikACDcACCAJIDo3AAACQCAEQRFJDQAgHikAACE6IAkgHikACDcAGCAJIDo3ABAgBEEQa0ERSA0AIAlBIGohAiAeIQQDQCAEKQAQITogAiAEKQAYNwAIIAIgOjcAACAEKQAgITogAiAEKQAoNwAYIAIgOjcAECAEQSBqIQQgAkEgaiICIAxJDQALCyAMIAprIQIgBSAHNgLMAiAMIAtrIApJBEAgCiAMIBdrSw0PICIgIiACIAtrIgdqIgQgDWpPBEAgDUUNAiAMIAQgDfwKAAAMAgtBACAHayICBEAgDCAEIAL8CgAACyAHIA1qIQ0gDCAHayEMIAshAgsgCkEQTwRAIAIpAAAhOiAMIAIpAAg3AAggDCA6NwAAIA1BEUgNASAMIA1qIQcgDEEQaiEEA0AgAikAECE6IAQgAikAGDcACCAEIDo3AAAgAikAICE6IAQgAikAKDcAGCAEIDo3ABAgAkEgaiECIARBIGoiBCAHSQ0ACwwBCwJAIApBB00EQCAMIAItAAA6AAAgDCACLQABOgABIAwgAi0AAjoAAiAMIAItAAM6AAMgDCACIApBAnQiBEHgGmooAgBqIgIoAAA2AAQgAiAEQYAbaigCAGshAgwBCyAMIAIpAAA3AAALIA1BCUkNACAMIA1qIQcgDEEIaiIEIAJBCGoiAmtBD0wEQANAIAQgAikAADcAACACQQhqIQIgBEEIaiIEIAdJDQAMAgsACyACKQAAITogBCACKQAINwAIIAQgOjcAACANQRlIDQAgDEEYaiEEA0AgAikAECE6IAQgAikAGDcACCAEIDo3AAAgAikAICE6IAQgAikAKDcAGCAEIDo3ABAgAkEgaiECIARBIGoiBCAHSQ0ACwsgBkGJf08EQCAGIQMMDgsgGSEcIAYgCWoMAwsgB0EgayECAkACQCAHIBxLDQAgCSAKKAIEIhIgBGoiDGogAksNACAMQSBqIBQgCWtNDQELIAUgCigCCDYCYCAFIAopAgA3A1ggCSAUIAIgBUHYAGogBUHMAmogHCALIBcgIhAhIQwMAgsgBCAJaiEGIAooAgghCiAPKQAAITogCSAPKQAINwAIIAkgOjcAAAJAIARBEUkNACAPKQAQITogCSAPKQAYNwAYIAkgOjcAECAEQRBrQRFIDQAgD0EQaiECIAlBIGohBANAIAIpABAhOiAEIAIpABg3AAggBCA6NwAAIAIpACAhOiAEIAIpACg3ABggBCA6NwAQIAJBIGohAiAEQSBqIgQgBkkNAAsLIAYgCmshAiAFIAc2AswCIAYgC2sgCkkEQCAKIAYgF2tLDQ0gIiAiIAIgC2siB2oiBCASak8EQCASRQ0DIAYgBCAS/AoAAAwDC0EAIAdrIgIEQCAGIAQgAvwKAAALIAcgEmohEiAGIAdrIQYgCyECCyAKQRBPBEAgAikAACE6IAYgAikACDcACCAGIDo3AAAgEkERSA0CIAYgEmohByAGQRBqIQQDQCACKQAQITogBCACKQAYNwAIIAQgOjcAACACKQAgITogBCACKQAoNwAYIAQgOjcAECACQSBqIQIgBEEgaiIEIAdJDQALDAILAkAgCkEHTQRAIAYgAi0AADoAACAGIAItAAE6AAEgBiACLQACOgACIAYgAi0AAzoAAyAGIAIgCkECdCIEQeAaaigCAGoiAigAADYABCACIARBgBtqKAIAayECDAELIAYgAikAADcAAAsgEkEJSQ0BIAYgEmohByAGQQhqIgQgAkEIaiICa0EPTARAA0AgBCACKQAANwAAIAJBCGohAiAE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";
	}), Dg = r({
		default: () => gg,
		zstd: () => ag
	}), mg = s(() => {
		lg(), ig = o(wg(), 1), yg(), WA(), YA(), ag = new tg(), gg = class extends HA {
			decodeBlock(A) {
				const t = this.parameters.LercParameters?.[LA.AddCompression];
				let e = A;
				switch (t) {
					case UA.None: break;
					case UA.Deflate:
						e = ba(new Uint8Array(e)).buffer;
						break;
					case UA.Zstandard:
						e = ag.decode(new Uint8Array(e)).buffer;
						break;
					default: throw new Error(`Unsupported LERC additional compression method identifier: ${t}`);
				}
				return ig.default.decode(e, { returnPixelInterleavedDims: 1 === this.parameters.planarConfiguration }).pixels[0].buffer;
			}
		};
	}), Sg = s(() => {
		ng = { env: { emscripten_notify_memory_growth: (A) => {
			rg = new Uint8Array(Ig.exports.memory.buffer), og = new DataView(rg.buffer);
		} } }, Bg = class {
			init() {
				return sg || (sg = "undefined" != typeof fetch ? fetch(`data:application/wasm;base64,${Cg}`).then((A) => A.arrayBuffer()).then((A) => WebAssembly.instantiate(A, ng)).then(this._init) : WebAssembly.instantiate(Buffer.from(Cg, "base64"), ng).then(this._init));
			}
			_init(A) {
				Ig = A.instance, ng.env.emscripten_notify_memory_growth(0);
			}
			decode(A, t = 0) {
				if (!Ig) throw new Error("ZSTDDecoder: Await .init() before decoding.");
				const e = A.byteLength, i = Ig.exports.malloc(e);
				if (rg.set(A, i), 0 === t && (t = Number(Ig.exports.ZSTD_findDecompressedSize(i, e))), -1 === t) {
					Ig.exports.free(i);
					const t = [];
					for (const i of this.decodeStreaming([A])) t.push(i);
					if (1 === t.length) return t[0];
					const e = t.reduce((A, t) => A + t.byteLength, 0), a = new Uint8Array(e);
					let g = 0;
					for (const A of t) a.set(A, g), g += A.byteLength;
					return a;
				}
				const a = Ig.exports.malloc(t), g = Ig.exports.ZSTD_decompress(a, t, i, e), s = rg.slice(a, a + g);
				return Ig.exports.free(i), Ig.exports.free(a), s;
			}
			*decodeStreaming(A) {
				if (!Ig) throw new Error("ZSTDDecoder: Await .init() before decoding.");
				const t = Ig.exports.ZSTD_DStreamInSize(), e = Ig.exports.malloc(t), i = Ig.exports.ZSTD_DStreamOutSize(), a = Ig.exports.malloc(i), g = Ig.exports.ZSTD_createDCtx(), s = Ig.exports.malloc(12), I = Ig.exports.malloc(12);
				let r = 0;
				for (const o of A) {
					const A = Ig.exports.malloc(o.byteLength);
					for (rg.set(o, A), og.setInt32(s, A, !0), og.setInt32(s + 4, o.byteLength, !0), og.setInt32(s + 4 + 4, 0, !0); og.getUint32(s + 4 + 4, !0) < og.getUint32(s + 4, !0);) {
						og.setInt32(I, a, !0), og.setInt32(I + 4, i, !0), og.setInt32(I + 4 + 4, 0, !0), r = Ig.exports.ZSTD_decompressStream(g, I, s);
						const A = og.getUint32(I + 4 + 4, !0);
						yield rg.slice(a, a + A);
					}
					Ig.exports.free(A);
				}
				if (Ig.exports.ZSTD_freeDCtx(g), Ig.exports.free(e), Ig.exports.free(a), Ig.exports.free(s), Ig.exports.free(I), 0 !== r) throw new Error("Incomplete stream, more data expected.");
			}
		}, Cg = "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QQhyIQBBACEDA0AgACADTQ0DIANBQGshAwwACwALQWwhCiAOIA5B/ABqIA5B+ABqIAUgBhAGIgJBiH9LDQEgDigCeCIDIARLDQEgACAOIA4oAnwgByAIIAMgDRAlIAEgADYCACACIQoMAQtBbCEKCyAOQYABaiQAIAoLcAEEfyAAQgA3AgAgAgRAIAFBCmohBiABKAIEIQRBACECQQAhAQNAIAEgBHZFBEAgAiAGIAFBA3RqLQAAIgUgAiAFSxshAiABQQFqIQEgAyAFQRZLaiEDDAELCyAAIAI2AgQgACADQQggBGt0NgIACwuuAQEEfyABIAIoAgQiAyABKAIEaiIENgIEIAAgA0ECdEGwGWooAgAgASgCAEEAIARrdnE2AgACQCAEQSFPBEAgAUGwGjYCCAwBCyABKAIIIgMgASgCEE8EQCABEAwMAQsgAyABKAIMIgVGDQAgASADIAMgBWsgBEEDdiIGIAMgBmsgBUkbIgNrIgU2AgggASAEIANBA3RrNgIEIAEgBSgAADYCAAsgACACQQhqNgIEC40CAgN/AX4gACACaiEEAkACQCACQQhOBEAgACABayICQXlIDQELA0AgACAETw0CIAAgAS0AADoAACAAQQFqIQAgAUEBaiEBDAALAAsCQAJAIAJBb0sNACAAIARBIGsiAksNACABKQAAIQYgACABKQAINwAIIAAgBjcAACACIABrIgVBEU4EQCAAQRBqIQAgASEDA0AgAykAECEGIAAgAykAGDcACCAAIAY3AAAgAykAICEGIAAgAykAKDcAGCAAIAY3ABAgA0EgaiEDIABBIGoiACACSQ0ACwsgASAFaiEBDAELIAAhAgsDQCACIARPDQEgAiABLQAAOgAAIAJBAWohAiABQQFqIQEMAAsACwvfAQEGf0G6fyEKAkAgAigCBCIIIAIoAgAiCWoiDSABIABrSw0AQWwhCiAJIAQgAygCACILa0sNACAAIAlqIgQgAigCCCIMayECIAAgAUEgayIBIAsgCUEAEDMgAyAJIAtqNgIAAkACQCAEIAVrIAxPBEAgAiEFDAELIAwgBCAGa0sNAiAHIAcgAiAFayIDaiICIAhqTwRAIAhFDQIgBCACIAj8CgAADAILQQAgA2siAARAIAQgAiAA/AoAAAsgAyAIaiEIIAQgA2shBAsgBCABIAUgCEEBEDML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";
	}), pg = r({
		default: () => hg,
		zstd: () => Eg
	}), Gg = s(() => {
		Sg(), WA(), Eg = new Bg(), hg = class extends HA {
			decodeBlock(A) {
				return Eg.decode(new Uint8Array(A)).buffer;
			}
		};
	}), Mg = r({ default: () => Qg }), Ng = s(() => {
		WA(), Qg = class extends HA {
			constructor(A) {
				if (super(A), "undefined" == typeof createImageBitmap) throw new Error("Cannot decode WebImage as `createImageBitmap` is not available");
				if ("undefined" == typeof document && "undefined" == typeof OffscreenCanvas) throw new Error("Cannot decode WebImage as neither `document` nor `OffscreenCanvas` is not available");
			}
			async decodeBlock(A) {
				const t = new Blob([A]), e = await createImageBitmap(t);
				let i;
				"undefined" != typeof document ? (i = document.createElement("canvas"), i.width = e.width, i.height = e.height) : i = new OffscreenCanvas(e.width, e.height);
				const a = i.getContext("2d");
				a.drawImage(e, 0, 0);
				const g = a.getImageData(0, 0, e.width, e.height).data, s = this.parameters.samplesPerPixel || 4;
				if (4 === s) return g.buffer;
				if (3 === s) {
					const A = new Uint8ClampedArray(e.width * e.height * 3);
					for (let t = 0, e = 0; t < A.length; t += 3, e += 4) A[t] = g[e], A[t + 1] = g[e + 1], A[t + 2] = g[e + 2];
					return A.buffer;
				}
				throw new Error(`Unsupported SamplesPerPixel value: ${s}`);
			}
		};
	});
	const _g = /* @__PURE__ */ new Map();
	async function kg(A) {
		const t = !A.hasTag("StripOffsets");
		return {
			tileWidth: t ? await A.loadValue("TileWidth") : await A.loadValue("ImageWidth"),
			tileHeight: t ? await A.loadValue("TileLength") : await A.loadValue("RowsPerStrip") || await A.loadValue("ImageLength"),
			planarConfiguration: await A.loadValue("PlanarConfiguration"),
			bitsPerSample: await A.loadValue("BitsPerSample"),
			predictor: await A.loadValue("Predictor") || 1
		};
	}
	function bg(A, t, e = kg, i = !0) {
		Array.isArray(A) || (A = [A]), A.forEach((A) => {
			_g.set(A, {
				importFn: t,
				decoderParameterFn: e,
				preferWorker: i
			});
		});
	}
	const Fg = [
		{
			cases: [void 0, 1],
			importFn: () => Promise.resolve().then(() => (XA(), VA)).then((A) => A.default),
			preferWorker: !1
		},
		{
			cases: 5,
			importFn: () => Promise.resolve().then(() => (Ct(), $A)).then((A) => A.default)
		},
		{
			cases: 6,
			importFn: () => {
				throw new Error("old style JPEG compression is not supported.");
			}
		},
		{
			cases: 7,
			importFn: () => Promise.resolve().then(() => (Fa(), Et)).then((A) => A.default),
			decoderParameterFn: async (A) => ({
				...await kg(A),
				JPEGTables: await A.loadValue("JPEGTables")
			})
		},
		{
			cases: [8, 32946],
			importFn: () => Promise.resolve().then(() => (ug(), cg)).then((A) => A.default)
		},
		{
			cases: 32773,
			importFn: () => Promise.resolve().then(() => (dg(), fg)).then((A) => A.default)
		},
		{
			cases: 34887,
			importFn: () => Promise.resolve().then(() => (mg(), Dg)).then(async (A) => (await A.zstd.init(), A)).then((A) => A.default),
			decoderParameterFn: async (A) => ({
				...await kg(A),
				LercParameters: await A.loadValue("LercParameters")
			})
		},
		{
			cases: 5e4,
			importFn: () => Promise.resolve().then(() => (Gg(), pg)).then(async (A) => (await A.zstd.init(), A)).then((A) => A.default)
		},
		{
			cases: 50001,
			importFn: () => Promise.resolve().then(() => (Ng(), Mg)).then((A) => A.default),
			decoderParameterFn: async (A) => ({
				...await kg(A),
				samplesPerPixel: Number(await A.loadValue("SamplesPerPixel")) || 4
			}),
			preferWorker: !1
		}
	];
	for (const NB of Fg) {
		const { cases: A, importFn: t, decoderParameterFn: e, preferWorker: i } = NB;
		bg(A, t, e, i);
	}
	function Rg(A, t, e, i = 1) {
		return new (Object.getPrototypeOf(A)).constructor(t * e * i);
	}
	function Lg(A, t, e) {
		return (1 - e) * A + e * t;
	}
	function Ug(A, t, e) {
		let i = 0;
		for (let a = t; a < e; ++a) i += A[a];
		return i;
	}
	function vg(A, t, e) {
		let i;
		switch (A) {
			case 1:
				t <= 8 ? i = Uint8Array : t <= 16 ? i = Uint16Array : t <= 32 && (i = Uint32Array);
				break;
			case 2:
				8 === t ? i = Int8Array : 16 === t ? i = Int16Array : 32 === t && (i = Int32Array);
				break;
			case 3: switch (t) {
				case 16:
				case 32:
					i = Float32Array;
					break;
				case 64: i = Float64Array;
			}
		}
		if (i) {
			if ("number" == typeof e) return new i(e);
			if (e instanceof ArrayBuffer) return new i(e);
		}
		throw Error("Unsupported data format/bitsPerSample");
	}
	YA();
	var xg = class {
		constructor(A, t, e, i) {
			this.fileDirectory = A, this.littleEndian = t, this.tiles = e ? [] : null, this.isTiled = !A.hasTag("StripOffsets");
			const a = A.getValue("PlanarConfiguration") ?? 1;
			if (1 !== a && 2 !== a) throw new Error("Invalid planar configuration.");
			this.planarConfiguration = a, this.source = i;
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
			const t = this.fileDirectory.getValue("BitsPerSample") || [];
			for (let e = 0; e < t.length; ++e) A += this.getSampleByteSize(e);
			return A;
		}
		getSampleByteSize(A) {
			const t = this.fileDirectory.getValue("BitsPerSample") || [];
			if (A >= t.length) throw new RangeError(`Sample index ${A} is out of range.`);
			return Math.ceil(t[A] / 8);
		}
		getReaderForSample(A) {
			const t = this.fileDirectory.getValue("SampleFormat"), e = t ? t[A] : 1, i = (this.fileDirectory.getValue("BitsPerSample") || [])[A];
			switch (e) {
				case 1:
					if (i <= 8) return DataView.prototype.getUint8;
					if (i <= 16) return DataView.prototype.getUint16;
					if (i <= 32) return DataView.prototype.getUint32;
					break;
				case 2:
					if (i <= 8) return DataView.prototype.getInt8;
					if (i <= 16) return DataView.prototype.getInt16;
					if (i <= 32) return DataView.prototype.getInt32;
					break;
				case 3: switch (i) {
					case 16: return function(A, t) {
						return dA(this, A, t);
					};
					case 32: return DataView.prototype.getFloat32;
					case 64: return DataView.prototype.getFloat64;
				}
			}
			throw Error("Unsupported data format/bitsPerSample");
		}
		getSampleFormat(A = 0) {
			const t = this.fileDirectory.getValue("SampleFormat");
			return t ? t[A] : 1;
		}
		getBitsPerSample(A = 0) {
			const t = this.fileDirectory.getValue("BitsPerSample");
			return t ? t[A] : 0;
		}
		getArrayForSample(A, t) {
			return vg(this.getSampleFormat(A), this.getBitsPerSample(A), t);
		}
		async getTileOrStrip(A, t, e, i, a) {
			const g = Math.ceil(this.getWidth() / this.getTileWidth()), s = Math.ceil(this.getHeight() / this.getTileHeight());
			let I;
			const { tiles: r } = this;
			if (1 === this.planarConfiguration ? I = t * g + A : 2 === this.planarConfiguration && (I = e * g * s + t * g + A), void 0 === I) throw new Error("Could not determine tile or strip index.");
			let o, n;
			if (this.isTiled ? (o = Number(await this.fileDirectory.loadValueIndexed("TileOffsets", I)), n = Number(await this.fileDirectory.loadValueIndexed("TileByteCounts", I))) : (o = Number(await this.fileDirectory.loadValueIndexed("StripOffsets", I)), n = Number(await this.fileDirectory.loadValueIndexed("StripByteCounts", I))), 0 === n) {
				const i = this.getBlockHeight(t) * this.getTileWidth(), a = 2 === this.planarConfiguration ? this.getSampleByteSize(e) : this.getBytesPerPixel(), g = new ArrayBuffer(i * a);
				return this.getArrayForSample(e, g).fill(this.getGDALNoData() || 0), {
					x: A,
					y: t,
					sample: e,
					data: g
				};
			}
			const B = (await this.source.fetch([{
				offset: o,
				length: n
			}], a))[0];
			let C;
			return null !== r && r[I] ? C = r[I] : (C = (async () => {
				let A = await i.decode(B);
				const e = this.getSampleFormat(), a = this.getBitsPerSample();
				return function(A, t) {
					return (1 !== A && 2 !== A || !(t <= 32) || t % 8 != 0) && (3 !== A || 16 !== t && 32 !== t && 64 !== t);
				}(e, a) && (A = function(A, t, e, i, a, g, s) {
					const I = new DataView(A), r = 2 === e ? 1 : i, o = vg(t, a, 2 === e ? s * g : s * g * i), n = parseInt("1".repeat(a), 2);
					if (1 === t) {
						let A;
						A = 1 === e ? i * a : a;
						let t = g * A;
						7 & t && (t = t + 7 & -8);
						for (let e = 0; e < s; ++e) {
							const A = e * t;
							for (let t = 0; t < g; ++t) {
								const i = A + t * r * a;
								for (let A = 0; A < r; ++A) {
									const s = i + A * a, B = (e * g + t) * r + A, C = Math.floor(s / 8), E = s % 8;
									o[B] = E + a <= 8 ? I.getUint8(C) >> 8 - a - E & n : E + a <= 16 ? I.getUint16(C) >> 16 - a - E & n : E + a <= 24 ? (I.getUint16(C) << 8 | I.getUint8(C + 2)) >> 24 - a - E & n : I.getUint32(C) >> 32 - a - E & n;
								}
							}
						}
					}
					return o.buffer;
				}(A, e, this.planarConfiguration, this.getSamplesPerPixel(), a, this.getTileWidth(), this.getBlockHeight(t))), A;
			})(), null !== r && (r[I] = C)), {
				x: A,
				y: t,
				sample: e,
				data: await C
			};
		}
		async _readRaster(A, t, e, i, a, g, s, I, r) {
			const o = this.getTileWidth(), n = this.getTileHeight(), B = this.getWidth(), C = this.getHeight(), E = Math.max(Math.floor(A[0] / o), 0), h = Math.min(Math.ceil(A[2] / o), Math.ceil(B / o)), Q = Math.max(Math.floor(A[1] / n), 0), l = Math.min(Math.ceil(A[3] / n), Math.ceil(C / n)), c = A[2] - A[0];
			let u = this.getBytesPerPixel();
			const f = [], d = [];
			for (let m = 0; m < t.length; ++m) {
				if (1 === this.planarConfiguration) {
					const A = await this.fileDirectory.loadValue("BitsPerSample");
					if ("object" != typeof A) throw new Error("Expected BitsPerSample to be an array or typed array.");
					f.push(Ug(A, 0, t[m]) / 8);
				} else f.push(0);
				d.push(this.getReaderForSample(t[m]));
			}
			const w = [], { littleEndian: y } = this;
			for (let m = Q; m < l; ++m) for (let g = E; g < h; ++g) {
				let s;
				1 === this.planarConfiguration && (s = this.getTileOrStrip(g, m, 0, a, r));
				for (let I = 0; I < t.length; ++I) {
					const E = I, h = t[I];
					if (2 === this.planarConfiguration && (u = this.getSampleByteSize(h), s = this.getTileOrStrip(g, m, h, a, r)), !s) throw new Error("Could not get tile or strip data.");
					const Q = s.then((a) => {
						const g = a.data, s = new DataView(g), I = this.getBlockHeight(a.y), r = a.y * n, h = a.x * o, Q = r + I, l = (a.x + 1) * o, w = d[E], D = Math.min(I, I - (Q - A[3]), C - r), m = Math.min(o, o - (l - A[2]), B - h);
						for (let n = Math.max(0, A[1] - r); n < D; ++n) for (let a = Math.max(0, A[0] - h); a < m; ++a) {
							const g = (n * o + a) * u, I = w.call(s, g + f[E], y);
							let B;
							i ? (B = (n + r - A[1]) * c * t.length + (a + h - A[0]) * t.length + E, e[B] = I) : (B = (n + r - A[1]) * c + a + h - A[0], e[E][B] = I);
						}
					});
					w.push(Q);
				}
			}
			if (await Promise.all(w), g && A[2] - A[0] !== g || s && A[3] - A[1] !== s) {
				let a;
				a = i ? function(A, t, e, i, a, g, s = "nearest") {
					switch (s.toLowerCase()) {
						case "nearest": return function(A, t, e, i, a, g) {
							const s = t / i, I = e / a, r = Rg(A, i, a, g);
							for (let o = 0; o < a; ++o) {
								const a = Math.min(Math.round(I * o), e - 1);
								for (let e = 0; e < i; ++e) {
									const I = Math.min(Math.round(s * e), t - 1);
									for (let s = 0; s < g; ++s) {
										const n = A[a * t * g + I * g + s];
										r[o * i * g + e * g + s] = n;
									}
								}
							}
							return r;
						}(A, t, e, i, a, g);
						case "bilinear":
						case "linear": return function(A, t, e, i, a, g) {
							const s = t / i, I = e / a, r = Rg(A, i, a, g);
							for (let o = 0; o < a; ++o) {
								const a = I * o, n = Math.floor(a), B = Math.min(Math.ceil(a), e - 1);
								for (let e = 0; e < i; ++e) {
									const I = s * e, C = I % 1, E = Math.floor(I), h = Math.min(Math.ceil(I), t - 1);
									for (let s = 0; s < g; ++s) {
										const I = A[n * t * g + E * g + s], Q = A[n * t * g + h * g + s], l = A[B * t * g + E * g + s], c = A[B * t * g + h * g + s], u = Lg(Lg(I, Q, C), Lg(l, c, C), a % 1);
										r[o * i * g + e * g + s] = u;
									}
								}
							}
							return r;
						}(A, t, e, i, a, g);
						default: throw new Error(`Unsupported resampling method: '${s}'`);
					}
				}(e, A[2] - A[0], A[3] - A[1], g, s, t.length, I) : function(A, t, e, i, a, g = "nearest") {
					switch (g.toLowerCase()) {
						case "nearest": return function(A, t, e, i, a) {
							const g = t / i, s = e / a;
							return A.map((A) => {
								const I = Rg(A, i, a);
								for (let r = 0; r < a; ++r) {
									const a = Math.min(Math.round(s * r), e - 1);
									for (let e = 0; e < i; ++e) {
										const s = Math.min(Math.round(g * e), t - 1), o = A[a * t + s];
										I[r * i + e] = o;
									}
								}
								return I;
							});
						}(A, t, e, i, a);
						case "bilinear":
						case "linear": return function(A, t, e, i, a) {
							const g = t / i, s = e / a;
							return A.map((A) => {
								const I = Rg(A, i, a);
								for (let r = 0; r < a; ++r) {
									const a = s * r, o = Math.floor(a), n = Math.min(Math.ceil(a), e - 1);
									for (let e = 0; e < i; ++e) {
										const s = g * e, B = s % 1, C = Math.floor(s), E = Math.min(Math.ceil(s), t - 1), h = A[o * t + C], Q = A[o * t + E], l = A[n * t + C], c = A[n * t + E], u = Lg(Lg(h, Q, B), Lg(l, c, B), a % 1);
										I[r * i + e] = u;
									}
								}
								return I;
							});
						}(A, t, e, i, a);
						default: throw new Error(`Unsupported resampling method: '${g}'`);
					}
				}(e, A[2] - A[0], A[3] - A[1], g, s, I);
				const r = a;
				return r.width = g ?? A[2] - A[0], r.height = s ?? A[3] - A[1], r;
			}
			const D = e;
			return D.width = g || A[2] - A[0], D.height = s || A[3] - A[1], D;
		}
		async readRasters(A = {}) {
			const { window: t, samples: e = [], pool: i = null, width: a, height: g, resampleMethod: s, fillValue: I, signal: r } = A, o = "interleave" in A && A.interleave, n = t || [
				0,
				0,
				this.getWidth(),
				this.getHeight()
			];
			if (n[0] > n[2] || n[1] > n[3]) throw new Error("Invalid subsets");
			const B = (n[2] - n[0]) * (n[3] - n[1]), C = this.getSamplesPerPixel();
			if (e && e.length) {
				for (let c = 0; c < e.length; ++c) if (e[c] >= C) return Promise.reject(/* @__PURE__ */ new RangeError(`Invalid sample index '${e[c]}'.`));
			} else for (let c = 0; c < C; ++c) e.push(c);
			let E;
			if (o) {
				const { fileDirectory: A } = this, t = A.getValue("SampleFormat"), i = t ? Math.max.apply(null, Array.from(t)) : 1;
				if (1 !== i && 2 !== i && 3 !== i) throw new Error("Unsupported sample format for interleaved data. Must be 1, 2, or 3.");
				const a = A.getValue("BitsPerSample");
				if (E = vg(i, a ? Math.max.apply(null, Array.from(a)) : 8, B * e.length), I) {
					if (Array.isArray(I)) throw new Error("When reading interleaved data, fillValue must be a single number.");
					E.fill(I);
				}
			} else {
				E = [];
				for (let A = 0; A < e.length; ++A) {
					const t = this.getArrayForSample(e[A], B);
					Array.isArray(I) && A < I.length ? t.fill(I[A]) : I && !Array.isArray(I) && t.fill(I), E.push(t);
				}
			}
			const h = this.fileDirectory.getValue("Compression") || 1, Q = await async function(A, t) {
				if (!_g.has(A)) throw new Error(`Unknown compression method identifier: ${A}`);
				const { decoderParameterFn: e } = _g.get(A);
				return e(t);
			}(h, this.fileDirectory), l = i ? i.bindParameters(h, Q) : await async function(A, t) {
				if (!_g.has(A)) throw new Error(`Unknown compression method identifier: ${A}`);
				const { importFn: e } = _g.get(A);
				return new (await (e()))(t);
			}(h, Q);
			return await this._readRaster(n, e, E, o, l, a, g, s, r);
		}
		async readRGB(A = {}) {
			const { window: t, pool: e = null, width: i, height: a, resampleMethod: g, enableAlpha: s = !1, signal: I } = A, r = ("interleave" in A && A.interleave) ?? !1, o = t || [
				0,
				0,
				this.getWidth(),
				this.getHeight()
			];
			if (o[0] > o[2] || o[1] > o[3]) throw new Error("Invalid subsets");
			const n = this.fileDirectory.getValue("PhotometricInterpretation");
			if (n === FA.RGB) {
				let A = [
					0,
					1,
					2
				];
				const o = this.fileDirectory.getValue("ExtraSamples");
				if (o && o[0] !== RA.Unspecified && s) {
					A = [];
					const t = this.fileDirectory.getValue("BitsPerSample") || [];
					for (let e = 0; e < t.length; e += 1) A.push(e);
				}
				return this.readRasters({
					window: t,
					interleave: r,
					samples: A,
					pool: e,
					width: i,
					height: a,
					resampleMethod: g,
					signal: I
				});
			}
			let B;
			switch (n) {
				case FA.WhiteIsZero:
				case FA.BlackIsZero:
				case FA.Palette:
					B = [0];
					break;
				case FA.CMYK:
					B = [
						0,
						1,
						2,
						3
					];
					break;
				case FA.YCbCr:
				case FA.CIELab:
					B = [
						0,
						1,
						2
					];
					break;
				default: throw new Error("Invalid or unsupported photometric interpretation.");
			}
			const C = {
				window: o,
				interleave: !0,
				samples: B,
				pool: e,
				width: i,
				height: a,
				resampleMethod: g,
				signal: I
			}, { fileDirectory: E } = this, h = await this.readRasters(C), Q = 2 ** this.getBitsPerSample(0);
			let l;
			switch (n) {
				case FA.WhiteIsZero:
					l = function(A, t) {
						const { width: e, height: i } = A, a = new Uint8Array(e * i * 3);
						let g;
						for (let s = 0, I = 0; s < A.length; ++s, I += 3) g = 256 - A[s] / t * 256, a[I] = g, a[I + 1] = g, a[I + 2] = g;
						return a;
					}(h, Q);
					break;
				case FA.BlackIsZero:
					l = function(A, t) {
						const { width: e, height: i } = A, a = new Uint8Array(e * i * 3);
						let g;
						for (let s = 0, I = 0; s < A.length; ++s, I += 3) g = A[s] / t * 256, a[I] = g, a[I + 1] = g, a[I + 2] = g;
						return a;
					}(h, Q);
					break;
				case FA.Palette:
					l = function(A, t) {
						const { width: e, height: i } = A, a = new Uint8Array(e * i * 3), g = t.length / 3, s = t.length / 3 * 2;
						for (let I = 0, r = 0; I < A.length; ++I, r += 3) {
							const e = A[I];
							a[r] = t[e] / 65536 * 256, a[r + 1] = t[e + g] / 65536 * 256, a[r + 2] = t[e + s] / 65536 * 256;
						}
						return a;
					}(h, await E.loadValue("ColorMap"));
					break;
				case FA.CMYK:
					l = function(A) {
						const { width: t, height: e } = A, i = new Uint8Array(t * e * 3);
						for (let a = 0, g = 0; a < A.length; a += 4, g += 3) {
							const t = A[a], e = A[a + 1], s = A[a + 2], I = A[a + 3];
							i[g] = (255 - t) / 256 * 255 * ((255 - I) / 256), i[g + 1] = (255 - e) / 256 * 255 * ((255 - I) / 256), i[g + 2] = (255 - s) / 256 * 255 * ((255 - I) / 256);
						}
						return i;
					}(h);
					break;
				case FA.YCbCr:
					l = function(A) {
						const { width: t, height: e } = A, i = new Uint8ClampedArray(t * e * 3);
						for (let a = 0, g = 0; a < A.length; a += 3, g += 3) {
							const t = A[a], e = A[a + 1], s = A[a + 2];
							i[g] = t + 1.402 * (s - 128), i[g + 1] = t - .34414 * (e - 128) - .71414 * (s - 128), i[g + 2] = t + 1.772 * (e - 128);
						}
						return i;
					}(h);
					break;
				case FA.CIELab:
					l = function(A) {
						const { width: t, height: e } = A, i = new Uint8Array(t * e * 3);
						for (let a = 0, g = 0; a < A.length; a += 3, g += 3) {
							let t, e, s, I = (A[a + 0] + 16) / 116, r = (A[a + 1] << 24 >> 24) / 500 + I, o = I - (A[a + 2] << 24 >> 24) / 200;
							r = .95047 * (r * r * r > .008856 ? r * r * r : (r - 16 / 116) / 7.787), I = 1 * (I * I * I > .008856 ? I * I * I : (I - 16 / 116) / 7.787), o = 1.08883 * (o * o * o > .008856 ? o * o * o : (o - 16 / 116) / 7.787), t = 3.2406 * r + -1.5372 * I + -.4986 * o, e = -.9689 * r + 1.8758 * I + .0415 * o, s = .0557 * r + -.204 * I + 1.057 * o, t = t > .0031308 ? 1.055 * t ** (1 / 2.4) - .055 : 12.92 * t, e = e > .0031308 ? 1.055 * e ** (1 / 2.4) - .055 : 12.92 * e, s = s > .0031308 ? 1.055 * s ** (1 / 2.4) - .055 : 12.92 * s, i[g] = 255 * Math.max(0, Math.min(1, t)), i[g + 1] = 255 * Math.max(0, Math.min(1, e)), i[g + 2] = 255 * Math.max(0, Math.min(1, s));
						}
						return i;
					}(h);
					break;
				default: throw new Error("Unsupported photometric interpretation.");
			}
			if (!r) {
				const A = new Uint8Array(l.length / 3), t = new Uint8Array(l.length / 3), e = new Uint8Array(l.length / 3);
				for (let i = 0, a = 0; i < l.length; i += 3, ++a) A[a] = l[i], t[a] = l[i + 1], e[a] = l[i + 2];
				l = [
					A,
					t,
					e
				];
			}
			const c = l;
			return c.width = h.width, c.height = h.height, c;
		}
		async getTiePoints() {
			if (!this.fileDirectory.hasTag("ModelTiepoint")) return [];
			const A = await this.fileDirectory.loadValue("ModelTiepoint");
			if ("object" != typeof A) throw new Error("Expected ModelTiepoint to be an array or typed array.");
			const t = [];
			for (let e = 0; e < A.length; e += 6) t.push({
				i: A[e],
				j: A[e + 1],
				k: A[e + 2],
				x: A[e + 3],
				y: A[e + 4],
				z: A[e + 5]
			});
			return t;
		}
		async getGDALMetadata(A = null) {
			const t = {};
			if (!this.fileDirectory.hasTag("GDAL_METADATA")) return null;
			let e = function(A, t) {
				const e = [], i = !1;
				let a, g = 0;
				for (; a = mA(A, t, {
					debug: i,
					startIndex: g
				});) g = a.start + 1 + 4, e.push(a);
				return e;
			}(await this.fileDirectory.loadValue("GDAL_METADATA"), "Item");
			e = null === A ? e.filter((A) => void 0 === wA(A, "sample")) : e.filter((t) => Number(wA(t, "sample")) === A);
			for (let i = 0; i < e.length; ++i) {
				const A = e[i];
				t[wA(A, "name")] = A.inner;
			}
			return t;
		}
		getGDALNoData() {
			const A = this.fileDirectory.hasTag("GDAL_NODATA") && this.fileDirectory.getValue("GDAL_NODATA");
			return A ? Number(A.substring(0, A.length - 1)) : null;
		}
		getOrigin() {
			const A = this.fileDirectory.getValue("ModelTiepoint"), t = this.fileDirectory.getValue("ModelTransformation");
			if (A && 6 === A.length) return [
				A[3],
				A[4],
				A[5]
			];
			if (t) return [
				t[3],
				t[7],
				t[11]
			];
			throw new Error("The image does not have an affine transformation.");
		}
		getResolution(A = null) {
			const t = this.fileDirectory.getValue("ModelPixelScale"), e = this.fileDirectory.getValue("ModelTransformation");
			if (t) return [
				t[0],
				-t[1],
				t[2]
			];
			if (e) return 0 === e[1] && 0 === e[4] ? [
				e[0],
				-e[5],
				e[10]
			] : [
				Math.sqrt(e[0] * e[0] + e[4] * e[4]),
				-Math.sqrt(e[1] * e[1] + e[5] * e[5]),
				e[10]
			];
			if (A) {
				const [t, e, i] = A.getResolution();
				return [
					t * A.getWidth() / this.getWidth(),
					e * A.getHeight() / this.getHeight(),
					i * A.getWidth() / this.getWidth()
				];
			}
			throw new Error("The image does not have an affine transformation.");
		}
		pixelIsArea() {
			return 1 === this.getGeoKeys()?.GTRasterTypeGeoKey;
		}
		getBoundingBox(A = !1) {
			const t = this.getHeight(), e = this.getWidth(), i = this.fileDirectory.getValue("ModelTransformation");
			if (i && !A) {
				const [A, a, , g, s, I, , r] = i, o = [
					[0, 0],
					[0, t],
					[e, 0],
					[e, t]
				].map(([t, e]) => [g + A * t + a * e, r + s * t + I * e]), n = o.map((A) => A[0]), B = o.map((A) => A[1]);
				return [
					Math.min(...n),
					Math.min(...B),
					Math.max(...n),
					Math.max(...B)
				];
			}
			{
				const A = this.getOrigin(), i = this.getResolution(), a = A[0], g = A[1], s = a + i[0] * e, I = g + i[1] * t;
				return [
					Math.min(a, s),
					Math.min(g, I),
					Math.max(a, s),
					Math.max(g, I)
				];
			}
		}
	}, Yg = class {
		constructor(A) {
			this._dataView = new DataView(A);
		}
		get buffer() {
			return this._dataView.buffer;
		}
		getUint64(A, t) {
			const e = this.getUint32(A, t), i = this.getUint32(A + 4, t);
			let a;
			if (t) {
				if (a = e + 2 ** 32 * i, !Number.isSafeInteger(a)) throw new Error(`${a} exceeds MAX_SAFE_INTEGER. Precision may be lost. Please report if you get this message to https://github.com/geotiffjs/geotiff.js/issues`);
				return a;
			}
			if (a = 2 ** 32 * e + i, !Number.isSafeInteger(a)) throw new Error(`${a} exceeds MAX_SAFE_INTEGER. Precision may be lost. Please report if you get this message to https://github.com/geotiffjs/geotiff.js/issues`);
			return a;
		}
		getInt64(A, t) {
			let e = 0;
			const i = (128 & this._dataView.getUint8(A + (t ? 7 : 0))) > 0;
			let a = !0;
			for (let g = 0; g < 8; g++) {
				let s = this._dataView.getUint8(A + (t ? g : 7 - g));
				i && (a ? 0 !== s && (s = 255 & ~(s - 1), a = !1) : s = 255 & ~s), e += s * 256 ** g;
			}
			return i && (e = -e), e;
		}
		getUint8(A) {
			return this._dataView.getUint8(A);
		}
		getInt8(A) {
			return this._dataView.getInt8(A);
		}
		getUint16(A, t) {
			return this._dataView.getUint16(A, t);
		}
		getInt16(A, t) {
			return this._dataView.getInt16(A, t);
		}
		getUint32(A, t) {
			return this._dataView.getUint32(A, t);
		}
		getInt32(A, t) {
			return this._dataView.getInt32(A, t);
		}
		getFloat16(A, t) {
			return dA(this._dataView, A, t);
		}
		getFloat32(A, t) {
			return this._dataView.getFloat32(A, t);
		}
		getFloat64(A, t) {
			return this._dataView.getFloat64(A, t);
		}
	}, Kg = class {
		constructor(A, t, e, i) {
			this._dataView = new DataView(A), this._sliceOffset = t, this._littleEndian = e, this._bigTiff = i;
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
		covers(A, t) {
			return this.sliceOffset <= A && this.sliceTop >= A + t;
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
			const t = this.readUint32(A), e = this.readUint32(A + 4);
			let i;
			if (this._littleEndian) {
				if (i = t + 2 ** 32 * e, !Number.isSafeInteger(i)) throw new Error(`${i} exceeds MAX_SAFE_INTEGER. Precision may be lost. Please report if you get this message to https://github.com/geotiffjs/geotiff.js/issues`);
				return i;
			}
			if (i = 2 ** 32 * t + e, !Number.isSafeInteger(i)) throw new Error(`${i} exceeds MAX_SAFE_INTEGER. Precision may be lost. Please report if you get this message to https://github.com/geotiffjs/geotiff.js/issues`);
			return i;
		}
		readInt64(A) {
			let t = 0;
			const e = (128 & this._dataView.getUint8(A + (this._littleEndian ? 7 : 0))) > 0;
			let i = !0;
			for (let a = 0; a < 8; a++) {
				let g = this._dataView.getUint8(A + (this._littleEndian ? a : 7 - a));
				e && (i ? 0 !== g && (g = 255 & ~(g - 1), i = !1) : g = 255 & ~g), t += g * 256 ** a;
			}
			return e && (t = -t), t;
		}
		readOffset(A) {
			return this._bigTiff ? this.readUint64(A) : this.readUint32(A);
		}
	}, qg = class {
		async fetch(A, t) {
			return Promise.all(A.map(async (A) => (await this.fetchSlice(A, t)).data));
		}
		async fetchSlice(A, t) {
			throw new Error(`fetching of slice ${A} not possible, not implemented`);
		}
		get fileSize() {
			return null;
		}
		async close() {}
	}, Hg = I((A, t) => {
		t.exports = {};
	}), Jg = class extends qg {
		constructor(A) {
			super(), this.file = A;
		}
		async fetchSlice(A, t) {
			return new Promise((e, i) => {
				const a = this.file.slice(A.offset, A.offset + A.length), g = new FileReader();
				g.onload = () => e({
					data: g.result,
					offset: A.offset,
					length: A.length
				}), g.onerror = i, g.onabort = i, g.readAsArrayBuffer(a), t && t.addEventListener("abort", () => g.abort());
			});
		}
	};
	function Pg(A, t) {
		switch (A) {
			case MA.BYTE:
			case MA.ASCII:
			case MA.UNDEFINED: return new Uint8Array(t);
			case MA.SBYTE: return new Int8Array(t);
			case MA.SHORT: return new Uint16Array(t);
			case MA.SSHORT: return new Int16Array(t);
			case MA.LONG:
			case MA.IFD: return new Uint32Array(t);
			case MA.SLONG: return new Int32Array(t);
			case MA.LONG8:
			case MA.IFD8:
			case MA.SLONG8: return new Array(t);
			case MA.RATIONAL: return new Uint32Array(2 * t);
			case MA.SRATIONAL: return new Int32Array(2 * t);
			case MA.FLOAT: return new Float32Array(t);
			case MA.DOUBLE: return new Float64Array(t);
			default: throw new RangeError(`Invalid field type: ${A}`);
		}
	}
	function Og(A, t) {
		switch (t) {
			case MA.BYTE:
			case MA.ASCII:
			case MA.UNDEFINED: return A.readUint8;
			case MA.SBYTE: return A.readInt8;
			case MA.SHORT: return A.readUint16;
			case MA.SSHORT: return A.readInt16;
			case MA.LONG:
			case MA.IFD: return A.readUint32;
			case MA.SLONG: return A.readInt32;
			case MA.LONG8:
			case MA.IFD8: return A.readUint64;
			case MA.SLONG8: return A.readInt64;
			case MA.RATIONAL: return A.readUint32;
			case MA.SRATIONAL: return A.readInt32;
			case MA.FLOAT: return A.readFloat32;
			case MA.DOUBLE: return A.readFloat64;
			default: throw new RangeError(`Invalid field type: ${t}`);
		}
	}
	function Tg(A = null, t, e, i, a, g, s = !1) {
		const I = SA(i), r = A || Pg(i, a), o = i === MA.RATIONAL || i === MA.SRATIONAL;
		if (o) for (let n = 0; n < a; n += 2) r[n] = t.call(e, g + n * I), r[n + 1] = t.call(e, g + (n * I + 4));
		else for (let n = 0; n < a; ++n) r[n] = t.call(e, g + n * I);
		return i === MA.ASCII ? new TextDecoder("utf-8").decode(r) : 1 !== a || s || o ? r : r[0];
	}
	YA();
	var jg = class {
		constructor(A, t, e, i, a) {
			this.source = A, this.arrayOffset = t, this.littleEndian = e, this.fieldType = i, this.length = a, this.data = Pg(i, a), this.itemSize = SA(i), this.maskBitmap = new Uint8Array(Math.ceil(a / 8)), this.fetchIndexPromises = /* @__PURE__ */ new Map(), this.fullFetchPromise = null;
		}
		async loadAll() {
			return this.fullFetchPromise || (this.fullFetchPromise = this.source.fetch([{
				offset: this.arrayOffset,
				length: this.itemSize * this.length
			}]).then((A) => {
				const t = new Kg(A[0], this.arrayOffset, !0, !1), e = Tg(this.data, Og(t, this.fieldType), t, this.fieldType, this.length, this.arrayOffset, !0);
				return this.maskBitmap.fill(255), this.fetchIndexPromises.clear(), e;
			})), this.fullFetchPromise;
		}
		async get(A) {
			if (A < 0 || A >= this.data.length) throw new RangeError(`Index ${A} out of bounds for length ${this.data.length}`);
			const t = Math.floor(A / 8), e = 1 << A % 8, i = this.arrayOffset + A * this.itemSize;
			if (0 === (this.maskBitmap[t] & e)) {
				if (!this.fetchIndexPromises.has(A)) {
					const a = this.source.fetch([{
						offset: i,
						length: this.itemSize
					}]).then((a) => {
						const g = new Kg(a[0], this.arrayOffset + A * this.itemSize, !0, !1), s = Og(g, this.fieldType).call(g, i);
						return this.data[A] = s, this.maskBitmap[t] |= e, this.fetchIndexPromises.delete(A), s;
					});
					this.fetchIndexPromises.set(A, a);
				}
				return this.fetchIndexPromises.get(A);
			}
			return this.data[A];
		}
	}, zg = class {
		constructor(A, t, e, i) {
			this.actualizedFields = A, this.deferredFields = t, this.deferredFieldsBeingResolved = /* @__PURE__ */ new Map(), this.deferredArrays = e, this.nextIFDByteOffset = i;
		}
		hasTag(A) {
			const t = GA(A);
			return this.actualizedFields.has(t) || this.deferredFields.has(t) || this.deferredArrays.has(t);
		}
		getValue(A) {
			const t = GA(A);
			if (this.deferredFields.has(t) || this.deferredArrays.has(t)) {
				const A = bA[t]?.name || `Tag${t}`;
				throw new Error(`Field '${A}' (${t}) is deferred. Use loadValue() to load it asynchronously.`);
			}
			if (this.actualizedFields.has(t)) return this.actualizedFields.get(t);
		}
		async loadValue(A) {
			const t = GA(A);
			if (this.actualizedFields.has(t)) return this.actualizedFields.get(t);
			if (this.deferredFieldsBeingResolved.has(t)) return this.deferredFieldsBeingResolved.get(t);
			const e = this.deferredFields.get(t);
			if (e) {
				this.deferredFields.delete(t);
				const A = (async () => {
					try {
						const A = await e();
						return this.actualizedFields.set(t, A), A;
					} finally {
						this.deferredFieldsBeingResolved.delete(t);
					}
				})();
				return this.deferredFieldsBeingResolved.set(t, A), A;
			}
			const i = this.deferredArrays.get(t);
			return i ? i.loadAll() : void 0;
		}
		async loadValueIndexed(A, t) {
			const e = GA(A);
			if (this.actualizedFields.has(e)) return this.actualizedFields.get(e)[t];
			if (this.deferredArrays.has(e)) return this.deferredArrays.get(e).get(t);
			if (this.hasTag(e)) {
				const A = await this.loadValue(e);
				if (A && "number" != typeof A) return A[t];
			}
		}
		parseGeoKeyDirectory() {
			const A = this.getValue("GeoKeyDirectory");
			if (!A) return null;
			const t = {};
			for (let e = 4; e <= 4 * A[3]; e += 4) {
				const i = vA[A[e]], a = A[e + 1] || null, g = A[e + 2], s = A[e + 3];
				let I = null;
				if (a) {
					if (I = this.getValue(a), null == I) throw new Error(`Could not get value of geoKey '${i}'.`);
					"string" == typeof I ? I = I.substring(s, s + g - 1) : I.subarray && (I = I.subarray(s, s + g), 1 === g && (I = I[0]));
				} else I = s;
				t[i] = I;
			}
			return t;
		}
		toObject() {
			const A = {};
			for (const [t, e] of this.actualizedFields.entries()) {
				const i = "number" == typeof t ? bA[t] : void 0;
				A[i ? i.name : `Tag${t}`] = e;
			}
			return A;
		}
	}, Zg = class {
		constructor(A, t, e, i = !1) {
			this.source = A, this.littleEndian = t, this.bigTiff = e, this.eager = i;
		}
		async getSlice(A, t) {
			const e = this.bigTiff ? 4048 : 1024;
			return new Kg((await this.source.fetch([{
				offset: A,
				length: void 0 !== t ? t : e
			}]))[0], A, this.littleEndian, this.bigTiff);
		}
		async parseFileDirectoryAt(A) {
			const t = this.bigTiff ? 20 : 12, e = this.bigTiff ? 8 : 2;
			let i = await this.getSlice(A);
			const a = this.bigTiff ? i.readUint64(A) : i.readUint16(A), g = a * (t + (this.bigTiff ? 16 : 6));
			i.covers(A, g) || (i = await this.getSlice(A, g));
			const s = /* @__PURE__ */ new Map(), I = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
			let o = A + (this.bigTiff ? 8 : 2);
			for (let B = 0; B < a; o += t, ++B) {
				const A = i.readUint16(o), t = i.readUint16(o + 2), e = this.bigTiff ? i.readUint64(o + 4) : i.readUint32(o + 4);
				let a = null, g = null, n = null;
				const B = SA(t), C = o + (this.bigTiff ? 12 : 8), E = bA[A]?.isArray, h = bA[A]?.eager || this.eager;
				if (B * e <= (this.bigTiff ? 8 : 4)) a = Tg(Pg(t, e), Og(i, t), i, t, e, C, E);
				else {
					const A = i.readOffset(C), s = SA(t) * e;
					if (i.covers(A, s)) a = Tg(Pg(t, e), Og(i, t), i, t, e, A, E);
					else if (h) {
						const i = await this.getSlice(A, s);
						a = Tg(Pg(t, e), Og(i, t), i, t, e, A, E);
					} else E ? n = new jg(this.source, A, this.littleEndian, t, e) : g = async () => {
						const i = await this.getSlice(A, s);
						return Tg(Pg(t, e), Og(i, t), i, t, e, A, E);
					};
				}
				null !== a ? s.set(A, a) : null !== g ? I.set(A, g) : null !== n && r.set(A, n);
			}
			return new zg(s, I, r, i.readOffset(A + e + t * a));
		}
	};
	function Wg(A, t, e, i) {
		let a = null, g = null;
		const s = SA(t);
		switch (t) {
			case MA.BYTE:
			case MA.ASCII:
			case MA.UNDEFINED:
				a = new Uint8Array(e), g = A.readUint8;
				break;
			case MA.SBYTE:
				a = new Int8Array(e), g = A.readInt8;
				break;
			case MA.SHORT:
				a = new Uint16Array(e), g = A.readUint16;
				break;
			case MA.SSHORT:
				a = new Int16Array(e), g = A.readInt16;
				break;
			case MA.LONG:
			case MA.IFD:
				a = new Uint32Array(e), g = A.readUint32;
				break;
			case MA.SLONG:
				a = new Int32Array(e), g = A.readInt32;
				break;
			case MA.LONG8:
			case MA.IFD8:
				a = new Array(e), g = A.readUint64;
				break;
			case MA.SLONG8:
				a = new Array(e), g = A.readInt64;
				break;
			case MA.RATIONAL:
				a = new Uint32Array(2 * e), g = A.readUint32;
				break;
			case MA.SRATIONAL:
				a = new Int32Array(2 * e), g = A.readInt32;
				break;
			case MA.FLOAT:
				a = new Float32Array(e), g = A.readFloat32;
				break;
			case MA.DOUBLE: a = new Float64Array(e), g = A.readFloat64;
		}
		if (null === a || null === g) throw new RangeError(`Invalid field type: ${t}`);
		if (t !== MA.RATIONAL && t !== MA.SRATIONAL) for (let I = 0; I < e; ++I) a[I] = g.call(A, i + I * s);
		else for (let I = 0; I < e; I += 2) a[I] = g.call(A, i + I * s), a[I + 1] = g.call(A, i + (I * s + 4));
		return t === MA.ASCII ? new TextDecoder("utf-8").decode(a) : a;
	}
	YA();
	var Vg = class extends Error {
		constructor(A) {
			super(`No image at index ${A}`), this.index = A;
		}
	}, Xg = class {
		async getImage(A = 0) {
			throw new Error("Not implemented");
		}
		async getImageCount() {
			throw new Error("Not implemented");
		}
		async readRasters(A = {}) {
			const { window: t, width: e, height: i } = A;
			let { resX: a, resY: g, bbox: s } = A;
			const I = await this.getImage();
			let r = I;
			const o = await this.getImageCount(), n = I.getBoundingBox();
			if (t && s) throw new Error("Both \"bbox\" and \"window\" passed.");
			if (e || i) {
				if (t) {
					const [A, e] = I.getOrigin(), [i, a] = I.getResolution();
					s = [
						A + t[0] * i,
						e + t[1] * a,
						A + t[2] * i,
						e + t[3] * a
					];
				}
				const A = s || n;
				if (e) {
					if (a) throw new Error("Both width and resX passed");
					a = (A[2] - A[0]) / e;
				}
				if (i) {
					if (g) throw new Error("Both width and resY passed");
					g = (A[3] - A[1]) / i;
				}
			}
			if (a || g) {
				const A = [];
				for (let t = 0; t < o; ++t) {
					const e = await this.getImage(t), i = e.fileDirectory.getValue("SubfileType"), a = e.fileDirectory.getValue("NewSubfileType");
					(0 === t || 2 === i || 1 & (a || 0)) && A.push(e);
				}
				A.sort((A, t) => A.getWidth() - t.getWidth());
				for (let t = 0; t < A.length; ++t) {
					const e = A[t], i = (n[2] - n[0]) / e.getWidth(), s = (n[3] - n[1]) / e.getHeight();
					if (r = e, a && a > i || g && g > s) break;
				}
			}
			let B = t;
			if (s) {
				const [A, t] = I.getOrigin(), [e, i] = r.getResolution(I);
				B = [
					Math.round((s[0] - A) / e),
					Math.round((s[1] - t) / i),
					Math.round((s[2] - A) / e),
					Math.round((s[3] - t) / i)
				], B = [
					Math.min(B[0], B[2]),
					Math.min(B[1], B[3]),
					Math.max(B[0], B[2]),
					Math.max(B[1], B[3])
				];
			}
			return r.readRasters({
				...A,
				window: B
			});
		}
	}, $g = class A extends Xg {
		constructor(A, t, e, i, a = {}) {
			super(), this.source = A, this.parser = new Zg(A, t, e, !1), this.littleEndian = t, this.bigTiff = e, this.firstIFDOffset = i, this.cache = a.cache || !1, this.ifdRequests = [], this.ghostValues = null;
		}
		async getSlice(A, t) {
			const e = this.bigTiff ? 4048 : 1024;
			return new Kg((await this.source.fetch([{
				offset: A,
				length: void 0 !== t ? t : e
			}]))[0], A, this.littleEndian, this.bigTiff);
		}
		async requestIFD(A) {
			if (this.ifdRequests[A]) return this.ifdRequests[A];
			if (0 === A) return this.ifdRequests[A] = this.parser.parseFileDirectoryAt(this.firstIFDOffset), this.ifdRequests[A];
			if (!this.ifdRequests[A - 1]) try {
				this.ifdRequests[A - 1] = this.requestIFD(A - 1);
			} catch (t) {
				if (t instanceof Vg) throw new Vg(A);
				throw t;
			}
			return this.ifdRequests[A] = (async () => {
				const t = this.ifdRequests[A - 1];
				if (!t) throw new Error("Previous IFD request missing");
				const e = await t;
				if (0 === e.nextIFDByteOffset) throw new Vg(A);
				return this.parser.parseFileDirectoryAt(e.nextIFDByteOffset);
			})(), this.ifdRequests[A];
		}
		async getImage(A = 0) {
			return new xg(await this.requestIFD(A), this.littleEndian, this.cache, this.source);
		}
		async getImageCount() {
			let A = 0, t = !0;
			for (; t;) try {
				await this.requestIFD(A), ++A;
			} catch (e) {
				if (!(e instanceof Vg)) throw e;
				t = !1;
			}
			return A;
		}
		async getGhostValues() {
			const A = this.bigTiff ? 16 : 8;
			if (null !== this.ghostValues) return this.ghostValues;
			let t = await this.getSlice(A, 130);
			if ("GDAL_STRUCTURAL_METADATA_SIZE=" === Wg(t, MA.ASCII, 30, A)) {
				const e = Wg(t, MA.ASCII, 130, A).split("\n")[0], i = Number(e.split("=")[1].split(" ")[0]) + e.length;
				i > 130 && (t = await this.getSlice(A, i));
				const a = Wg(t, MA.ASCII, i, A), g = {};
				a.split("\n").filter((A) => A.length > 0).map((A) => A.split("=")).forEach(([A, t]) => {
					g[A] = t;
				}), this.ghostValues = g;
			}
			return this.ghostValues;
		}
		static async fromSource(t, e, i) {
			const a = (await t.fetch([{
				offset: 0,
				length: 1024
			}], i))[0], g = new Yg(a), s = g.getUint16(0, !1);
			let I;
			if (18761 === s) I = !0;
			else {
				if (19789 !== s) throw new TypeError("Invalid byte order value.");
				I = !1;
			}
			const r = g.getUint16(2, I);
			let o;
			if (42 === r) o = !1;
			else {
				if (43 !== r) throw new TypeError("Invalid magic number.");
				if (o = !0, 8 !== g.getUint16(4, I)) throw new Error("Unsupported offset byte-size.");
			}
			const n = o ? g.getUint64(8, I) : g.getUint32(4, I);
			return new A(t, I, o, n, e);
		}
		close() {
			return "function" == typeof this.source.close && this.source.close();
		}
	};
	const As = Object.freeze({
		SIRGAS2000: "sirgas2000",
		WGS84: "wgs84"
	}), ts = Object.freeze({
		GEOGRAFICA: "geografica",
		UTM: "utm"
	}), es = Object.freeze({
		[As.SIRGAS2000]: "+ellps=GRS80 +towgs84=0,0,0,0,0,0,0",
		[As.WGS84]: "+datum=WGS84"
	});
	function is(A) {
		if (!Number.isInteger(A)) return null;
		if (4326 === A) return "+proj=longlat +datum=WGS84 +no_defs";
		if (4674 === A) return `+proj=longlat ${es[As.SIRGAS2000]} +no_defs`;
		if (3857 === A) return "+proj=merc +a=6378137 +b=6378137 +lat_ts=0 +lon_0=0 +x_0=0 +y_0=0 +k=1 +units=m +nadgrids=@null +no_defs";
		const t = as(A);
		return t ? `+proj=utm +zone=${t.zona}${"S" === t.hemisferio ? " +south" : ""} ${es[t.datum]} +units=m +no_defs` : null;
	}
	function as(A) {
		return A >= 32601 && A <= 32660 ? {
			datum: As.WGS84,
			zona: A - 32600,
			hemisferio: "N"
		} : A >= 32701 && A <= 32760 ? {
			datum: As.WGS84,
			zona: A - 32700,
			hemisferio: "S"
		} : A >= 31965 && A <= 31976 ? {
			datum: As.SIRGAS2000,
			zona: A - 31954,
			hemisferio: "N"
		} : A >= 31977 && A <= 31985 ? {
			datum: As.SIRGAS2000,
			zona: A - 31960,
			hemisferio: "S"
		} : null;
	}
	function gs({ datum: A, tipo: t, zona: e, hemisferio: i }) {
		if (t === ts.GEOGRAFICA) return A === As.WGS84 ? 4326 : A === As.SIRGAS2000 ? 4674 : null;
		if (t !== ts.UTM || !Number.isInteger(e) || e < 1 || e > 60) return null;
		if ("N" !== i && "S" !== i) return null;
		if (A === As.WGS84) return ("N" === i ? 32600 : 32700) + e;
		if (A === As.SIRGAS2000) {
			if ("N" === i && e >= 11 && e <= 22) return 31954 + e;
			if ("S" === i && e >= 17 && e <= 25) return 31960 + e;
		}
		return null;
	}
	function ss(A) {
		if (4326 === A) return "WGS 84 (geográfico)";
		if (4674 === A) return "SIRGAS 2000 (geográfico)";
		if (3857 === A) return "Web Mercator";
		const t = as(A);
		return t ? `${t.datum === As.WGS84 ? "WGS 84" : "SIRGAS 2000"} / UTM ${t.zona}${t.hemisferio}` : `EPSG:${A}`;
	}
	const Is = Object.freeze({
		7019: {
			proj4: "+ellps=GRS80",
			nome: "GRS 1980",
			a: 6378137,
			rf: 298.257222101
		},
		7030: {
			proj4: "+ellps=WGS84",
			nome: "WGS 84",
			a: 6378137,
			rf: 298.257223563
		}
	}), rs = Object.freeze({
		6674: 7019,
		6326: 7030
	}), os = Object.freeze({
		4674: 7019,
		4326: 7030
	}), ns = Object.freeze({
		[As.SIRGAS2000]: 7019,
		[As.WGS84]: 7030
	}), Bs = Object.freeze([9102, 9122]), Cs = Math.PI / 180, Es = Object.freeze({
		k: .9996,
		x0: 5e5,
		y0Sul: 1e7
	}), hs = (A) => Number.isInteger(A) && 32767 !== A;
	function Qs(A) {
		const t = String(A || "");
		return /SIRGAS[\s_]*2000/i.test(t) ? As.SIRGAS2000 : /WGS[\s_]*(?:19)?84|World Geodetic System 1984/i.test(t) ? As.WGS84 : null;
	}
	const ls = (A, t) => A * (1 - 1 / t);
	function cs(A, t, e = null) {
		if (!Number.isFinite(A) || !Number.isFinite(t) || t <= 1) return null;
		const i = Object.values(Is).filter((e) => Math.abs(e.a - A) < .01 && Math.abs(ls(e.a, e.rf) - ls(A, t)) < .001);
		return i.find((A) => Math.abs(A.rf - t) < 1e-9) || (e && i.includes(e) ? e : i.sort((A, e) => Math.abs(A.rf - t) - Math.abs(e.rf - t))[0] || null);
	}
	function us(A, t, e) {
		const i = function({ lat0: A, lon0: t, k: e, x0: i, y0: a }) {
			const g = Math.round((t + 183) / 6);
			return 0 !== A || g < 1 || g > 60 || Math.abs(6 * g - 183 - t) > 1e-9 || Math.abs(e - Es.k) > 1e-12 || i !== Es.x0 ? null : 0 === a ? {
				zona: g,
				hemisferio: "N"
			} : a === Es.y0Sul ? {
				zona: g,
				hemisferio: "S"
			} : null;
		}(A);
		if (i && e) {
			const A = gs({
				datum: e,
				tipo: ts.UTM,
				zona: i.zona,
				hemisferio: i.hemisferio
			});
			if (A) return { epsg: A };
		}
		return {
			definicao: `+proj=tmerc +lat_0=${A.lat0} +lon_0=${A.lon0} +k=${A.k} +x_0=${A.x0} +y_0=${A.y0} ${t.proj4} +towgs84=0,0,0,0,0,0,0 +units=m +no_defs`,
			nome: i ? `UTM ${i.zona}${i.hemisferio} (${t.nome})` : `Transversa de Mercator, meridiano central ${String(A.lon0).replace(".", ",")}° (${t.nome})`
		};
	}
	function fs(A, t) {
		return t ? { epsg: gs({
			datum: t,
			tipo: ts.GEOGRAFICA
		}) } : {
			definicao: `+proj=longlat ${A.proj4} +towgs84=0,0,0,0,0,0,0 +no_defs`,
			nome: `Geográfico (${A.nome})`
		};
	}
	const ds = Object.freeze({
		elipsoide: "o elipsoide (a ferramenta lê o de SIRGAS 2000 e o de WGS 84)",
		projecao: "a projeção (o método de projeção não está no arquivo)",
		metro: "a unidade em metros",
		grau: "a unidade angular em graus",
		meridiano: "o meridiano central",
		escala: "o fator de escala",
		falsos: "o falso leste e o falso norte"
	});
	function ws({ lat0: A, lon0: t, k: e, x0: i, y0: a }) {
		const g = [];
		return Number.isFinite(t) || g.push(ds.meridiano), Number.isFinite(e) || g.push(ds.escala), Number.isFinite(i) && Number.isFinite(a) || g.push(ds.falsos), g.length ? { falta: g } : { tm: {
			lat0: Number.isFinite(A) ? A : 0,
			lon0: t,
			k: e,
			x0: i,
			y0: a
		} };
	}
	const ys = (A, ...t) => t.map((t) => A[t]).find(Number.isFinite);
	function Ds(A) {
		if (!A) return null;
		const t = A, e = t.GTModelTypeGeoKey, i = 2 === e || void 0 === e && void 0 === t.ProjectedCSTypeGeoKey && void 0 === t.ProjectionGeoKey && void 0 === t.ProjCoordTransGeoKey;
		if (!i && hs(t.ProjectedCSTypeGeoKey)) return { epsg: t.ProjectedCSTypeGeoKey };
		const a = void 0 !== t.GeogAngularUnitsGeoKey && !Bs.includes(t.GeogAngularUnitsGeoKey);
		if (i && hs(t.GeographicTypeGeoKey)) return a ? { falta: [ds.grau] } : { epsg: t.GeographicTypeGeoKey };
		if (![
			t.ProjectedCSTypeGeoKey,
			t.GeographicTypeGeoKey,
			t.ProjectionGeoKey,
			t.ProjCoordTransGeoKey,
			t.GeogGeodeticDatumGeoKey,
			t.GeogEllipsoidGeoKey,
			t.GeogSemiMajorAxisGeoKey
		].some((A) => void 0 !== A)) return null;
		const g = [];
		hs(t.GeogGeodeticDatumGeoKey) && !rs[t.GeogGeodeticDatumGeoKey] ? g.push(`o datum (o arquivo usa o datum EPSG:${t.GeogGeodeticDatumGeoKey}; a ferramenta lê SIRGAS 2000 e WGS 84)`) : hs(t.GeographicTypeGeoKey) && !os[t.GeographicTypeGeoKey] && g.push(`o datum (o arquivo usa o sistema geográfico EPSG:${t.GeographicTypeGeoKey}; a ferramenta lê SIRGAS 2000 e WGS 84)`);
		let s = g.length ? null : function(A) {
			return 6674 === A.GeogGeodeticDatumGeoKey || 4674 === A.GeographicTypeGeoKey ? As.SIRGAS2000 : 6326 === A.GeogGeodeticDatumGeoKey || 4326 === A.GeographicTypeGeoKey ? As.WGS84 : Qs(A.GeogCitationGeoKey);
		}(t);
		const I = g.length ? null : function(A, t) {
			const e = A.GeogSemiMajorAxisGeoKey, i = A.GeogSemiMinorAxisGeoKey, a = Number.isFinite(A.GeogInvFlatteningGeoKey) ? A.GeogInvFlatteningGeoKey : Number.isFinite(e) && Number.isFinite(i) && e > i ? e / (e - i) : NaN;
			let g;
			if (hs(A.GeogEllipsoidGeoKey)) g = Is[A.GeogEllipsoidGeoKey] || null;
			else {
				const e = rs[A.GeogGeodeticDatumGeoKey] ?? os[A.GeographicTypeGeoKey];
				g = Is[e] || (t ? Is[ns[t]] : null);
			}
			return Number.isFinite(e) && Number.isFinite(a) ? cs(e, a, g) : Number.isFinite(e) && g && Math.abs(g.a - e) >= .01 ? null : g || null;
		}(t, s);
		g.length || I || g.push(ds.elipsoide), s && I && Is[ns[s]] !== I && (s = null);
		const r = function(A) {
			const t = A.GeogPrimeMeridianLongGeoKey;
			return hs(A.GeogPrimeMeridianGeoKey) && 8901 !== A.GeogPrimeMeridianGeoKey || Number.isFinite(t) && 0 !== t ? `o meridiano de origem em Greenwich (o arquivo usa outro meridiano${Number.isFinite(t) && 0 !== t ? `, a ${String(t).replace(".", ",")}° de Greenwich` : ""})` : null;
		}(t);
		if (r && g.push(r), a && g.push(ds.grau), i) return g.length ? { falta: g } : fs(I, s);
		void 0 !== t.ProjLinearUnitsGeoKey && 9001 !== t.ProjLinearUnitsGeoKey && g.push(ds.metro);
		let o = null;
		const n = t.ProjectionGeoKey;
		if (hs(n)) o = function(A) {
			const t = A >= 16101 && A <= 16160;
			return A >= 16001 && A <= 16060 || t ? {
				lat0: 0,
				lon0: A % 100 * 6 - 183,
				k: Es.k,
				x0: Es.x0,
				y0: t ? Es.y0Sul : 0
			} : null;
		}(n), o || g.push(`uma projeção que a ferramenta lê (o arquivo usa a projeção EPSG:${n}; a ferramenta lê UTM e Transversa de Mercator)`);
		else if (1 === t.ProjCoordTransGeoKey) {
			const A = ws({
				lat0: ys(t, "ProjNatOriginLatGeoKey", "ProjCenterLatGeoKey", "ProjFalseOriginLatGeoKey"),
				lon0: ys(t, "ProjNatOriginLongGeoKey", "ProjCenterLongGeoKey", "ProjFalseOriginLongGeoKey"),
				k: ys(t, "ProjScaleAtNatOriginGeoKey", "ProjScaleAtCenterGeoKey"),
				x0: ys(t, "ProjFalseEastingGeoKey", "ProjFalseOriginEastingGeoKey"),
				y0: ys(t, "ProjFalseNorthingGeoKey", "ProjFalseOriginNorthingGeoKey")
			});
			A.falta && g.push(...A.falta), o = A.tm || null;
		} else Number.isInteger(t.ProjCoordTransGeoKey) ? g.push(`uma projeção que a ferramenta lê (o arquivo usa o método ${t.ProjCoordTransGeoKey}; a ferramenta lê a Transversa de Mercator)`) : g.push(ds.projecao, ds.meridiano, ds.escala, ds.falsos);
		return g.length ? { falta: g } : us(o, I, s);
	}
	const ms = (A, ...t) => (A?.args || []).filter((A) => "object" == typeof A && t.includes(A.nome)), Ss = (A, ...t) => ms(A, ...t)[0] || null, ps = (A) => String(A).toLowerCase().replace(/[\s_]+/g, "_"), Gs = Object.freeze({
		lat0: ["latitude_of_origin", "latitude_of_natural_origin"],
		lon0: ["central_meridian", "longitude_of_natural_origin"],
		k: ["scale_factor", "scale_factor_at_natural_origin"],
		x0: ["false_easting"],
		y0: ["false_northing"]
	}), Ms = Object.freeze([
		"UNIT",
		"LENGTHUNIT",
		"ANGLEUNIT",
		"SCALEUNIT",
		"PARAMETRICUNIT",
		"TIMEUNIT"
	]), Ns = (A) => A && Number.isFinite(A.args[1]) && A.args[1] > 0 ? A.args[1] : NaN, _s = (A, t) => Math.abs(A - t) < 1e-9 * t;
	function ks(A, t) {
		const e = Ss(A, ...t);
		if (e) return { u: e };
		const i = ms(A, "AXIS").map((A) => Ss(A, ...t)).filter(Boolean);
		return i.length ? 1 === new Set(i.map(Ns)).size ? { u: i[0] } : { diferentes: !0 } : { u: null };
	}
	function bs(A) {
		return !A || ("TOWGS84" === A.nome ? A.args.every((A) => 0 === A) : ms(A, "PARAMETER").every((A) => {
			const t = A.args[1];
			if (!/scale/i.test(String(A.args[0]))) return 0 === t;
			const e = /million|ppm/i.test(String(Ss(A, "SCALEUNIT", "UNIT")?.args[0] || ""));
			return 0 === t || !e && 1 === t;
		}));
	}
	const Fs = (A, t) => !A || _s(Ns(A), t), Rs = (A) => String(A.args[0]);
	function Ls(A, t, e) {
		const i = A.args[1];
		if (!Number.isFinite(i)) return { valor: void 0 };
		const a = Ss(A, ...Ms), g = a ? Ns(a) : e;
		if (a && !Number.isFinite(g)) return { falta: `a unidade do parâmetro ${Rs(A)}` };
		const s = {
			angulo: Cs,
			comprimento: 1,
			escala: 1
		}[t];
		if (!Number.isFinite(g) || _s(g, s)) return { valor: i };
		const I = i * g / s, r = "comprimento" === t ? 1e6 : 1e9;
		return { valor: Math.round(I * r) / r };
	}
	const Us = Object.freeze({
		lat0: "angulo",
		lon0: "angulo",
		k: "escala",
		x0: "comprimento",
		y0: "comprimento"
	});
	function vs(A) {
		if (!A) return { estado: "perguntar" };
		if (A.falta) return {
			estado: "incompleto",
			falta: A.falta
		};
		if (A.definicao) return {
			estado: "conhecido",
			sistema: {
				definicao: A.definicao,
				nome: A.nome
			}
		};
		const t = is(A.epsg);
		return t ? {
			estado: "conhecido",
			sistema: {
				epsg: A.epsg,
				definicao: t,
				nome: ss(A.epsg)
			}
		} : {
			estado: "recusar",
			epsg: A.epsg
		};
	}
	const xs = [".tif", ".tiff"], Ys = [
		".wld",
		".tfw",
		".tifw",
		".pgw",
		".pngw",
		".jgw",
		".jpgw",
		".jpegw"
	];
	function Ks(A) {
		const t = String(A || "").split(/\s+/).filter(Boolean).map(Number);
		if (t.length < 6 || !t.slice(0, 6).every(Number.isFinite)) return null;
		const [e, i, a, g, s, I] = t;
		return 0 === e && 0 === a ? null : [
			s - .5 * e - .5 * a,
			e,
			a,
			I - .5 * i - .5 * g,
			i,
			g
		];
	}
	Object.freeze([...xs, ...Ys]), [
		...xs,
		".png",
		".jpg",
		".jpeg",
		...Ys,
		".xml",
		".prj",
		".pdf"
	].join(",");
	var qs = class extends Error {
		constructor(A, t) {
			super(t), this.codigo = A;
		}
	};
	function Hs({ mt: A, tp: t, ps: e, pixelIsPoint: i = !1 }) {
		let a = null;
		if (A && A.length >= 16) a = [
			A[3],
			A[0],
			A[1],
			A[7],
			A[4],
			A[5]
		];
		else {
			if (!t || t.length < 6 || !e || e.length < 2) return null;
			a = [
				t[3] - t[0] * e[0],
				e[0],
				0,
				t[4] + t[1] * e[1],
				0,
				-e[1]
			];
		}
		return i && (a = [
			a[0] - .5 * a[1] - .5 * a[2],
			a[1],
			a[2],
			a[3] - .5 * a[4] - .5 * a[5],
			a[4],
			a[5]
		]), a;
	}
	function Js(A) {
		return A && 0 !== A.length ? A.length >= 4 && (73 === A[0] && 73 === A[1] && (42 === A[2] || 43 === A[2]) && 0 === A[3] || 77 === A[0] && 77 === A[1] && 0 === A[2] && (42 === A[3] || 43 === A[3])) ? "tiff" : A.length >= 8 && 137 === A[0] && 80 === A[1] && 78 === A[2] && 71 === A[3] ? "png" : A.length >= 3 && 255 === A[0] && 216 === A[1] && 255 === A[2] ? "jpeg" : A.length >= 12 && 106 === A[4] && 80 === A[5] && 32 === A[6] && 32 === A[7] || A.length >= 4 && 255 === A[0] && 79 === A[1] && 255 === A[2] && 81 === A[3] ? "jp2" : "desconhecido" : "vazio";
	}
	function Ps(A) {
		if (!(A && A.largura * A.altura > 1e8)) return null;
		const t = Math.round(A.largura * A.altura / 1e6).toLocaleString("pt-BR");
		return new qs("pixels", `A imagem tem ${A.largura.toLocaleString("pt-BR")} x ${A.altura.toLocaleString("pt-BR")} pixels (${t} milhões), e o teto para PNG e JPG é 100 milhões. Converta-a para GeoTIFF, que é lido em partes, e tente de novo.`);
	}
	const Os = Object.freeze({
		34925: "LZMA",
		34712: "JPEG 2000",
		34933: "PNG",
		34934: "JPEG XR"
	}), Ts = "tiles", js = "imagens", zs = Object.freeze({
		CONVERTENDO: "convertendo",
		PRONTA: "pronta"
	});
	let Zs = null;
	function Ws() {
		return Zs || (Zs = new Promise((A, t) => {
			const e = indexedDB.open("ebgeo-imagens-georreferenciadas", 1);
			e.onupgradeneeded = () => {
				const A = e.result;
				A.objectStoreNames.contains(Ts) || A.createObjectStore(Ts), A.objectStoreNames.contains(js) || A.createObjectStore(js, { keyPath: "id" });
			}, e.onsuccess = () => {
				const t = e.result;
				t.onversionchange = () => {
					t.close(), Zs = null;
				}, A(t);
			}, e.onerror = () => {
				Zs = null, t(e.error);
			}, e.onblocked = () => {
				Zs = null, t(/* @__PURE__ */ new Error("banco das imagens bloqueado por outra aba"));
			};
		}), Zs);
	}
	const Vs = (A) => new Promise((t, e) => {
		A.oncomplete = () => t(), A.onerror = () => e(A.error), A.onabort = () => e(A.error || /* @__PURE__ */ new Error("transação abortada"));
	}), Xs = (A) => new Promise((t, e) => {
		A.onsuccess = () => t(A.result), A.onerror = () => e(A.error);
	});
	const $s = (A) => `imagem-${A}.mbtiles`;
	async function AI(A, t) {
		try {
			const e = await (await (await navigator.storage.getDirectory()).getFileHandle($s(A), { create: !0 })).createSyncAccessHandle();
			try {
				e.truncate(0);
				const A = 8388608;
				for (let i = 0; i < t.length; i += A) e.write(t.subarray(i, Math.min(t.length, i + A)), { at: i });
				e.flush();
			} finally {
				e.close();
			}
			return {
				tipo: "opfs",
				nome: $s(A)
			};
		} catch {
			return {
				tipo: "blob",
				blob: new Blob([t], { type: "application/vnd.sqlite3" })
			};
		}
	}
	const tI = 256, eI = 6378137, iI = Math.PI * eI, aI = (A) => eI * A * Math.PI / 180, gI = (A) => eI * Math.log(Math.tan(Math.PI / 4 + Math.max(-85.0511287798, Math.min(85.0511287798, A)) * Math.PI / 360));
	const sI = Object.freeze({
		RGB: 2,
		PALETTE: 3,
		YCBCR: 6
	});
	async function II(A, t) {
		if (A.hasTag(t)) try {
			return A.getValue(t);
		} catch {
			return A.loadValue(t);
		}
	}
	async function rI(A) {
		try {
			return await async function(A) {
				const t = await async function(A, t) {
					return $g.fromSource(new Jg(A), void 0, t);
				}(A), e = await t.getImageCount(), i = [], a = [];
				for (let c = 0; c < e; c += 1) {
					const A = await t.getImage(c);
					(4 & (await II(A.fileDirectory, "NewSubfileType") || 0) ? a : i).push(A);
				}
				i.sort((A, t) => t.getWidth() - A.getWidth());
				const g = i[0], s = g.fileDirectory, I = function(A) {
					const t = Os[A];
					return t ? new qs("compressao", `O TIFF usa a compressão ${t}, que o navegador não lê. Salve-o com DEFLATE, LZW ou JPEG (no QGIS, em Exportar, ou com o gdal_translate) e tente de novo.`) : null;
				}(await II(s, "Compression"));
				if (I) throw I;
				if (function(A, t, e) {
					if (!A || !t) return !1;
					for (let i = 0; i < A.length; i += 1) if (Number(A[i]) + Number(t[i] || 0) > e) return !0;
					return !1;
				}(await II(s, "TileOffsets") ?? await II(s, "StripOffsets"), await II(s, "TileByteCounts") ?? await II(s, "StripByteCounts"), A.size)) throw new qs("truncado", "O TIFF está incompleto: os dados da imagem vão além do fim do arquivo. Copie o arquivo de novo e tente.");
				let r = null;
				try {
					r = g.getGeoKeys?.() || null;
				} catch {
					r = null;
				}
				const o = await II(s, "PhotometricInterpretation"), n = await II(s, "ExtraSamples") || [], B = g.getSamplesPerPixel(), C = g.getBitsPerSample(0), E = function(A) {
					const t = A.getSampleFormat(0);
					return 3 === t ? "float" : 2 === t ? "int" : "uint";
				}(g), h = 8 === C && "uint" === E && [
					sI.RGB,
					sI.YCBCR,
					sI.PALETTE
				].includes(o), Q = o === sI.YCBCR || o === sI.PALETTE ? null : function({ bandas: A, extra: t }) {
					if (!t || !t.length || 1 !== t[0] && 2 !== t[0]) return null;
					const e = A - t.length;
					return e >= 1 ? e : null;
				}({
					bandas: B,
					extra: n
				}), l = h ? 3 : Math.min(Q ?? B, 3);
				return {
					leitor: "geotiff.js",
					colunas: g.getWidth(),
					linhas: g.getHeight(),
					bandas: l >= 3 ? 3 : 1,
					bandasNoArquivo: B,
					bits: C,
					formato: E,
					sistemaDeclarado: Ds(r),
					geotransform: Hs({
						mt: await II(s, "ModelTransformation"),
						tp: await II(s, "ModelTiepoint"),
						ps: await II(s, "ModelPixelScale"),
						pixelIsPoint: 2 === r?.GTRasterTypeGeoKey
					}),
					nodata: g.getGDALNoData(),
					temMascara: a.length > 0 || null != Q,
					niveis: i.map((A) => ({
						largura: A.getWidth(),
						altura: A.getHeight()
					})),
					async lerJanela(A, t) {
						const e = i[A];
						let g, s;
						if (h) g = await e.readRGB({
							window: t,
							interleave: !0
						}), s = 3;
						else {
							const A = l >= 3 ? [
								0,
								1,
								2
							] : [0];
							g = await e.readRasters({
								window: t,
								interleave: !0,
								samples: A
							}), s = A.length;
						}
						let I = null;
						if (null != Q) I = await e.readRasters({
							window: t,
							interleave: !0,
							samples: [Q]
						});
						else {
							const A = a.find((A) => A.getWidth() === e.getWidth());
							A && (I = await A.readRasters({
								window: t,
								interleave: !0
							}));
						}
						return {
							dados: g,
							nb: s,
							mascara: I
						};
					}
				};
			}(A);
		} catch (t) {
			if (t instanceof qs) throw t;
			throw console.warn("[imagem georreferenciada] diretórios do TIFF ilegíveis:", t), new qs("truncado", "O TIFF está incompleto ou corrompido: o começo dele não se lê. Copie o arquivo de novo e tente.");
		}
	}
	async function oI({ imagem: A, worldFile: t = null, auxXml: e = null, prj: i = null, camada: a = null }) {
		if (a) return async function(A) {
			const { limites: t, zMin: e = 0, zMax: i } = A || {};
			if (!Array.isArray(t) || 4 !== t.length || !Number.isInteger(i)) throw new qs("formato", "A camada não diz onde fica nem até que zoom vai.");
			const a = function(A, t) {
				const e = 2 * iI / 2 ** t, i = 2 ** t - 1, a = (A) => Math.max(0, Math.min(i, A)), g = a(Math.floor((aI(A[0]) + iI) / e)), s = a(Math.floor((aI(A[2]) + iI) / e - 1e-9)), I = a(Math.floor((iI - gI(A[3])) / e)), r = a(Math.floor((iI - gI(A[1])) / e - 1e-9)), o = e / tI;
				return {
					x0: g,
					y0: I,
					x1: s,
					y1: r,
					colunas: (s - g + 1) * tI,
					linhas: (r - I + 1) * tI,
					geotransform: [
						g * e - iI,
						o,
						0,
						iI - I * e,
						0,
						-o
					]
				};
			}(t, i), g = [];
			for (let r = 0; r <= 8 && i - r >= Math.max(0, e); r += 1) g.push({
				largura: Math.ceil(a.colunas / 2 ** r),
				altura: Math.ceil(a.linhas / 2 ** r),
				z: i - r,
				k: r
			});
			const s = /* @__PURE__ */ new Map();
			async function I(t, e, i) {
				const a = `${t}/${e}/${i}`;
				if (s.has(a)) {
					const A = s.get(a);
					return s.delete(a), s.set(a, A), A;
				}
				let g = null;
				if (A.local) g = await async function(A, t, e, i) {
					const a = await Ws(), g = await Xs(a.transaction(Ts).objectStore(Ts).get([
						A,
						t,
						e,
						i
					]));
					return g ? g instanceof ArrayBuffer ? g : g.buffer.byteLength === g.byteLength ? g.buffer : g.slice().buffer : null;
				}(A.local, t, e, i);
				else {
					const a = await fetch(((A, t, e, i) => A.replace("{z}", String(t)).replace("{x}", String(e)).replace("{y}", String(i)))(A.modelo, t, e, i), { headers: A.cabecalhos || {} });
					if (404 === a.status || 204 === a.status) g = null;
					else {
						if (401 === a.status || 403 === a.status) throw new qs("sessao", "A sessão terminou enquanto a camada era lida. Entre de novo e repita a correção; a camada publicada não mudou e nada ficou pela metade.");
						if (!a.ok) throw new qs("rede", `A camada não respondeu. Verifique sua conexão e tente de novo. Código: ${a.status}`);
						g = await a.arrayBuffer();
					}
				}
				let I = null;
				if (g && g.byteLength) {
					const A = await createImageBitmap(new Blob([g])), t = new OffscreenCanvas(tI, tI).getContext("2d", { willReadFrequently: !0 });
					t.drawImage(A, 0, 0, tI, tI), A.close?.(), I = t.getImageData(0, 0, tI, tI).data;
				}
				return s.set(a, I), s.size > 192 && s.delete(s.keys().next().value), I;
			}
			return {
				leitor: "tiles",
				colunas: a.colunas,
				linhas: a.linhas,
				bandas: 3,
				bandasNoArquivo: 4,
				bits: 8,
				formato: "uint",
				sistemaDeclarado: { epsg: 3857 },
				geotransform: a.geotransform,
				zoomDaFonte: i,
				nodata: null,
				temMascara: !0,
				niveis: g.map(({ largura: A, altura: t }) => ({
					largura: A,
					altura: t
				})),
				async lerJanela(A, [t, e, i, s]) {
					const r = g[A], o = i - t, n = s - e, B = new Uint8Array(o * n * 3), C = new Uint8Array(o * n), E = a.x0 * tI / 2 ** r.k, h = a.y0 * tI / 2 ** r.k, Q = Math.floor((E + t) / tI), l = Math.floor((E + i - 1) / tI), c = Math.floor((h + e) / tI), u = Math.floor((h + s - 1) / tI);
					for (let a = c; a <= u; a += 1) for (let A = Q; A <= l; A += 1) {
						const g = await I(r.z, A, a);
						if (!g) continue;
						const n = Math.max(E + t, A * tI), Q = Math.min(E + i, (A + 1) * tI), l = Math.max(h + e, a * tI), c = Math.min(h + s, (a + 1) * tI);
						for (let i = l; i < c; i += 1) {
							let s = 4 * ((i - a * tI) * tI + (n - A * tI)), I = (i - h - e) * o + (n - E - t);
							for (let A = n; A < Q; A += 1, s += 4, I += 1) B[3 * I] = g[s], B[3 * I + 1] = g[s + 1], B[3 * I + 2] = g[s + 2], C[I] = g[s + 3];
						}
					}
					return {
						dados: B,
						nb: 3,
						mascara: C
					};
				}
			};
		}(a);
		if (!A || 0 === A.size) throw new qs("vazio", "O arquivo está vazio (0 bytes). Copie o arquivo de novo e tente.");
		const g = new Uint8Array(await A.slice(0, 1048576).arrayBuffer()), s = Js(g);
		let I;
		if ("tiff" === s) I = await rI(A), !I.geotransform && t && (I.geotransform = Ks(await t.text()));
		else {
			if ("png" !== s && "jpeg" !== s) throw new qs("formato", "jp2" === s ? "JPEG 2000 não é um formato que a ferramenta lê. Converta a imagem para GeoTIFF e tente de novo." : `O arquivo ${A.name} não é um GeoTIFF, um PNG nem um JPG (o começo dele não é de nenhum dos três).`);
			if (!t) throw new qs("sem_posicao", "A imagem não tem world file ao lado, e por isso não tem posição no mapa.");
			I = await async function(A, t, e) {
				const i = Ks(await t.text());
				if (!i) throw new qs("world_file", `O arquivo ${t.name} não traz os seis números de um world file.`);
				const a = Ps(function(A) {
					const t = Js(A), e = new DataView(A.buffer, A.byteOffset, A.byteLength);
					if ("png" === t) return A.length < 24 ? null : {
						largura: e.getUint32(16),
						altura: e.getUint32(20)
					};
					if ("jpeg" !== t) return null;
					let i = 2;
					for (; i + 9 < A.length;) {
						if (255 !== A[i]) {
							i += 1;
							continue;
						}
						const t = A[i + 1];
						if (255 !== t) {
							if (t >= 192 && t <= 207 && 196 !== t && 200 !== t && 204 !== t) return {
								altura: e.getUint16(i + 5),
								largura: e.getUint16(i + 7)
							};
							i += 216 === t || 1 === t || t >= 208 && t <= 215 ? 2 : 2 + e.getUint16(i + 2);
						} else i += 1;
					}
					return null;
				}(e));
				if (a) throw a;
				let g;
				try {
					g = await createImageBitmap(A, {
						colorSpaceConversion: "none",
						premultiplyAlpha: "none"
					});
				} catch {
					throw new qs("truncado", "O navegador não conseguiu abrir a imagem: o arquivo está incompleto ou corrompido. Copie o arquivo de novo e tente.");
				}
				const { width: s, height: I } = g, r = Ps({
					largura: s,
					altura: I
				});
				if (r) throw g.close(), r;
				const o = new OffscreenCanvas(s, I), n = o.getContext("2d", { willReadFrequently: !0 });
				n.drawImage(g, 0, 0), g.close();
				const B = n.getImageData(0, 0, s, I).data;
				o.width = 1, o.height = 1;
				let C = !1;
				for (let E = 3; E < B.length; E += 4) if (B[E] < 255) {
					C = !0;
					break;
				}
				return {
					leitor: "navegador",
					colunas: s,
					linhas: I,
					bandas: 3,
					bandasNoArquivo: C ? 4 : 3,
					bits: 8,
					formato: "uint",
					sistemaDeclarado: null,
					geotransform: i,
					nodata: null,
					temMascara: C,
					niveis: [{
						largura: s,
						altura: I
					}],
					async lerJanela(A, [t, e, i, a]) {
						const g = i - t, I = a - e, r = new Uint8Array(g * I * 3), o = C ? new Uint8Array(g * I) : null;
						for (let n = 0; n < I; n += 1) {
							let A = 4 * ((e + n) * s + t), i = n * g * 3;
							for (let t = 0; t < g; t += 1, A += 4, i += 3) r[i] = B[A], r[i + 1] = B[A + 1], r[i + 2] = B[A + 2], o && (o[n * g + t] = B[A + 3]);
						}
						return {
							dados: r,
							nb: 3,
							mascara: o
						};
					}
				};
			}(A, t, g);
		}
		if (!I.geotransform) throw new qs("sem_posicao", "O arquivo não traz a posição da imagem no mapa (nem chaves GeoTIFF, nem world file).");
		const r = I.sistemaDeclarado;
		if (!r || r.falta) {
			const A = e ? function(A) {
				const t = /<SRS[^>]*>([\s\S]*?)<\/SRS>/i.exec(String(A || ""));
				return t ? t[1].replace(/&quot;/g, "\"").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").trim() : null;
			}(await e.text()) : i ? await i.text() : null, t = A ? function(A) {
				if ("string" != typeof A || !A.trim()) return null;
				let t = function(A) {
					let t = 0;
					const e = A, i = () => {
						for (; t < e.length && /\s/.test(e[t]);) t += 1;
					}, a = () => {
						i();
						const A = /^[A-Za-z_][A-Za-z0-9_]*/.exec(e.slice(t));
						if (!A) throw new Error("wkt");
						if (t += A[0].length, i(), "[" !== e[t] && "(" !== e[t]) return {
							nome: A[0].toUpperCase(),
							args: [],
							enumeracao: !0
						};
						const g = "[" === e[t] ? "]" : ")";
						t += 1;
						const s = [];
						for (;;) {
							if (i(), e[t] === g) {
								t += 1;
								break;
							}
							if ("\"" === e[t]) {
								let A = "";
								for (t += 1; t < e.length;) if ("\"" !== e[t] || "\"" !== e[t + 1]) {
									if ("\"" === e[t]) {
										t += 1;
										break;
									}
									A += e[t], t += 1;
								} else A += "\"", t += 2;
								s.push(A);
							} else {
								const A = /^[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/.exec(e.slice(t));
								A ? (s.push(Number(A[0])), t += A[0].length) : s.push(a());
							}
							if (i(), "," === e[t]) t += 1;
							else if (e[t] !== g) throw new Error("wkt");
						}
						return {
							nome: A[0].toUpperCase(),
							args: s
						};
					};
					try {
						const A = a();
						return A.enumeracao ? null : A;
					} catch {
						return null;
					}
				}(A.trim());
				if (!t) return null;
				let e = null;
				if ("BOUNDCRS" === t.nome && (e = Ss(t, "ABRIDGEDTRANSFORMATION", "COORDINATEOPERATION"), t = (Ss(t, "SOURCECRS")?.args || []).find((A) => "object" == typeof A) || null, !t)) return null;
				const i = function(A) {
					const t = Ss(A, "AUTHORITY", "ID");
					if (!t || "EPSG" !== String(t.args[0]).toUpperCase()) return null;
					const e = Number(t.args[1]);
					return Number.isInteger(e) ? e : null;
				}(t);
				if (i) return { epsg: i };
				const a = [
					"PROJCS",
					"PROJCRS",
					"PROJECTEDCRS"
				].includes(t.nome), g = a ? Ss(t, "GEOGCS", "BASEGEOGCRS", "BASEGEODCRS") : t;
				if (!a && ![
					"GEOGCS",
					"GEOGCRS",
					"GEODCRS",
					"GEOGRAPHICCRS"
				].includes(t.nome)) return null;
				const s = [], { elipsoide: I, datum: r } = function(A) {
					const t = Ss(A, "DATUM", "GEODETICDATUM", "TRF"), e = Ss(t, "SPHEROID", "ELLIPSOID"), i = Qs(t?.args[0]) || Qs(A?.args[0]);
					if (!e) return {
						elipsoide: i ? Is[ns[i]] : null,
						datum: i
					};
					const a = Ns(Ss(e, "LENGTHUNIT", "UNIT")), g = cs(Number.isFinite(a) && !_s(a, 1) ? e.args[1] * a : e.args[1], e.args[2], i ? Is[ns[i]] : null);
					return {
						elipsoide: g,
						datum: g && i && Is[ns[i]] === g ? i : null
					};
				}(g);
				I || s.push(ds.elipsoide);
				const o = function(A) {
					const t = Ss(A, "PRIMEM", "PRIMEMERIDIAN"), e = t?.args[1];
					if (!t || 0 === e) return null;
					const i = Number.isFinite(e) ? e * (Ns(Ss(t, "ANGLEUNIT", "UNIT")) || Cs) / Cs : NaN, a = Number.isFinite(i) ? `, a ${String(Number(i.toFixed(8))).replace(".", ",")}° de Greenwich` : "";
					return `o meridiano de origem em Greenwich (o arquivo usa o meridiano ${t.args[0]}${a})`;
				}(g);
				o && s.push(o), bs(Ss(Ss(g, "DATUM", "GEODETICDATUM", "TRF"), "TOWGS84")) && bs(e) || s.push("o datum sem deslocamento (o arquivo traz uma transformação para o WGS 84 que não é nula; a ferramenta lê SIRGAS 2000 e WGS 84 sem deslocamento)");
				const n = ks(g, ["UNIT", "ANGLEUNIT"]);
				if (!a) return !n.diferentes && Fs(n.u, Cs) || s.push(ds.grau), s.length ? { falta: s } : fs(I, r);
				const B = Ss(t, "CONVERSION") || t, C = Ss(B, "PROJECTION", "METHOD"), E = ks(t, ["UNIT", "LENGTHUNIT"]);
				if (!E.diferentes && Fs(E.u, 1) || s.push(ds.metro), !C) return s.push(ds.projecao), { falta: s };
				if (!/transverse[\s_]*mercator/i.test(String(C.args[0])) || /south/i.test(String(C.args[0]))) return s.push(`uma projeção que a ferramenta lê (o arquivo usa ${C.args[0]}; a ferramenta lê UTM e Transversa de Mercator)`), { falta: s };
				const h = {
					angulo: Ns(n.u),
					comprimento: Ns(E.u),
					escala: 1
				}, Q = {};
				for (const c of ms(B, "PARAMETER")) {
					const A = ps(c.args[0]), t = Object.keys(Gs).find((t) => Gs[t].includes(A));
					if (!t || void 0 !== Q[t]) continue;
					const e = Us[t], i = Ls(c, e, h[e]);
					i.falta && s.push(i.falta), Q[t] = i.falta ? 0 : i.valor;
				}
				const l = ws(Q);
				return l.falta && s.push(...l.falta), s.length ? { falta: s } : us(l.tm, I, r);
			}(A) : null;
			!t || t.falta && r || (I.sistemaDeclarado = t);
		}
		return I;
	}
	const nI = 6378137, BI = Math.PI * nI, CI = (A) => 2 * BI / 2 ** A, EI = (A) => nI * A * Math.PI / 180, hI = (A) => nI * Math.log(Math.tan(Math.PI / 4 + Math.max(-85.0511287798, Math.min(85.0511287798, A)) * Math.PI / 360)), QI = (A) => A / nI * 180 / Math.PI, lI = (A) => 180 * (2 * Math.atan(Math.exp(A / nI)) - Math.PI / 2) / Math.PI;
	function cI(A, t) {
		const e = CI(t), i = 1e-9 * e, a = 2 ** t - 1, g = (A) => Math.max(0, Math.min(a, A)), s = g(Math.floor((A[0] + BI) / e)), I = g(Math.floor((A[2] + BI - i) / e)), r = g(Math.floor((BI - A[3]) / e)), o = g(Math.floor((BI - A[1] - i) / e));
		return {
			z: t,
			x0: s,
			x1: I,
			y0: r,
			y1: o,
			n: (I - s + 1) * (o - r + 1)
		};
	}
	function uI({ caixa: A, colunas: t, linhas: e, ladoDoPixel: i = null, zTeto: a = null }) {
		const g = A[2] - A[0], s = A[3] - A[1];
		if (!(g > 0 && s > 0 && t > 0 && e > 0)) throw new Error("planoDeTiles: caixa ou dimensões inválidas");
		const I = i > 0 ? i : Math.min(g / t, s / e), r = Math.max(0, Math.ceil(Math.log2(2 * BI / 256 / I))), o = Math.min(r, 21, Number.isInteger(a) && a >= 0 ? a : 1 / 0), n = Math.floor(Math.log2(2 * BI / Math.max(g, s))), B = Math.ceil(Math.log2(2 * BI / (256 * Math.min(g, s) / 2))), C = Math.max(0, Math.min(Math.max(n, B), o)), E = [];
		let h = 0;
		for (let Q = C; Q <= o; Q += 1) {
			const t = cI(A, Q);
			E.push(t), h += t.n;
		}
		return {
			zNatural: r,
			zMin: C,
			zMax: o,
			resolucao: I,
			niveis: E,
			totalTiles: h,
			bytesEstimados: 16500 * h,
			podado: r > 21
		};
	}
	function fI(A, t, e) {
		const i = CI(e), a = [
			-BI + t.xMin * i,
			BI - (t.yMax + 1) * i,
			-BI + (t.xMax + 1) * i,
			BI - t.yMin * i
		], g = [
			Math.max(A[0], a[0]),
			Math.max(A[1], a[1]),
			Math.min(A[2], a[2]),
			Math.min(A[3], a[3])
		], s = (A, t) => (t > 0 ? Math.ceil(1e7 * A) : Math.floor(1e7 * A)) / 1e7;
		return [
			s(QI(g[0]), 1),
			s(lI(g[1]), 1),
			s(QI(g[2]), -1),
			s(lI(g[3]), -1)
		];
	}
	Object.freeze({
		TETO_DE_TILES: "teto_de_tiles",
		COTA: "cota",
		GUARDA_LOCAL: "guarda_local"
	});
	var dI = 6378137, wI = .0066943799901413165, yI = 484813681109536e-20, DI = Math.PI / 2, mI = .017453292519943295, SI = 57.29577951308232, pI = Math.PI / 4, GI = 2 * Math.PI, MI = 3.14159265359, NI = {
		greenwich: 0,
		lisbon: -9.131906111111,
		paris: 2.337229166667,
		bogota: -74.080916666667,
		madrid: -3.687938888889,
		rome: 12.452333333333,
		bern: 7.439583333333,
		jakarta: 106.807719444444,
		ferro: -17.666666666667,
		brussels: 4.367975,
		stockholm: 18.058277777778,
		athens: 23.7163375,
		oslo: 10.722916666667
	}, _I = {
		mm: { to_meter: .001 },
		cm: { to_meter: .01 },
		ft: { to_meter: .3048 },
		"us-ft": { to_meter: 1200 / 3937 },
		fath: { to_meter: 1.8288 },
		kmi: { to_meter: 1852 },
		"us-ch": { to_meter: 20.1168402336805 },
		"us-mi": { to_meter: 1609.34721869444 },
		km: { to_meter: 1e3 },
		"ind-ft": { to_meter: .30479841 },
		"ind-yd": { to_meter: .91439523 },
		mi: { to_meter: 1609.344 },
		yd: { to_meter: .9144 },
		ch: { to_meter: 20.1168 },
		link: { to_meter: .201168 },
		dm: { to_meter: .1 },
		in: { to_meter: .0254 },
		"ind-ch": { to_meter: 20.11669506 },
		"us-in": { to_meter: .025400050800101 },
		"us-yd": { to_meter: .914401828803658 }
	}, kI = /[\s_\-\/\(\)]/g;
	function bI(A, t) {
		if (A[t]) return A[t];
		for (var e, i = Object.keys(A), a = t.toLowerCase().replace(kI, ""), g = -1; ++g < i.length;) if ((e = i[g]).toLowerCase().replace(kI, "") === a) return A[e];
	}
	function FI(A) {
		var t, e, i, a = {}, g = A.split("+").map(function(A) {
			return A.trim();
		}).filter(function(A) {
			return A;
		}).reduce(function(A, t) {
			var e = t.split("=");
			return e.push(!0), A[e[0].toLowerCase()] = e[1], A;
		}, {}), s = {
			proj: "projName",
			datum: "datumCode",
			rf: function(A) {
				a.rf = parseFloat(A);
			},
			lat_0: function(A) {
				a.lat0 = A * mI;
			},
			lat_1: function(A) {
				a.lat1 = A * mI;
			},
			lat_2: function(A) {
				a.lat2 = A * mI;
			},
			lat_ts: function(A) {
				a.lat_ts = A * mI;
			},
			lon_0: function(A) {
				a.long0 = A * mI;
			},
			lon_1: function(A) {
				a.long1 = A * mI;
			},
			lon_2: function(A) {
				a.long2 = A * mI;
			},
			alpha: function(A) {
				a.alpha = parseFloat(A) * mI;
			},
			gamma: function(A) {
				a.rectified_grid_angle = parseFloat(A) * mI;
			},
			lonc: function(A) {
				a.longc = A * mI;
			},
			x_0: function(A) {
				a.x0 = parseFloat(A);
			},
			y_0: function(A) {
				a.y0 = parseFloat(A);
			},
			k_0: function(A) {
				a.k0 = parseFloat(A);
			},
			k: function(A) {
				a.k0 = parseFloat(A);
			},
			a: function(A) {
				a.a = parseFloat(A);
			},
			b: function(A) {
				a.b = parseFloat(A);
			},
			r: function(A) {
				a.a = a.b = parseFloat(A);
			},
			r_a: function() {
				a.R_A = !0;
			},
			zone: function(A) {
				a.zone = parseInt(A, 10);
			},
			south: function() {
				a.utmSouth = !0;
			},
			towgs84: function(A) {
				a.datum_params = A.split(",").map(function(A) {
					return parseFloat(A);
				});
			},
			to_meter: function(A) {
				a.to_meter = parseFloat(A);
			},
			units: function(A) {
				a.units = A;
				var t = bI(_I, A);
				t && (a.to_meter = t.to_meter);
			},
			from_greenwich: function(A) {
				a.from_greenwich = A * mI;
			},
			pm: function(A) {
				a.from_greenwich = (bI(NI, A) || parseFloat(A)) * mI;
			},
			nadgrids: function(A) {
				"@null" === A ? a.datumCode = "none" : a.nadgrids = A;
			},
			axis: function(A) {
				var t = "ewnsud";
				3 === A.length && -1 !== t.indexOf(A.substr(0, 1)) && -1 !== t.indexOf(A.substr(1, 1)) && -1 !== t.indexOf(A.substr(2, 1)) && (a.axis = A);
			},
			approx: function() {
				a.approx = !0;
			},
			over: function() {
				a.over = !0;
			}
		};
		for (t in g) e = g[t], t in s ? "function" == typeof (i = s[t]) ? i(e) : a[i] = e : a[t] = e;
		return "string" == typeof a.datumCode && "WGS84" !== a.datumCode && (a.datumCode = a.datumCode.toLowerCase()), a.projStr = A, a;
	}
	var RI = class {
		static getId(A) {
			const t = A.find((A) => Array.isArray(A) && "ID" === A[0]);
			return t && t.length >= 3 ? {
				authority: t[1],
				code: parseInt(t[2], 10)
			} : null;
		}
		static convertUnit(A, t = "unit") {
			if (!A || A.length < 3) return {
				type: t,
				name: "unknown",
				conversion_factor: null
			};
			const e = A[1], i = parseFloat(A[2]) || null, a = A.find((A) => Array.isArray(A) && "ID" === A[0]);
			return {
				type: t,
				name: e,
				conversion_factor: i,
				id: a ? {
					authority: a[1],
					code: parseInt(a[2], 10)
				} : null
			};
		}
		static convertAxis(A) {
			const t = A[1] || "Unknown";
			let e;
			const i = t.match(/^\((.)\)$/);
			if (i) {
				const A = i[1].toUpperCase();
				if ("E" === A) e = "east";
				else if ("N" === A) e = "north";
				else {
					if ("U" !== A) throw new Error(`Unknown axis abbreviation: ${A}`);
					e = "up";
				}
			} else e = A[2] ? A[2].toLowerCase() : "unknown";
			const a = A.find((A) => Array.isArray(A) && "ORDER" === A[0]), g = a ? parseInt(a[1], 10) : null, s = A.find((A) => Array.isArray(A) && ("LENGTHUNIT" === A[0] || "ANGLEUNIT" === A[0] || "SCALEUNIT" === A[0]));
			return {
				name: t,
				direction: e,
				unit: this.convertUnit(s),
				order: g
			};
		}
		static extractAxes(A) {
			return A.filter((A) => Array.isArray(A) && "AXIS" === A[0]).map((A) => this.convertAxis(A)).sort((A, t) => (A.order || 0) - (t.order || 0));
		}
		static convert(A, t = {}) {
			switch (A[0]) {
				case "PROJCRS":
					t.type = "ProjectedCRS", t.name = A[1], t.base_crs = A.find((A) => Array.isArray(A) && "BASEGEOGCRS" === A[0]) ? this.convert(A.find((A) => Array.isArray(A) && "BASEGEOGCRS" === A[0])) : null, t.conversion = A.find((A) => Array.isArray(A) && "CONVERSION" === A[0]) ? this.convert(A.find((A) => Array.isArray(A) && "CONVERSION" === A[0])) : null;
					const e = A.find((A) => Array.isArray(A) && "CS" === A[0]);
					e && (t.coordinate_system = {
						type: e[1],
						axis: this.extractAxes(A)
					});
					const i = A.find((A) => Array.isArray(A) && "LENGTHUNIT" === A[0]);
					if (i) {
						const A = this.convertUnit(i);
						t.coordinate_system.unit = A;
					}
					t.id = this.getId(A);
					break;
				case "BASEGEOGCRS":
				case "GEOGCRS":
					t.type = "GeographicCRS", t.name = A[1];
					const a = A.find((A) => Array.isArray(A) && ("DATUM" === A[0] || "ENSEMBLE" === A[0]));
					if (a) {
						const e = this.convert(a);
						"ENSEMBLE" === a[0] ? t.datum_ensemble = e : t.datum = e;
						const i = A.find((A) => Array.isArray(A) && "PRIMEM" === A[0]);
						i && "Greenwich" !== i[1] && (e.prime_meridian = {
							name: i[1],
							longitude: parseFloat(i[2])
						});
					}
					t.coordinate_system = {
						type: "ellipsoidal",
						axis: this.extractAxes(A)
					}, t.id = this.getId(A);
					break;
				case "DATUM":
					t.type = "GeodeticReferenceFrame", t.name = A[1], t.ellipsoid = A.find((A) => Array.isArray(A) && "ELLIPSOID" === A[0]) ? this.convert(A.find((A) => Array.isArray(A) && "ELLIPSOID" === A[0])) : null;
					break;
				case "ENSEMBLE":
					t.type = "DatumEnsemble", t.name = A[1], t.members = A.filter((A) => Array.isArray(A) && "MEMBER" === A[0]).map((A) => ({
						type: "DatumEnsembleMember",
						name: A[1],
						id: this.getId(A)
					}));
					const g = A.find((A) => Array.isArray(A) && "ENSEMBLEACCURACY" === A[0]);
					g && (t.accuracy = parseFloat(g[1]));
					const s = A.find((A) => Array.isArray(A) && "ELLIPSOID" === A[0]);
					s && (t.ellipsoid = this.convert(s)), t.id = this.getId(A);
					break;
				case "ELLIPSOID":
					t.type = "Ellipsoid", t.name = A[1], t.semi_major_axis = parseFloat(A[2]), t.inverse_flattening = parseFloat(A[3]), A.find((A) => Array.isArray(A) && "LENGTHUNIT" === A[0]) && this.convert(A.find((A) => Array.isArray(A) && "LENGTHUNIT" === A[0]), t);
					break;
				case "CONVERSION":
					t.type = "Conversion", t.name = A[1], t.method = A.find((A) => Array.isArray(A) && "METHOD" === A[0]) ? this.convert(A.find((A) => Array.isArray(A) && "METHOD" === A[0])) : null, t.parameters = A.filter((A) => Array.isArray(A) && "PARAMETER" === A[0]).map((A) => this.convert(A));
					break;
				case "METHOD":
					t.type = "Method", t.name = A[1], t.id = this.getId(A);
					break;
				case "PARAMETER":
					t.type = "Parameter", t.name = A[1], t.value = parseFloat(A[2]), t.unit = this.convertUnit(A.find((A) => Array.isArray(A) && ("LENGTHUNIT" === A[0] || "ANGLEUNIT" === A[0] || "SCALEUNIT" === A[0]))), t.id = this.getId(A);
					break;
				case "BOUNDCRS":
					t.type = "BoundCRS";
					const I = A.find((A) => Array.isArray(A) && "SOURCECRS" === A[0]);
					if (I) {
						const A = I.find((A) => Array.isArray(A));
						t.source_crs = A ? this.convert(A) : null;
					}
					const r = A.find((A) => Array.isArray(A) && "TARGETCRS" === A[0]);
					if (r) {
						const A = r.find((A) => Array.isArray(A));
						t.target_crs = A ? this.convert(A) : null;
					}
					const o = A.find((A) => Array.isArray(A) && "ABRIDGEDTRANSFORMATION" === A[0]);
					t.transformation = o ? this.convert(o) : null;
					break;
				case "ABRIDGEDTRANSFORMATION":
					if (t.type = "Transformation", t.name = A[1], t.method = A.find((A) => Array.isArray(A) && "METHOD" === A[0]) ? this.convert(A.find((A) => Array.isArray(A) && "METHOD" === A[0])) : null, t.parameters = A.filter((A) => Array.isArray(A) && ("PARAMETER" === A[0] || "PARAMETERFILE" === A[0])).map((A) => "PARAMETER" === A[0] ? this.convert(A) : "PARAMETERFILE" === A[0] ? {
						name: A[1],
						value: A[2],
						id: {
							authority: "EPSG",
							code: 8656
						}
					} : void 0), 7 === t.parameters.length) {
						const A = t.parameters[6];
						"Scale difference" === A.name && (A.value = Math.round(0xe8d4a51000 * (A.value - 1)) / 1e6);
					}
					t.id = this.getId(A);
					break;
				case "AXIS":
					t.coordinate_system || (t.coordinate_system = {
						type: "unspecified",
						axis: []
					}), t.coordinate_system.axis.push(this.convertAxis(A));
					break;
				case "LENGTHUNIT":
					const n = this.convertUnit(A, "LinearUnit");
					t.coordinate_system && t.coordinate_system.axis && t.coordinate_system.axis.forEach((A) => {
						A.unit || (A.unit = n);
					}), n.conversion_factor && 1 !== n.conversion_factor && t.semi_major_axis && (t.semi_major_axis = {
						value: t.semi_major_axis,
						unit: n
					});
					break;
				default: t.keyword = A[0];
			}
			return t;
		}
	}, LI = class extends RI {
		static convert(A, t = {}) {
			return super.convert(A, t), t.coordinate_system && "Cartesian" === t.coordinate_system.subtype && delete t.coordinate_system, t.usage && delete t.usage, t;
		}
	}, UI = class extends RI {
		static convert(A, t = {}) {
			super.convert(A, t);
			const e = A.find((A) => Array.isArray(A) && "CS" === A[0]);
			e && (t.coordinate_system = {
				subtype: e[1],
				axis: this.extractAxes(A)
			});
			const i = A.find((A) => Array.isArray(A) && "USAGE" === A[0]);
			if (i) {
				const A = i.find((A) => Array.isArray(A) && "SCOPE" === A[0]), e = i.find((A) => Array.isArray(A) && "AREA" === A[0]), a = i.find((A) => Array.isArray(A) && "BBOX" === A[0]);
				t.usage = {}, A && (t.usage.scope = A[1]), e && (t.usage.area = e[1]), a && (t.usage.bbox = a.slice(1));
			}
			return t;
		}
	};
	var vI = 1, xI = /\s/, YI = /[A-Za-z]/, KI = /[A-Za-z84_]/, qI = /[,\]]/, HI = /[\d\.E\-\+]/;
	function JI(A) {
		if ("string" != typeof A) throw new Error("not a string");
		this.text = A.trim(), this.level = 0, this.place = 0, this.root = null, this.stack = [], this.currentObject = null, this.state = vI;
	}
	function PI(A, t, e) {
		Array.isArray(t) && (e.unshift(t), t = null);
		var i = t ? {} : A, a = e.reduce(function(A, t) {
			return OI(t, A), A;
		}, i);
		t && (A[t] = a);
	}
	function OI(A, t) {
		if (Array.isArray(A)) {
			var e = A.shift();
			if ("PARAMETER" === e && (e = A.shift()), 1 === A.length) return Array.isArray(A[0]) ? (t[e] = {}, void OI(A[0], t[e])) : void (t[e] = A[0]);
			if (A.length) if ("TOWGS84" !== e) {
				if ("AXIS" === e) return e in t || (t[e] = []), void t[e].push(A);
				var i;
				switch (Array.isArray(e) || (t[e] = {}), e) {
					case "UNIT":
					case "PRIMEM":
					case "VERT_DATUM":
						t[e] = {
							name: A[0].toLowerCase(),
							convert: A[1]
						}, 3 === A.length && OI(A[2], t[e]);
						return;
					case "SPHEROID":
					case "ELLIPSOID":
						t[e] = {
							name: A[0],
							a: A[1],
							rf: A[2]
						}, 4 === A.length && OI(A[3], t[e]);
						return;
					case "EDATUM":
					case "ENGINEERINGDATUM":
					case "LOCAL_DATUM":
					case "DATUM":
					case "VERT_CS":
					case "VERTCRS":
					case "VERTICALCRS":
						A[0] = ["name", A[0]], PI(t, e, A);
						return;
					case "COMPD_CS":
					case "COMPOUNDCRS":
					case "FITTED_CS":
					case "PROJECTEDCRS":
					case "PROJCRS":
					case "GEOGCS":
					case "GEOCCS":
					case "PROJCS":
					case "LOCAL_CS":
					case "GEODCRS":
					case "GEODETICCRS":
					case "GEODETICDATUM":
					case "ENGCRS":
					case "ENGINEERINGCRS":
						A[0] = ["name", A[0]], PI(t, e, A), t[e].type = e;
						return;
					default:
						for (i = -1; ++i < A.length;) if (!Array.isArray(A[i])) return OI(A, t[e]);
						return PI(t, e, A);
				}
			} else t[e] = A;
			else t[e] = !0;
		} else t[A] = !0;
	}
	function TI(A) {
		return .017453292519943295 * A;
	}
	function jI(A) {
		const t = (A.projName || "").toLowerCase().replace(/_/g, " ");
		A.long0 || !A.longc || "albers conic equal area" !== t && "lambert azimuthal equal area" !== t || (A.long0 = A.longc), A.lat_ts || !A.lat1 || "stereographic south pole" !== t && "polar stereographic (variant b)" !== t ? A.lat_ts || !A.lat0 || "polar stereographic" !== t && "polar stereographic (variant a)" !== t || (A.lat_ts = A.lat0, A.lat0 = TI(A.lat0 > 0 ? 90 : -90), delete A.lat1) : (A.lat0 = TI(A.lat1 > 0 ? 90 : -90), A.lat_ts = A.lat1, delete A.lat1);
	}
	function zI(A) {
		let t = {
			units: null,
			to_meter: void 0
		};
		return "string" == typeof A ? (t.units = A.toLowerCase(), "metre" === t.units && (t.units = "meter"), "meter" === t.units && (t.to_meter = 1)) : A && A.name && (t.units = A.name.toLowerCase(), "metre" === t.units && (t.units = "meter"), t.to_meter = A.conversion_factor), t;
	}
	function ZI(A) {
		return "object" == typeof A ? A.value * A.unit.conversion_factor : A;
	}
	function WI(A, t) {
		A.ellipsoid.radius ? (t.a = A.ellipsoid.radius, t.rf = 0) : (t.a = ZI(A.ellipsoid.semi_major_axis), void 0 !== A.ellipsoid.inverse_flattening ? t.rf = A.ellipsoid.inverse_flattening : void 0 !== A.ellipsoid.semi_major_axis && void 0 !== A.ellipsoid.semi_minor_axis && (t.rf = t.a / (t.a - ZI(A.ellipsoid.semi_minor_axis))));
	}
	function VI(A, t = {}) {
		return A && "object" == typeof A ? "BoundCRS" === A.type ? (VI(A.source_crs, t), A.transformation && (A.transformation.method && "NTv2" === A.transformation.method.name ? t.nadgrids = A.transformation.parameters[0].value : t.datum_params = A.transformation.parameters.map((A) => A.value)), t) : (Object.keys(A).forEach((e) => {
			const i = A[e];
			if (null !== i) switch (e) {
				case "name":
					if (t.srsCode) break;
					t.name = i, t.srsCode = i;
					break;
				case "type":
					"GeographicCRS" === i ? t.projName = "longlat" : "ProjectedCRS" === i && A.conversion && A.conversion.method && (t.projName = A.conversion.method.name);
					break;
				case "datum":
				case "datum_ensemble":
					i.ellipsoid && (t.ellps = i.ellipsoid.name, WI(i, t)), i.prime_meridian && (t.from_greenwich = i.prime_meridian.longitude * Math.PI / 180);
					break;
				case "ellipsoid":
					t.ellps = i.name, WI(i, t);
					break;
				case "prime_meridian":
					t.long0 = (i.longitude || 0) * Math.PI / 180;
					break;
				case "coordinate_system":
					if (i.axis) {
						if (t.axis = i.axis.map((A) => {
							const t = A.direction;
							if ("east" === t) return "e";
							if ("north" === t) return "n";
							if ("west" === t) return "w";
							if ("south" === t) return "s";
							throw new Error(`Unknown axis direction: ${t}`);
						}).join("") + "u", i.unit) {
							const { units: A, to_meter: e } = zI(i.unit);
							t.units = A, t.to_meter = e;
						} else if (i.axis[0] && i.axis[0].unit) {
							const { units: A, to_meter: e } = zI(i.axis[0].unit);
							t.units = A, t.to_meter = e;
						}
					}
					break;
				case "id":
					i.authority && i.code && (t.title = i.authority + ":" + i.code);
					break;
				case "conversion":
					i.method && i.method.name && (t.projName = i.method.name), i.parameters && i.parameters.forEach((A) => {
						const e = A.name.toLowerCase().replace(/\s+/g, "_"), i = A.value;
						A.unit && A.unit.conversion_factor ? t[e] = i * A.unit.conversion_factor : "degree" === A.unit ? t[e] = i * Math.PI / 180 : t[e] = i;
					});
					break;
				case "unit":
					i.name && (t.units = i.name.toLowerCase(), "metre" === t.units && (t.units = "meter")), i.conversion_factor && (t.to_meter = i.conversion_factor);
					break;
				case "base_crs": VI(i, t), t.datumCode = i.id ? i.id.authority + "_" + i.id.code : i.name;
			}
		}), void 0 !== t.latitude_of_false_origin && (t.lat0 = t.latitude_of_false_origin), void 0 !== t.longitude_of_false_origin && (t.long0 = t.longitude_of_false_origin), void 0 !== t.latitude_of_standard_parallel && (t.lat0 = t.latitude_of_standard_parallel, t.lat1 = t.latitude_of_standard_parallel), void 0 !== t.latitude_of_1st_standard_parallel && (t.lat1 = t.latitude_of_1st_standard_parallel), void 0 !== t.latitude_of_2nd_standard_parallel && (t.lat2 = t.latitude_of_2nd_standard_parallel), void 0 !== t.latitude_of_projection_centre && (t.lat0 = t.latitude_of_projection_centre), void 0 !== t.longitude_of_projection_centre && (t.longc = t.longitude_of_projection_centre), void 0 !== t.easting_at_false_origin && (t.x0 = t.easting_at_false_origin), void 0 !== t.northing_at_false_origin && (t.y0 = t.northing_at_false_origin), void 0 !== t.latitude_of_natural_origin && (t.lat0 = t.latitude_of_natural_origin), void 0 !== t.longitude_of_natural_origin && (t.long0 = t.longitude_of_natural_origin), void 0 !== t.longitude_of_origin && (t.long0 = t.longitude_of_origin), void 0 !== t.false_easting && (t.x0 = t.false_easting), t.easting_at_projection_centre && (t.x0 = t.easting_at_projection_centre), void 0 !== t.false_northing && (t.y0 = t.false_northing), t.northing_at_projection_centre && (t.y0 = t.northing_at_projection_centre), void 0 !== t.standard_parallel_1 && (t.lat1 = t.standard_parallel_1), void 0 !== t.standard_parallel_2 && (t.lat2 = t.standard_parallel_2), void 0 !== t.scale_factor_at_natural_origin && (t.k0 = t.scale_factor_at_natural_origin), void 0 !== t.scale_factor_at_projection_centre && (t.k0 = t.scale_factor_at_projection_centre), void 0 !== t.scale_factor_on_pseudo_standard_parallel && (t.k0 = t.scale_factor_on_pseudo_standard_parallel), void 0 !== t.azimuth && (t.alpha = t.azimuth), void 0 !== t.azimuth_at_projection_centre && (t.alpha = t.azimuth_at_projection_centre), t.angle_from_rectified_to_skew_grid && (t.rectified_grid_angle = t.angle_from_rectified_to_skew_grid), jI(t), t) : A;
	}
	JI.prototype.readCharicter = function() {
		var A = this.text[this.place++];
		if (4 !== this.state) for (; xI.test(A);) {
			if (this.place >= this.text.length) return;
			A = this.text[this.place++];
		}
		switch (this.state) {
			case vI: return this.neutral(A);
			case 2: return this.keyword(A);
			case 4: return this.quoted(A);
			case 5: return this.afterquote(A);
			case 3: return this.number(A);
			case -1: return;
		}
	}, JI.prototype.afterquote = function(A) {
		if ("\"" === A) return this.word += "\"", void (this.state = 4);
		if (qI.test(A)) return this.word = this.word.trim(), void this.afterItem(A);
		throw new Error("havn't handled \"" + A + "\" in afterquote yet, index " + this.place);
	}, JI.prototype.afterItem = function(A) {
		"," === A ? (null !== this.word && this.currentObject.push(this.word), this.word = null, this.state = vI) : "]" === A && (this.level--, null !== this.word && (this.currentObject.push(this.word), this.word = null), this.state = vI, this.currentObject = this.stack.pop(), this.currentObject || (this.state = -1));
	}, JI.prototype.number = function(A) {
		if (!HI.test(A)) {
			if (qI.test(A)) return this.word = parseFloat(this.word), void this.afterItem(A);
			throw new Error("havn't handled \"" + A + "\" in number yet, index " + this.place);
		}
		this.word += A;
	}, JI.prototype.quoted = function(A) {
		"\"" !== A ? this.word += A : this.state = 5;
	}, JI.prototype.keyword = function(A) {
		if (KI.test(A)) this.word += A;
		else {
			if ("[" === A) {
				var t = [];
				t.push(this.word), this.level++, null === this.root ? this.root = t : this.currentObject.push(t), this.stack.push(this.currentObject), this.currentObject = t, this.state = vI;
				return;
			}
			if (!qI.test(A)) throw new Error("havn't handled \"" + A + "\" in keyword yet, index " + this.place);
			this.afterItem(A);
		}
	}, JI.prototype.neutral = function(A) {
		if (YI.test(A)) return this.word = A, void (this.state = 2);
		if ("\"" === A) return this.word = "", void (this.state = 4);
		if (HI.test(A)) return this.word = A, void (this.state = 3);
		if (!qI.test(A)) throw new Error("havn't handled \"" + A + "\" in neutral yet, index " + this.place);
		this.afterItem(A);
	}, JI.prototype.output = function() {
		for (; this.place < this.text.length;) this.readCharicter();
		if (-1 === this.state) return this.root;
		throw new Error("unable to parse string \"" + this.text + "\". State is " + this.state);
	};
	var XI = [
		"PROJECTEDCRS",
		"PROJCRS",
		"GEOGCS",
		"GEOCCS",
		"PROJCS",
		"LOCAL_CS",
		"GEODCRS",
		"GEODETICCRS",
		"GEODETICDATUM",
		"ENGCRS",
		"ENGINEERINGCRS"
	];
	function $I(A) {
		for (var t = Object.keys(A), e = 0, i = t.length; e < i; ++e) {
			var a = t[e];
			-1 !== XI.indexOf(a) && Ar(A[a]), "object" == typeof A[a] && $I(A[a]);
		}
	}
	function Ar(A) {
		if (A.AUTHORITY) {
			var t = Object.keys(A.AUTHORITY)[0];
			t && t in A.AUTHORITY && (A.title = t + ":" + A.AUTHORITY[t]);
		}
		if ("GEOGCS" === A.type ? A.projName = "longlat" : "LOCAL_CS" === A.type ? (A.projName = "identity", A.local = !0) : "object" == typeof A.PROJECTION ? A.projName = Object.keys(A.PROJECTION)[0] : A.projName = A.PROJECTION, A.AXIS) {
			for (var e = "", i = 0, a = A.AXIS.length; i < a; ++i) {
				var g = [A.AXIS[i][0].toLowerCase(), A.AXIS[i][1].toLowerCase()];
				-1 !== g[0].indexOf("north") || ("y" === g[0] || "lat" === g[0]) && "north" === g[1] ? e += "n" : -1 !== g[0].indexOf("south") || ("y" === g[0] || "lat" === g[0]) && "south" === g[1] ? e += "s" : -1 !== g[0].indexOf("east") || ("x" === g[0] || "lon" === g[0]) && "east" === g[1] ? e += "e" : -1 === g[0].indexOf("west") && ("x" !== g[0] && "lon" !== g[0] || "west" !== g[1]) || (e += "w");
			}
			2 === e.length && (e += "u"), 3 === e.length && (A.axis = e);
		}
		A.UNIT && (A.units = A.UNIT.name.toLowerCase(), "metre" === A.units && (A.units = "meter"), A.UNIT.convert && ("GEOGCS" === A.type ? A.DATUM && A.DATUM.SPHEROID && (A.to_meter = A.UNIT.convert * A.DATUM.SPHEROID.a) : A.to_meter = A.UNIT.convert));
		var s = A.GEOGCS;
		function I(t) {
			return t * (A.to_meter || 1);
		}
		"GEOGCS" === A.type && (s = A), s && (s.DATUM ? A.datumCode = s.DATUM.name.toLowerCase() : A.datumCode = s.name.toLowerCase(), "d_" === A.datumCode.slice(0, 2) && (A.datumCode = A.datumCode.slice(2)), "new_zealand_1949" === A.datumCode && (A.datumCode = "nzgd49"), "wgs_1984" !== A.datumCode && "world_geodetic_system_1984" !== A.datumCode || ("Mercator_Auxiliary_Sphere" === A.PROJECTION && (A.sphere = !0), A.datumCode = "wgs84"), "belge_1972" === A.datumCode && (A.datumCode = "rnb72"), s.DATUM && s.DATUM.SPHEROID && (A.ellps = s.DATUM.SPHEROID.name.replace("_19", "").replace(/[Cc]larke\_18/, "clrk"), "international" === A.ellps.toLowerCase().slice(0, 13) && (A.ellps = "intl"), A.a = s.DATUM.SPHEROID.a, A.rf = parseFloat(s.DATUM.SPHEROID.rf, 10)), s.DATUM && s.DATUM.TOWGS84 && (A.datum_params = s.DATUM.TOWGS84), ~A.datumCode.indexOf("osgb_1936") && (A.datumCode = "osgb36"), ~A.datumCode.indexOf("osni_1952") && (A.datumCode = "osni52"), (~A.datumCode.indexOf("tm65") || ~A.datumCode.indexOf("geodetic_datum_of_1965")) && (A.datumCode = "ire65"), "ch1903+" === A.datumCode && (A.datumCode = "ch1903"), ~A.datumCode.indexOf("israel") && (A.datumCode = "isr93")), A.b && !isFinite(A.b) && (A.b = A.a), A.rectified_grid_angle && (A.rectified_grid_angle = TI(A.rectified_grid_angle)), [
			["standard_parallel_1", "Standard_Parallel_1"],
			["standard_parallel_1", "Latitude of 1st standard parallel"],
			["standard_parallel_2", "Standard_Parallel_2"],
			["standard_parallel_2", "Latitude of 2nd standard parallel"],
			["false_easting", "False_Easting"],
			["false_easting", "False easting"],
			["false-easting", "Easting at false origin"],
			["false_northing", "False_Northing"],
			["false_northing", "False northing"],
			["false_northing", "Northing at false origin"],
			["central_meridian", "Central_Meridian"],
			["central_meridian", "Longitude of natural origin"],
			["central_meridian", "Longitude of false origin"],
			["latitude_of_origin", "Latitude_Of_Origin"],
			["latitude_of_origin", "Central_Parallel"],
			["latitude_of_origin", "Latitude of natural origin"],
			["latitude_of_origin", "Latitude of false origin"],
			["scale_factor", "Scale_Factor"],
			["k0", "scale_factor"],
			["latitude_of_center", "Latitude_Of_Center"],
			["latitude_of_center", "Latitude_of_center"],
			[
				"lat0",
				"latitude_of_center",
				TI
			],
			["longitude_of_center", "Longitude_Of_Center"],
			["longitude_of_center", "Longitude_of_center"],
			[
				"longc",
				"longitude_of_center",
				TI
			],
			[
				"x0",
				"false_easting",
				I
			],
			[
				"y0",
				"false_northing",
				I
			],
			[
				"long0",
				"central_meridian",
				TI
			],
			[
				"lat0",
				"latitude_of_origin",
				TI
			],
			[
				"lat0",
				"standard_parallel_1",
				TI
			],
			[
				"lat1",
				"standard_parallel_1",
				TI
			],
			[
				"lat2",
				"standard_parallel_2",
				TI
			],
			["azimuth", "Azimuth"],
			[
				"alpha",
				"azimuth",
				TI
			],
			["srsCode", "name"]
		].forEach(function(t) {
			return function(A, t) {
				var e = t[0], i = t[1];
				!(e in A) && i in A && (A[e] = A[i], 3 === t.length && (A[e] = t[2](A[e])));
			}(A, t);
		}), jI(A);
	}
	function tr(A) {
		if ("object" == typeof A) return VI(A);
		const t = function(A) {
			const t = A.toUpperCase();
			return t.includes("PROJCRS") || t.includes("GEOGCRS") || t.includes("BOUNDCRS") || t.includes("VERTCRS") || t.includes("LENGTHUNIT") || t.includes("ANGLEUNIT") || t.includes("SCALEUNIT") ? "WKT2" : (t.includes("PROJCS") || t.includes("GEOGCS") || t.includes("LOCAL_CS") || t.includes("VERT_CS") || t.includes("UNIT"), "WKT1");
		}(A);
		var e, i = new JI(A).output();
		if ("WKT2" === t) return VI(("2019" === function(A) {
			return A.find((A) => Array.isArray(A) && "USAGE" === A[0]) ? "2019" : (A.find((A) => Array.isArray(A) && "CS" === A[0]) || "BOUNDCRS" === A[0] || "PROJCRS" === A[0] || A[0], "2015");
		}(e = i) ? UI : LI).convert(e));
		var a = i[0], g = {};
		return OI(i, g), $I(g), g[a];
	}
	function er(A) {
		var t = this;
		if (2 === arguments.length) {
			var e = arguments[1];
			"string" == typeof e ? "+" === e.charAt(0) ? er[A] = FI(arguments[1]) : er[A] = tr(arguments[1]) : e && "object" == typeof e && !("projName" in e) ? er[A] = tr(arguments[1]) : (er[A] = e, e || delete er[A]);
		} else if (1 === arguments.length) {
			if (Array.isArray(A)) return A.map(function(A) {
				return Array.isArray(A) ? er.apply(t, A) : er(A);
			});
			if ("string" == typeof A) {
				if (A in er) return er[A];
			} else "EPSG" in A ? er["EPSG:" + A.EPSG] = A : "ESRI" in A ? er["ESRI:" + A.ESRI] = A : "IAU2000" in A ? er["IAU2000:" + A.IAU2000] = A : console.log(A);
			return;
		}
	}
	(function(A) {
		A("EPSG:4326", "+title=WGS 84 (long/lat) +proj=longlat +ellps=WGS84 +datum=WGS84 +units=degrees"), A("EPSG:4269", "+title=NAD83 (long/lat) +proj=longlat +a=6378137.0 +b=6356752.31414036 +ellps=GRS80 +datum=NAD83 +units=degrees"), A("EPSG:3857", "+title=WGS 84 / Pseudo-Mercator +proj=merc +a=6378137 +b=6378137 +lat_ts=0.0 +lon_0=0.0 +x_0=0.0 +y_0=0 +k=1.0 +units=m +nadgrids=@null +no_defs");
		for (var t = 1; t <= 60; ++t) A("EPSG:" + (32600 + t), "+proj=utm +zone=" + t + " +datum=WGS84 +units=m"), A("EPSG:" + (32700 + t), "+proj=utm +zone=" + t + " +south +datum=WGS84 +units=m");
		A("EPSG:5041", "+title=WGS 84 / UPS North (E,N) +proj=stere +lat_0=90 +lon_0=0 +k=0.994 +x_0=2000000 +y_0=2000000 +datum=WGS84 +units=m"), A("EPSG:5042", "+title=WGS 84 / UPS South (E,N) +proj=stere +lat_0=-90 +lon_0=0 +k=0.994 +x_0=2000000 +y_0=2000000 +datum=WGS84 +units=m"), A.WGS84 = A["EPSG:4326"], A["EPSG:3785"] = A["EPSG:3857"], A.GOOGLE = A["EPSG:3857"], A["EPSG:900913"] = A["EPSG:3857"], A["EPSG:102113"] = A["EPSG:3857"];
	})(er);
	var ir = [
		"3857",
		"900913",
		"3785",
		"102113"
	];
	function ar(A, t) {
		var e, i;
		if (A = A || {}, !t) return A;
		for (i in t) void 0 !== (e = t[i]) && (A[i] = e);
		return A;
	}
	function gr(A, t, e) {
		var i = A * t;
		return e / Math.sqrt(1 - i * i);
	}
	function sr(A) {
		return A < 0 ? -1 : 1;
	}
	function Ir(A, t) {
		return t || Math.abs(A) <= 3.14159265359 ? A : A - sr(A) * GI;
	}
	function rr(A, t, e) {
		var i = A * e, a = .5 * A;
		return i = Math.pow((1 - i) / (1 + i), a), Math.tan(.5 * (DI - t)) / i;
	}
	function or(A, t) {
		for (var e, i, a = .5 * A, g = DI - 2 * Math.atan(t), s = 0; s <= 15; s++) if (e = A * Math.sin(g), g += i = DI - 2 * Math.atan(t * Math.pow((1 - e) / (1 + e), a)) - g, Math.abs(i) <= 1e-10) return g;
		return -9999;
	}
	function nr(A) {
		return A;
	}
	var Br = ["longlat", "identity"], Cr = [{
		init: function() {
			var A = this.b / this.a;
			this.es = 1 - A * A, "x0" in this || (this.x0 = 0), "y0" in this || (this.y0 = 0), this.e = Math.sqrt(this.es), this.lat_ts ? this.sphere ? this.k0 = Math.cos(this.lat_ts) : this.k0 = gr(this.e, Math.sin(this.lat_ts), Math.cos(this.lat_ts)) : this.k0 || (this.k ? this.k0 = this.k : this.k0 = 1);
		},
		forward: function(A) {
			var t, e, i = A.x, a = A.y;
			if (57.29577951308232 * a > 90 && 57.29577951308232 * a < -90 && 57.29577951308232 * i > 180 && 57.29577951308232 * i < -180) return null;
			if (Math.abs(Math.abs(a) - DI) <= 1e-10) return null;
			if (this.sphere) t = this.x0 + this.a * this.k0 * Ir(i - this.long0, this.over), e = this.y0 + this.a * this.k0 * Math.log(Math.tan(pI + .5 * a));
			else {
				var g = Math.sin(a), s = rr(this.e, a, g);
				t = this.x0 + this.a * this.k0 * Ir(i - this.long0, this.over), e = this.y0 - this.a * this.k0 * Math.log(s);
			}
			return A.x = t, A.y = e, A;
		},
		inverse: function(A) {
			var t, e, i = A.x - this.x0, a = A.y - this.y0;
			if (this.sphere) e = DI - 2 * Math.atan(Math.exp(-a / (this.a * this.k0)));
			else {
				var g = Math.exp(-a / (this.a * this.k0));
				if (-9999 === (e = or(this.e, g))) return null;
			}
			return t = Ir(this.long0 + i / (this.a * this.k0), this.over), A.x = t, A.y = e, A;
		},
		names: [
			"Mercator",
			"Popular Visualisation Pseudo Mercator",
			"Mercator_1SP",
			"Mercator_Auxiliary_Sphere",
			"Mercator_Variant_A",
			"merc"
		]
	}, {
		init: function() {},
		forward: nr,
		inverse: nr,
		names: Br
	}], Er = {}, hr = [];
	function Qr(A, t) {
		var e = hr.length;
		return A.names ? (hr[e] = A, A.names.forEach(function(A) {
			Er[A.toLowerCase()] = e;
		}), this) : (console.log(t), !0);
	}
	function lr(A) {
		return A.replace(/[-\(\)\s]+/g, " ").trim().replace(/ /g, "_");
	}
	var cr = {
		start: function() {
			Cr.forEach(Qr);
		},
		add: Qr,
		get: function(A) {
			if (!A) return !1;
			var t = A.toLowerCase();
			return void 0 !== Er[t] && hr[Er[t]] || (t = lr(t)) in Er && hr[Er[t]] ? hr[Er[t]] : void 0;
		}
	}, ur = {
		MERIT: {
			a: 6378137,
			rf: 298.257,
			ellipseName: "MERIT 1983"
		},
		SGS85: {
			a: 6378136,
			rf: 298.257,
			ellipseName: "Soviet Geodetic System 85"
		},
		GRS80: {
			a: 6378137,
			rf: 298.257222101,
			ellipseName: "GRS 1980(IUGG, 1980)"
		},
		IAU76: {
			a: 6378140,
			rf: 298.257,
			ellipseName: "IAU 1976"
		},
		airy: {
			a: 6377563.396,
			b: 6356256.91,
			ellipseName: "Airy 1830"
		},
		APL4: {
			a: 6378137,
			rf: 298.25,
			ellipseName: "Appl. Physics. 1965"
		},
		NWL9D: {
			a: 6378145,
			rf: 298.25,
			ellipseName: "Naval Weapons Lab., 1965"
		},
		mod_airy: {
			a: 6377340.189,
			b: 6356034.446,
			ellipseName: "Modified Airy"
		},
		andrae: {
			a: 6377104.43,
			rf: 300,
			ellipseName: "Andrae 1876 (Den., Iclnd.)"
		},
		aust_SA: {
			a: 6378160,
			rf: 298.25,
			ellipseName: "Australian Natl & S. Amer. 1969"
		},
		GRS67: {
			a: 6378160,
			rf: 298.247167427,
			ellipseName: "GRS 67(IUGG 1967)"
		},
		bessel: {
			a: 6377397.155,
			rf: 299.1528128,
			ellipseName: "Bessel 1841"
		},
		bess_nam: {
			a: 6377483.865,
			rf: 299.1528128,
			ellipseName: "Bessel 1841 (Namibia)"
		},
		clrk66: {
			a: 6378206.4,
			b: 6356583.8,
			ellipseName: "Clarke 1866"
		},
		clrk80: {
			a: 6378249.145,
			rf: 293.4663,
			ellipseName: "Clarke 1880 mod."
		},
		clrk80ign: {
			a: 6378249.2,
			b: 6356515,
			rf: 293.4660213,
			ellipseName: "Clarke 1880 (IGN)"
		},
		clrk58: {
			a: 6378293.645208759,
			rf: 294.2606763692654,
			ellipseName: "Clarke 1858"
		},
		CPM: {
			a: 6375738.7,
			rf: 334.29,
			ellipseName: "Comm. des Poids et Mesures 1799"
		},
		delmbr: {
			a: 6376428,
			rf: 311.5,
			ellipseName: "Delambre 1810 (Belgium)"
		},
		engelis: {
			a: 6378136.05,
			rf: 298.2566,
			ellipseName: "Engelis 1985"
		},
		evrst30: {
			a: 6377276.345,
			rf: 300.8017,
			ellipseName: "Everest 1830"
		},
		evrst48: {
			a: 6377304.063,
			rf: 300.8017,
			ellipseName: "Everest 1948"
		},
		evrst56: {
			a: 6377301.243,
			rf: 300.8017,
			ellipseName: "Everest 1956"
		},
		evrst69: {
			a: 6377295.664,
			rf: 300.8017,
			ellipseName: "Everest 1969"
		},
		evrstSS: {
			a: 6377298.556,
			rf: 300.8017,
			ellipseName: "Everest (Sabah & Sarawak)"
		},
		fschr60: {
			a: 6378166,
			rf: 298.3,
			ellipseName: "Fischer (Mercury Datum) 1960"
		},
		fschr60m: {
			a: 6378155,
			rf: 298.3,
			ellipseName: "Fischer 1960"
		},
		fschr68: {
			a: 6378150,
			rf: 298.3,
			ellipseName: "Fischer 1968"
		},
		helmert: {
			a: 6378200,
			rf: 298.3,
			ellipseName: "Helmert 1906"
		},
		hough: {
			a: 6378270,
			rf: 297,
			ellipseName: "Hough"
		},
		intl: {
			a: 6378388,
			rf: 297,
			ellipseName: "International 1909 (Hayford)"
		},
		kaula: {
			a: 6378163,
			rf: 298.24,
			ellipseName: "Kaula 1961"
		},
		lerch: {
			a: 6378139,
			rf: 298.257,
			ellipseName: "Lerch 1979"
		},
		mprts: {
			a: 6397300,
			rf: 191,
			ellipseName: "Maupertius 1738"
		},
		new_intl: {
			a: 6378157.5,
			b: 6356772.2,
			ellipseName: "New International 1967"
		},
		plessis: {
			a: 6376523,
			rf: 6355863,
			ellipseName: "Plessis 1817 (France)"
		},
		krass: {
			a: 6378245,
			rf: 298.3,
			ellipseName: "Krassovsky, 1942"
		},
		SEasia: {
			a: 6378155,
			b: 6356773.3205,
			ellipseName: "Southeast Asia"
		},
		walbeck: {
			a: 6376896,
			b: 6355834.8467,
			ellipseName: "Walbeck"
		},
		WGS60: {
			a: 6378165,
			rf: 298.3,
			ellipseName: "WGS 60"
		},
		WGS66: {
			a: 6378145,
			rf: 298.25,
			ellipseName: "WGS 66"
		},
		WGS7: {
			a: 6378135,
			rf: 298.26,
			ellipseName: "WGS 72"
		},
		WGS84: {
			a: 6378137,
			rf: 298.257223563,
			ellipseName: "WGS 84"
		},
		sphere: {
			a: 6370997,
			b: 6370997,
			ellipseName: "Normal Sphere (r=6370997)"
		}
	};
	const fr = ur.WGS84;
	var dr = {
		wgs84: {
			towgs84: "0,0,0",
			ellipse: "WGS84",
			datumName: "WGS84"
		},
		ch1903: {
			towgs84: "674.374,15.056,405.346",
			ellipse: "bessel",
			datumName: "swiss"
		},
		ggrs87: {
			towgs84: "-199.87,74.79,246.62",
			ellipse: "GRS80",
			datumName: "Greek_Geodetic_Reference_System_1987"
		},
		nad83: {
			towgs84: "0,0,0",
			ellipse: "GRS80",
			datumName: "North_American_Datum_1983"
		},
		nad27: {
			nadgrids: "@conus,@alaska,@ntv2_0.gsb,@ntv1_can.dat",
			ellipse: "clrk66",
			datumName: "North_American_Datum_1927"
		},
		potsdam: {
			towgs84: "598.1,73.7,418.2,0.202,0.045,-2.455,6.7",
			ellipse: "bessel",
			datumName: "Potsdam Rauenberg 1950 DHDN"
		},
		carthage: {
			towgs84: "-263.0,6.0,431.0",
			ellipse: "clark80",
			datumName: "Carthage 1934 Tunisia"
		},
		hermannskogel: {
			towgs84: "577.326,90.129,463.919,5.137,1.474,5.297,2.4232",
			ellipse: "bessel",
			datumName: "Hermannskogel"
		},
		mgi: {
			towgs84: "577.326,90.129,463.919,5.137,1.474,5.297,2.4232",
			ellipse: "bessel",
			datumName: "Militar-Geographische Institut"
		},
		osni52: {
			towgs84: "482.530,-130.596,564.557,-1.042,-0.214,-0.631,8.15",
			ellipse: "airy",
			datumName: "Irish National"
		},
		ire65: {
			towgs84: "482.530,-130.596,564.557,-1.042,-0.214,-0.631,8.15",
			ellipse: "mod_airy",
			datumName: "Ireland 1965"
		},
		rassadiran: {
			towgs84: "-133.63,-157.5,-158.62",
			ellipse: "intl",
			datumName: "Rassadiran"
		},
		nzgd49: {
			towgs84: "59.47,-5.04,187.44,0.47,-0.1,1.024,-4.5993",
			ellipse: "intl",
			datumName: "New Zealand Geodetic Datum 1949"
		},
		osgb36: {
			towgs84: "446.448,-125.157,542.060,0.1502,0.2470,0.8421,-20.4894",
			ellipse: "airy",
			datumName: "Ordnance Survey of Great Britain 1936"
		},
		s_jtsk: {
			towgs84: "589,76,480",
			ellipse: "bessel",
			datumName: "S-JTSK (Ferro)"
		},
		beduaram: {
			towgs84: "-106,-87,188",
			ellipse: "clrk80",
			datumName: "Beduaram"
		},
		gunung_segara: {
			towgs84: "-403,684,41",
			ellipse: "bessel",
			datumName: "Gunung Segara Jakarta"
		},
		rnb72: {
			towgs84: "106.869,-52.2978,103.724,-0.33657,0.456955,-1.84218,1",
			ellipse: "intl",
			datumName: "Reseau National Belge 1972"
		},
		EPSG_5451: { towgs84: "6.41,-49.05,-11.28,1.5657,0.5242,6.9718,-5.7649" },
		IGNF_LURESG: { towgs84: "-192.986,13.673,-39.309,-0.4099,-2.9332,2.6881,0.43" },
		EPSG_4614: { towgs84: "-119.4248,-303.65872,-11.00061,1.164298,0.174458,1.096259,3.657065" },
		EPSG_4615: { towgs84: "-494.088,-312.129,279.877,-1.423,-1.013,1.59,-0.748" },
		ESRI_37241: { towgs84: "-76.822,257.457,-12.817,2.136,-0.033,-2.392,-0.031" },
		ESRI_37249: { towgs84: "-440.296,58.548,296.265,1.128,10.202,4.559,-0.438" },
		ESRI_37245: { towgs84: "-511.151,-181.269,139.609,1.05,2.703,1.798,3.071" },
		EPSG_4178: { towgs84: "24.9,-126.4,-93.2,-0.063,-0.247,-0.041,1.01" },
		EPSG_4622: { towgs84: "-472.29,-5.63,-304.12,0.4362,-0.8374,0.2563,1.8984" },
		EPSG_4625: { towgs84: "126.93,547.94,130.41,-2.7867,5.1612,-0.8584,13.8227" },
		EPSG_5252: { towgs84: "0.023,0.036,-0.068,0.00176,0.00912,-0.01136,0.00439" },
		EPSG_4314: { towgs84: "597.1,71.4,412.1,0.894,0.068,-1.563,7.58" },
		EPSG_4282: { towgs84: "-178.3,-316.7,-131.5,5.278,6.077,10.979,19.166" },
		EPSG_4231: { towgs84: "-83.11,-97.38,-117.22,0.0276,-0.2167,0.2147,0.1218" },
		EPSG_4274: { towgs84: "-230.994,102.591,25.199,0.633,-0.239,0.9,1.95" },
		EPSG_4134: { towgs84: "-180.624,-225.516,173.919,-0.81,-1.898,8.336,16.71006" },
		EPSG_4254: { towgs84: "18.38,192.45,96.82,0.056,-0.142,-0.2,-0.0013" },
		EPSG_4159: { towgs84: "-194.513,-63.978,-25.759,-3.4027,3.756,-3.352,-0.9175" },
		EPSG_4687: { towgs84: "0.072,-0.507,-0.245,0.0183,-0.0003,0.007,-0.0093" },
		EPSG_4227: { towgs84: "-83.58,-397.54,458.78,-17.595,-2.847,4.256,3.225" },
		EPSG_4746: { towgs84: "599.4,72.4,419.2,-0.062,-0.022,-2.723,6.46" },
		EPSG_4745: { towgs84: "612.4,77,440.2,-0.054,0.057,-2.797,2.55" },
		EPSG_6311: { towgs84: "8.846,-4.394,-1.122,-0.00237,-0.146528,0.130428,0.783926" },
		EPSG_4289: { towgs84: "565.7381,50.4018,465.2904,-1.91514,1.60363,-9.09546,4.07244" },
		EPSG_4230: { towgs84: "-68.863,-134.888,-111.49,-0.53,-0.14,0.57,-3.4" },
		EPSG_4154: { towgs84: "-123.02,-158.95,-168.47" },
		EPSG_4156: { towgs84: "570.8,85.7,462.8,4.998,1.587,5.261,3.56" },
		EPSG_4299: { towgs84: "482.5,-130.6,564.6,-1.042,-0.214,-0.631,8.15" },
		EPSG_4179: { towgs84: "33.4,-146.6,-76.3,-0.359,-0.053,0.844,-0.84" },
		EPSG_4313: { towgs84: "-106.8686,52.2978,-103.7239,0.3366,-0.457,1.8422,-1.2747" },
		EPSG_4194: { towgs84: "163.511,127.533,-159.789" },
		EPSG_4195: { towgs84: "105,326,-102.5" },
		EPSG_4196: { towgs84: "-45,417,-3.5" },
		EPSG_4611: { towgs84: "-162.619,-276.959,-161.764,0.067753,-2.243649,-1.158827,-1.094246" },
		EPSG_4633: { towgs84: "137.092,131.66,91.475,-1.9436,-11.5993,-4.3321,-7.4824" },
		EPSG_4641: { towgs84: "-408.809,366.856,-412.987,1.8842,-0.5308,2.1655,-121.0993" },
		EPSG_4643: { towgs84: "-480.26,-438.32,-643.429,16.3119,20.1721,-4.0349,-111.7002" },
		EPSG_4300: { towgs84: "482.5,-130.6,564.6,-1.042,-0.214,-0.631,8.15" },
		EPSG_4188: { towgs84: "482.5,-130.6,564.6,-1.042,-0.214,-0.631,8.15" },
		EPSG_4660: { towgs84: "982.6087,552.753,-540.873,32.39344,-153.25684,-96.2266,16.805" },
		EPSG_4662: { towgs84: "97.295,-263.247,310.882,-1.5999,0.8386,3.1409,13.3259" },
		EPSG_3906: { towgs84: "577.88891,165.22205,391.18289,4.9145,-0.94729,-13.05098,7.78664" },
		EPSG_4307: { towgs84: "-209.3622,-87.8162,404.6198,0.0046,3.4784,0.5805,-1.4547" },
		EPSG_6892: { towgs84: "-76.269,-16.683,68.562,-6.275,10.536,-4.286,-13.686" },
		EPSG_4690: { towgs84: "221.597,152.441,176.523,2.403,1.3893,0.884,11.4648" },
		EPSG_4691: { towgs84: "218.769,150.75,176.75,3.5231,2.0037,1.288,10.9817" },
		EPSG_4629: { towgs84: "72.51,345.411,79.241,-1.5862,-0.8826,-0.5495,1.3653" },
		EPSG_4630: { towgs84: "165.804,216.213,180.26,-0.6251,-0.4515,-0.0721,7.4111" },
		EPSG_4692: { towgs84: "217.109,86.452,23.711,0.0183,-0.0003,0.007,-0.0093" },
		EPSG_9333: { towgs84: "0,0,0,-8.393,0.749,-10.276,0" },
		EPSG_9059: { towgs84: "0,0,0" },
		EPSG_4312: { towgs84: "601.705,84.263,485.227,4.7354,1.3145,5.393,-2.3887" },
		EPSG_4123: { towgs84: "-96.062,-82.428,-121.753,4.801,0.345,-1.376,1.496" },
		EPSG_4309: { towgs84: "-124.45,183.74,44.64,-0.4384,0.5446,-0.9706,-2.1365" },
		ESRI_104106: { towgs84: "-283.088,-70.693,117.445,-1.157,0.059,-0.652,-4.058" },
		EPSG_4281: { towgs84: "-219.247,-73.802,269.529" },
		EPSG_4322: { towgs84: "0,0,4.5" },
		EPSG_4324: { towgs84: "0,0,1.9" },
		EPSG_4284: { towgs84: "43.822,-108.842,-119.585,1.455,-0.761,0.737,0.549" },
		EPSG_4277: { towgs84: "446.448,-125.157,542.06,0.15,0.247,0.842,-20.489" },
		EPSG_4207: { towgs84: "-282.1,-72.2,120,-1.529,0.145,-0.89,-4.46" },
		EPSG_4688: { towgs84: "347.175,1077.618,2623.677,33.9058,-70.6776,9.4013,186.0647" },
		EPSG_4689: { towgs84: "410.793,54.542,80.501,-2.5596,-2.3517,-0.6594,17.3218" },
		EPSG_4720: { towgs84: "0,0,4.5" },
		EPSG_4273: { towgs84: "278.3,93,474.5,7.889,0.05,-6.61,6.21" },
		EPSG_4240: { towgs84: "204.64,834.74,293.8" },
		EPSG_4817: { towgs84: "278.3,93,474.5,7.889,0.05,-6.61,6.21" },
		ESRI_104131: { towgs84: "426.62,142.62,460.09,4.98,4.49,-12.42,-17.1" },
		EPSG_4265: { towgs84: "-104.1,-49.1,-9.9,0.971,-2.917,0.714,-11.68" },
		EPSG_4263: { towgs84: "-111.92,-87.85,114.5,1.875,0.202,0.219,0.032" },
		EPSG_4298: { towgs84: "-689.5937,623.84046,-65.93566,-0.02331,1.17094,-0.80054,5.88536" },
		EPSG_4270: { towgs84: "-253.4392,-148.452,386.5267,0.15605,0.43,-0.1013,-0.0424" },
		EPSG_4229: { towgs84: "-121.8,98.1,-10.7" },
		EPSG_4220: { towgs84: "-55.5,-348,-229.2" },
		EPSG_4214: { towgs84: "12.646,-155.176,-80.863" },
		EPSG_4232: { towgs84: "-345,3,223" },
		EPSG_4238: { towgs84: "-1.977,-13.06,-9.993,0.364,0.254,0.689,-1.037" },
		EPSG_4168: { towgs84: "-170,33,326" },
		EPSG_4131: { towgs84: "199,931,318.9" },
		EPSG_4152: { towgs84: "-0.9102,2.0141,0.5602,0.029039,0.010065,0.010101,0" },
		EPSG_5228: { towgs84: "572.213,85.334,461.94,4.9732,1.529,5.2484,3.5378" },
		EPSG_8351: { towgs84: "485.021,169.465,483.839,7.786342,4.397554,4.102655,0" },
		EPSG_4683: { towgs84: "-127.62,-67.24,-47.04,-3.068,4.903,1.578,-1.06" },
		EPSG_4133: { towgs84: "0,0,0" },
		EPSG_7373: { towgs84: "0.819,-0.5762,-1.6446,-0.00378,-0.03317,0.00318,0.0693" },
		EPSG_9075: { towgs84: "-0.9102,2.0141,0.5602,0.029039,0.010065,0.010101,0" },
		EPSG_9072: { towgs84: "-0.9102,2.0141,0.5602,0.029039,0.010065,0.010101,0" },
		EPSG_9294: { towgs84: "1.16835,-1.42001,-2.24431,-0.00822,-0.05508,0.01818,0.23388" },
		EPSG_4212: { towgs84: "-267.434,173.496,181.814,-13.4704,8.7154,7.3926,14.7492" },
		EPSG_4191: { towgs84: "-44.183,-0.58,-38.489,2.3867,2.7072,-3.5196,-8.2703" },
		EPSG_4237: { towgs84: "52.684,-71.194,-13.975,-0.312,-0.1063,-0.3729,1.0191" },
		EPSG_4740: { towgs84: "-1.08,-0.27,-0.9" },
		EPSG_4124: { towgs84: "419.3836,99.3335,591.3451,0.850389,1.817277,-7.862238,-0.99496" },
		EPSG_5681: { towgs84: "584.9636,107.7175,413.8067,1.1155,0.2824,-3.1384,7.9922" },
		EPSG_4141: { towgs84: "23.772,17.49,17.859,-0.3132,-1.85274,1.67299,-5.4262" },
		EPSG_4204: { towgs84: "-85.645,-273.077,-79.708,2.289,-1.421,2.532,3.194" },
		EPSG_4319: { towgs84: "226.702,-193.337,-35.371,-2.229,-4.391,9.238,0.9798" },
		EPSG_4200: { towgs84: "24.82,-131.21,-82.66" },
		EPSG_4130: { towgs84: "0,0,0" },
		EPSG_4127: { towgs84: "-82.875,-57.097,-156.768,-2.158,1.524,-0.982,-0.359" },
		EPSG_4149: { towgs84: "674.374,15.056,405.346" },
		EPSG_4617: { towgs84: "-0.991,1.9072,0.5129,1.25033e-7,4.6785e-8,5.6529e-8,0" },
		EPSG_4663: { towgs84: "-210.502,-66.902,-48.476,2.094,-15.067,-5.817,0.485" },
		EPSG_4664: { towgs84: "-211.939,137.626,58.3,-0.089,0.251,0.079,0.384" },
		EPSG_4665: { towgs84: "-105.854,165.589,-38.312,-0.003,-0.026,0.024,-0.048" },
		EPSG_4666: { towgs84: "631.392,-66.551,481.442,1.09,-4.445,-4.487,-4.43" },
		EPSG_4756: { towgs84: "-192.873,-39.382,-111.202,-0.00205,-0.0005,0.00335,0.0188" },
		EPSG_4723: { towgs84: "-179.483,-69.379,-27.584,-7.862,8.163,6.042,-13.925" },
		EPSG_4726: { towgs84: "8.853,-52.644,180.304,-0.393,-2.323,2.96,-24.081" },
		EPSG_4267: { towgs84: "-8.0,160.0,176.0" },
		EPSG_5365: { towgs84: "-0.16959,0.35312,0.51846,0.03385,-0.16325,0.03446,0.03693" },
		EPSG_4218: { towgs84: "304.5,306.5,-318.1" },
		EPSG_4242: { towgs84: "-33.722,153.789,94.959,-8.581,-4.478,4.54,8.95" },
		EPSG_4216: { towgs84: "-292.295,248.758,429.447,4.9971,2.99,6.6906,1.0289" },
		ESRI_104105: { towgs84: "631.392,-66.551,481.442,1.09,-4.445,-4.487,-4.43" },
		ESRI_104129: { towgs84: "0,0,0" },
		EPSG_4673: { towgs84: "174.05,-25.49,112.57" },
		EPSG_4202: { towgs84: "-124,-60,154" },
		EPSG_4203: { towgs84: "-117.763,-51.51,139.061,0.292,0.443,0.277,-0.191" },
		EPSG_3819: { towgs84: "595.48,121.69,515.35,4.115,-2.9383,0.853,-3.408" },
		EPSG_8694: { towgs84: "-93.799,-132.737,-219.073,-1.844,0.648,-6.37,-0.169" },
		EPSG_4145: { towgs84: "275.57,676.78,229.6" },
		EPSG_4283: { towgs84: "61.55,-10.87,-40.19,39.4924,32.7221,32.8979,-9.994" },
		EPSG_4317: { towgs84: "2.3287,-147.0425,-92.0802,-0.3092483,0.32482185,0.49729934,5.68906266" },
		EPSG_4272: { towgs84: "59.47,-5.04,187.44,0.47,-0.1,1.024,-4.5993" },
		EPSG_4248: { towgs84: "-307.7,265.3,-363.5" },
		EPSG_5561: { towgs84: "24,-121,-76" },
		EPSG_5233: { towgs84: "-0.293,766.95,87.713,0.195704,1.695068,3.473016,-0.039338" },
		ESRI_104130: { towgs84: "-86,-98,-119" },
		ESRI_104102: { towgs84: "682,-203,480" },
		ESRI_37207: { towgs84: "7,-10,-26" },
		EPSG_4675: { towgs84: "59.935,118.4,-10.871" },
		ESRI_104109: { towgs84: "-89.121,-348.182,260.871" },
		ESRI_104112: { towgs84: "-185.583,-230.096,281.361" },
		ESRI_104113: { towgs84: "25.1,-275.6,222.6" },
		IGNF_WGS72G: { towgs84: "0,12,6" },
		IGNF_NTFG: { towgs84: "-168,-60,320" },
		IGNF_EFATE57G: { towgs84: "-127,-769,472" },
		IGNF_PGP50G: { towgs84: "324.8,153.6,172.1" },
		IGNF_REUN47G: { towgs84: "94,-948,-1262" },
		IGNF_CSG67G: { towgs84: "-186,230,110" },
		IGNF_GUAD48G: { towgs84: "-467,-16,-300" },
		IGNF_TAHI51G: { towgs84: "162,117,154" },
		IGNF_TAHAAG: { towgs84: "65,342,77" },
		IGNF_NUKU72G: { towgs84: "84,274,65" },
		IGNF_PETRELS72G: { towgs84: "365,194,166" },
		IGNF_WALL78G: { towgs84: "253,-133,-127" },
		IGNF_MAYO50G: { towgs84: "-382,-59,-262" },
		IGNF_TANNAG: { towgs84: "-139,-967,436" },
		IGNF_IGN72G: { towgs84: "-13,-348,292" },
		IGNF_ATIGG: { towgs84: "1118,23,66" },
		IGNF_FANGA84G: { towgs84: "150.57,158.33,118.32" },
		IGNF_RUSAT84G: { towgs84: "202.13,174.6,-15.74" },
		IGNF_KAUE70G: { towgs84: "126.74,300.1,-75.49" },
		IGNF_MOP90G: { towgs84: "-10.8,-1.8,12.77" },
		IGNF_MHPF67G: { towgs84: "338.08,212.58,-296.17" },
		IGNF_TAHI79G: { towgs84: "160.61,116.05,153.69" },
		IGNF_ANAA92G: { towgs84: "1.5,3.84,4.81" },
		IGNF_MARQUI72G: { towgs84: "330.91,-13.92,58.56" },
		IGNF_APAT86G: { towgs84: "143.6,197.82,74.05" },
		IGNF_TUBU69G: { towgs84: "237.17,171.61,-77.84" },
		IGNF_STPM50G: { towgs84: "11.363,424.148,373.13" },
		EPSG_4150: { towgs84: "674.374,15.056,405.346" },
		EPSG_4754: { towgs84: "-208.4058,-109.8777,-2.5764" },
		ESRI_104101: { towgs84: "374,150,588" },
		EPSG_4693: { towgs84: "0,-0.15,0.68" },
		EPSG_6207: { towgs84: "293.17,726.18,245.36" },
		EPSG_4153: { towgs84: "-133.63,-157.5,-158.62" },
		EPSG_4132: { towgs84: "-241.54,-163.64,396.06" },
		EPSG_4221: { towgs84: "-154.5,150.7,100.4" },
		EPSG_4266: { towgs84: "-80.7,-132.5,41.1" },
		EPSG_4193: { towgs84: "-70.9,-151.8,-41.4" },
		EPSG_5340: { towgs84: "-0.41,0.46,-0.35" },
		EPSG_4246: { towgs84: "-294.7,-200.1,525.5" },
		EPSG_4318: { towgs84: "-3.2,-5.7,2.8" },
		EPSG_4121: { towgs84: "-199.87,74.79,246.62" },
		EPSG_4223: { towgs84: "-260.1,5.5,432.2" },
		EPSG_4158: { towgs84: "-0.465,372.095,171.736" },
		EPSG_4285: { towgs84: "-128.16,-282.42,21.93" },
		EPSG_4613: { towgs84: "-404.78,685.68,45.47" },
		EPSG_4607: { towgs84: "195.671,332.517,274.607" },
		EPSG_4475: { towgs84: "-381.788,-57.501,-256.673" },
		EPSG_4208: { towgs84: "-157.84,308.54,-146.6" },
		EPSG_4743: { towgs84: "70.995,-335.916,262.898" },
		EPSG_4710: { towgs84: "-323.65,551.39,-491.22" },
		EPSG_7881: { towgs84: "-0.077,0.079,0.086" },
		EPSG_4682: { towgs84: "283.729,735.942,261.143" },
		EPSG_4739: { towgs84: "-156,-271,-189" },
		EPSG_4679: { towgs84: "-80.01,253.26,291.19" },
		EPSG_4750: { towgs84: "-56.263,16.136,-22.856" },
		EPSG_4644: { towgs84: "-10.18,-350.43,291.37" },
		EPSG_4695: { towgs84: "-103.746,-9.614,-255.95" },
		EPSG_4292: { towgs84: "-355,21,72" },
		EPSG_4302: { towgs84: "-61.702,284.488,472.052" },
		EPSG_4143: { towgs84: "-124.76,53,466.79" },
		EPSG_4606: { towgs84: "-153,153,307" },
		EPSG_4699: { towgs84: "-770.1,158.4,-498.2" },
		EPSG_4247: { towgs84: "-273.5,110.6,-357.9" },
		EPSG_4160: { towgs84: "8.88,184.86,106.69" },
		EPSG_4161: { towgs84: "-233.43,6.65,173.64" },
		EPSG_9251: { towgs84: "-9.5,122.9,138.2" },
		EPSG_9253: { towgs84: "-78.1,101.6,133.3" },
		EPSG_4297: { towgs84: "-198.383,-240.517,-107.909" },
		EPSG_4269: { towgs84: "0,0,0" },
		EPSG_4301: { towgs84: "-147,506,687" },
		EPSG_4618: { towgs84: "-59,-11,-52" },
		EPSG_4612: { towgs84: "0,0,0" },
		EPSG_4678: { towgs84: "44.585,-131.212,-39.544" },
		EPSG_4250: { towgs84: "-130,29,364" },
		EPSG_4144: { towgs84: "214,804,268" },
		EPSG_4147: { towgs84: "-17.51,-108.32,-62.39" },
		EPSG_4259: { towgs84: "-254.1,-5.36,-100.29" },
		EPSG_4164: { towgs84: "-76,-138,67" },
		EPSG_4211: { towgs84: "-378.873,676.002,-46.255" },
		EPSG_4182: { towgs84: "-422.651,-172.995,84.02" },
		EPSG_4224: { towgs84: "-143.87,243.37,-33.52" },
		EPSG_4225: { towgs84: "-205.57,168.77,-4.12" },
		EPSG_5527: { towgs84: "-67.35,3.88,-38.22" },
		EPSG_4752: { towgs84: "98,390,-22" },
		EPSG_4310: { towgs84: "-30,190,89" },
		EPSG_9248: { towgs84: "-192.26,65.72,132.08" },
		EPSG_4680: { towgs84: "124.5,-63.5,-281" },
		EPSG_4701: { towgs84: "-79.9,-158,-168.9" },
		EPSG_4706: { towgs84: "-146.21,112.63,4.05" },
		EPSG_4805: { towgs84: "682,-203,480" },
		EPSG_4201: { towgs84: "-165,-11,206" },
		EPSG_4210: { towgs84: "-157,-2,-299" },
		EPSG_4183: { towgs84: "-104,167,-38" },
		EPSG_4139: { towgs84: "11,72,-101" },
		EPSG_4668: { towgs84: "-86,-98,-119" },
		EPSG_4717: { towgs84: "-2,151,181" },
		EPSG_4732: { towgs84: "102,52,-38" },
		EPSG_4280: { towgs84: "-377,681,-50" },
		EPSG_4209: { towgs84: "-138,-105,-289" },
		EPSG_4261: { towgs84: "31,146,47" },
		EPSG_4658: { towgs84: "-73,46,-86" },
		EPSG_4721: { towgs84: "265.025,384.929,-194.046" },
		EPSG_4222: { towgs84: "-136,-108,-292" },
		EPSG_4601: { towgs84: "-255,-15,71" },
		EPSG_4602: { towgs84: "725,685,536" },
		EPSG_4603: { towgs84: "72,213.7,93" },
		EPSG_4605: { towgs84: "9,183,236" },
		EPSG_4621: { towgs84: "137,248,-430" },
		EPSG_4657: { towgs84: "-28,199,5" },
		EPSG_4316: { towgs84: "103.25,-100.4,-307.19" },
		EPSG_4642: { towgs84: "-13,-348,292" },
		EPSG_4698: { towgs84: "145,-187,103" },
		EPSG_4192: { towgs84: "-206.1,-174.7,-87.7" },
		EPSG_4311: { towgs84: "-265,120,-358" },
		EPSG_4135: { towgs84: "58,-283,-182" },
		ESRI_104138: { towgs84: "198,-226,-347" },
		EPSG_4245: { towgs84: "-11,851,5" },
		EPSG_4142: { towgs84: "-125,53,467" },
		EPSG_4213: { towgs84: "-106,-87,188" },
		EPSG_4253: { towgs84: "-133,-77,-51" },
		EPSG_4129: { towgs84: "-132,-110,-335" },
		EPSG_4713: { towgs84: "-77,-128,142" },
		EPSG_4239: { towgs84: "217,823,299" },
		EPSG_4146: { towgs84: "295,736,257" },
		EPSG_4155: { towgs84: "-83,37,124" },
		EPSG_4165: { towgs84: "-173,253,27" },
		EPSG_4672: { towgs84: "175,-38,113" },
		EPSG_4236: { towgs84: "-637,-549,-203" },
		EPSG_4251: { towgs84: "-90,40,88" },
		EPSG_4271: { towgs84: "-2,374,172" },
		EPSG_4175: { towgs84: "-88,4,101" },
		EPSG_4716: { towgs84: "298,-304,-375" },
		EPSG_4315: { towgs84: "-23,259,-9" },
		EPSG_4744: { towgs84: "-242.2,-144.9,370.3" },
		EPSG_4244: { towgs84: "-97,787,86" },
		EPSG_4293: { towgs84: "616,97,-251" },
		EPSG_4714: { towgs84: "-127,-769,472" },
		EPSG_4736: { towgs84: "260,12,-147" },
		EPSG_6883: { towgs84: "-235,-110,393" },
		EPSG_6894: { towgs84: "-63,176,185" },
		EPSG_4205: { towgs84: "-43,-163,45" },
		EPSG_4256: { towgs84: "41,-220,-134" },
		EPSG_4262: { towgs84: "639,405,60" },
		EPSG_4604: { towgs84: "174,359,365" },
		EPSG_4169: { towgs84: "-115,118,426" },
		EPSG_4620: { towgs84: "-106,-129,165" },
		EPSG_4184: { towgs84: "-203,141,53" },
		EPSG_4616: { towgs84: "-289,-124,60" },
		EPSG_9403: { towgs84: "-307,-92,127" },
		EPSG_4684: { towgs84: "-133,-321,50" },
		EPSG_4708: { towgs84: "-491,-22,435" },
		EPSG_4707: { towgs84: "114,-116,-333" },
		EPSG_4709: { towgs84: "145,75,-272" },
		EPSG_4712: { towgs84: "-205,107,53" },
		EPSG_4711: { towgs84: "124,-234,-25" },
		EPSG_4718: { towgs84: "230,-199,-752" },
		EPSG_4719: { towgs84: "211,147,111" },
		EPSG_4724: { towgs84: "208,-435,-229" },
		EPSG_4725: { towgs84: "189,-79,-202" },
		EPSG_4735: { towgs84: "647,1777,-1124" },
		EPSG_4722: { towgs84: "-794,119,-298" },
		EPSG_4728: { towgs84: "-307,-92,127" },
		EPSG_4734: { towgs84: "-632,438,-609" },
		EPSG_4727: { towgs84: "912,-58,1227" },
		EPSG_4729: { towgs84: "185,165,42" },
		EPSG_4730: { towgs84: "170,42,84" },
		EPSG_4733: { towgs84: "276,-57,149" },
		ESRI_37218: { towgs84: "230,-199,-752" },
		ESRI_37240: { towgs84: "-7,215,225" },
		ESRI_37221: { towgs84: "252,-209,-751" },
		ESRI_4305: { towgs84: "-123,-206,219" },
		ESRI_104139: { towgs84: "-73,-247,227" },
		EPSG_4748: { towgs84: "51,391,-36" },
		EPSG_4219: { towgs84: "-384,664,-48" },
		EPSG_4255: { towgs84: "-333,-222,114" },
		EPSG_4257: { towgs84: "-587.8,519.75,145.76" },
		EPSG_4646: { towgs84: "-963,510,-359" },
		EPSG_6881: { towgs84: "-24,-203,268" },
		EPSG_6882: { towgs84: "-183,-15,273" },
		EPSG_4715: { towgs84: "-104,-129,239" },
		IGNF_RGF93GDD: { towgs84: "0,0,0" },
		IGNF_RGM04GDD: { towgs84: "0,0,0" },
		IGNF_RGSPM06GDD: { towgs84: "0,0,0" },
		IGNF_RGTAAF07GDD: { towgs84: "0,0,0" },
		IGNF_RGFG95GDD: { towgs84: "0,0,0" },
		IGNF_RGNCG: { towgs84: "0,0,0" },
		IGNF_RGPFGDD: { towgs84: "0,0,0" },
		IGNF_ETRS89G: { towgs84: "0,0,0" },
		IGNF_RGR92GDD: { towgs84: "0,0,0" },
		EPSG_4173: { towgs84: "0,0,0" },
		EPSG_4180: { towgs84: "0,0,0" },
		EPSG_4619: { towgs84: "0,0,0" },
		EPSG_4667: { towgs84: "0,0,0" },
		EPSG_4075: { towgs84: "0,0,0" },
		EPSG_6706: { towgs84: "0,0,0" },
		EPSG_7798: { towgs84: "0,0,0" },
		EPSG_4661: { towgs84: "0,0,0" },
		EPSG_4669: { towgs84: "0,0,0" },
		EPSG_8685: { towgs84: "0,0,0" },
		EPSG_4151: { towgs84: "0,0,0" },
		EPSG_9702: { towgs84: "0,0,0" },
		EPSG_4758: { towgs84: "0,0,0" },
		EPSG_4761: { towgs84: "0,0,0" },
		EPSG_4765: { towgs84: "0,0,0" },
		EPSG_8997: { towgs84: "0,0,0" },
		EPSG_4023: { towgs84: "0,0,0" },
		EPSG_4670: { towgs84: "0,0,0" },
		EPSG_4694: { towgs84: "0,0,0" },
		EPSG_4148: { towgs84: "0,0,0" },
		EPSG_4163: { towgs84: "0,0,0" },
		EPSG_4167: { towgs84: "0,0,0" },
		EPSG_4189: { towgs84: "0,0,0" },
		EPSG_4190: { towgs84: "0,0,0" },
		EPSG_4176: { towgs84: "0,0,0" },
		EPSG_4659: { towgs84: "0,0,0" },
		EPSG_3824: { towgs84: "0,0,0" },
		EPSG_3889: { towgs84: "0,0,0" },
		EPSG_4046: { towgs84: "0,0,0" },
		EPSG_4081: { towgs84: "0,0,0" },
		EPSG_4558: { towgs84: "0,0,0" },
		EPSG_4483: { towgs84: "0,0,0" },
		EPSG_5013: { towgs84: "0,0,0" },
		EPSG_5264: { towgs84: "0,0,0" },
		EPSG_5324: { towgs84: "0,0,0" },
		EPSG_5354: { towgs84: "0,0,0" },
		EPSG_5371: { towgs84: "0,0,0" },
		EPSG_5373: { towgs84: "0,0,0" },
		EPSG_5381: { towgs84: "0,0,0" },
		EPSG_5393: { towgs84: "0,0,0" },
		EPSG_5489: { towgs84: "0,0,0" },
		EPSG_5593: { towgs84: "0,0,0" },
		EPSG_6135: { towgs84: "0,0,0" },
		EPSG_6365: { towgs84: "0,0,0" },
		EPSG_5246: { towgs84: "0,0,0" },
		EPSG_7886: { towgs84: "0,0,0" },
		EPSG_8431: { towgs84: "0,0,0" },
		EPSG_8427: { towgs84: "0,0,0" },
		EPSG_8699: { towgs84: "0,0,0" },
		EPSG_8818: { towgs84: "0,0,0" },
		EPSG_4757: { towgs84: "0,0,0" },
		EPSG_9140: { towgs84: "0,0,0" },
		EPSG_8086: { towgs84: "0,0,0" },
		EPSG_4686: { towgs84: "0,0,0" },
		EPSG_4737: { towgs84: "0,0,0" },
		EPSG_4702: { towgs84: "0,0,0" },
		EPSG_4747: { towgs84: "0,0,0" },
		EPSG_4749: { towgs84: "0,0,0" },
		EPSG_4674: { towgs84: "0,0,0" },
		EPSG_4755: { towgs84: "0,0,0" },
		EPSG_4759: { towgs84: "0,0,0" },
		EPSG_4762: { towgs84: "0,0,0" },
		EPSG_4763: { towgs84: "0,0,0" },
		EPSG_4764: { towgs84: "0,0,0" },
		EPSG_4166: { towgs84: "0,0,0" },
		EPSG_4170: { towgs84: "0,0,0" },
		EPSG_5546: { towgs84: "0,0,0" },
		EPSG_7844: { towgs84: "0,0,0" },
		EPSG_4818: { towgs84: "589,76,480" }
	};
	for (var wr in dr) {
		var yr = dr[wr];
		yr.datumName && (dr[yr.datumName] = yr);
	}
	var Dr = {};
	async function mr(A, t) {
		for (var e = [], i = await t.getImageCount(), a = i - 1; a >= 0; a--) {
			var g = await t.getImage(a), s = await g.readRasters(), I = [g.getWidth(), g.getHeight()], r = g.getBoundingBox().map(pr), o = [g.fileDirectory.ModelPixelScale[0], g.fileDirectory.ModelPixelScale[1]].map(pr), n = r[0] + (I[0] - 1) * o[0], B = r[3] - (I[1] - 1) * o[1], C = s[0], E = s[1], h = [];
			for (let A = I[1] - 1; A >= 0; A--) for (let t = I[0] - 1; t >= 0; t--) {
				var Q = A * I[0] + t;
				h.push([-Gr(E[Q]), Gr(C[Q])]);
			}
			e.push({
				del: o,
				lim: I,
				ll: [-n, B],
				cvs: h
			});
		}
		var l = {
			header: { nSubgrids: i },
			subgrids: e
		};
		return Dr[A] = l, l;
	}
	function Sr(A) {
		if (0 === A.length) return null;
		var t = "@" === A[0];
		return t && (A = A.slice(1)), "null" === A ? {
			name: "null",
			mandatory: !t,
			grid: null,
			isNull: !0
		} : {
			name: A,
			mandatory: !t,
			grid: Dr[A] || null,
			isNull: !1
		};
	}
	function pr(A) {
		return A * Math.PI / 180;
	}
	function Gr(A) {
		return A / 3600 * Math.PI / 180;
	}
	function Mr(A, t, e) {
		return String.fromCharCode.apply(null, new Uint8Array(A.buffer.slice(t, e)));
	}
	function Nr(A, t, e, i) {
		for (var a = 176, g = [], s = 0; s < t.nSubgrids; s++) {
			var I = kr(A, a, e), r = br(A, a, I, e, i), o = Math.round(1 + (I.upperLongitude - I.lowerLongitude) / I.longitudeInterval), n = Math.round(1 + (I.upperLatitude - I.lowerLatitude) / I.latitudeInterval);
			g.push({
				ll: [Gr(I.lowerLongitude), Gr(I.lowerLatitude)],
				del: [Gr(I.longitudeInterval), Gr(I.latitudeInterval)],
				lim: [o, n],
				count: I.gridNodeCount,
				cvs: _r(r)
			});
			var B = 16;
			!1 === i && (B = 8), a += 176 + I.gridNodeCount * B;
		}
		return g;
	}
	function _r(A) {
		return A.map(function(A) {
			return [Gr(A.longitudeShift), Gr(A.latitudeShift)];
		});
	}
	function kr(A, t, e) {
		return {
			name: Mr(A, t + 8, t + 16).trim(),
			parent: Mr(A, t + 24, t + 24 + 8).trim(),
			lowerLatitude: A.getFloat64(t + 72, e),
			upperLatitude: A.getFloat64(t + 88, e),
			lowerLongitude: A.getFloat64(t + 104, e),
			upperLongitude: A.getFloat64(t + 120, e),
			latitudeInterval: A.getFloat64(t + 136, e),
			longitudeInterval: A.getFloat64(t + 152, e),
			gridNodeCount: A.getInt32(t + 168, e)
		};
	}
	function br(A, t, e, i, a) {
		var g = t + 176, s = 16;
		!1 === a && (s = 8);
		for (var I = [], r = 0; r < e.gridNodeCount; r++) {
			var o = {
				latitudeShift: A.getFloat32(g + r * s, i),
				longitudeShift: A.getFloat32(g + r * s + 4, i)
			};
			!1 !== a && (o.latitudeAccuracy = A.getFloat32(g + r * s + 8, i), o.longitudeAccuracy = A.getFloat32(g + r * s + 12, i)), I.push(o);
		}
		return I;
	}
	function Fr(A, t) {
		if (!(this instanceof Fr)) return new Fr(A);
		this.forward = null, this.inverse = null, this.init = null, this.name, this.names = null, this.title, t = t || function(A) {
			if (A) throw A;
		};
		var e = function(A) {
			if (!function(A) {
				return "string" == typeof A;
			}(A)) return "projName" in A ? A : tr(A);
			if (function(A) {
				return A in er;
			}(A)) return er[A];
			if (function(A) {
				return 0 !== A.indexOf("+") && -1 !== A.indexOf("[") || "object" == typeof A && !("srsCode" in A);
			}(A)) {
				var t = tr(A);
				if (function(A) {
					var t = bI(A, "authority");
					if (t) {
						var e = bI(t, "epsg");
						return e && ir.indexOf(e) > -1;
					}
				}(t)) return er["EPSG:3857"];
				var e = function(A) {
					var t = bI(A, "extension");
					if (t) return bI(t, "proj4");
				}(t);
				return e ? FI(e) : t;
			}
			return function(A) {
				return "+" === A[0];
			}(A) ? FI(A) : void 0;
		}(A);
		if ("object" == typeof e) {
			var i = Fr.projections.get(e.projName);
			if (i) {
				if (e.datumCode && "none" !== e.datumCode) {
					var a = bI(dr, e.datumCode);
					a && (e.datum_params = e.datum_params || (a.towgs84 ? a.towgs84.split(",") : null), e.ellps = a.ellipse, e.datumName = a.datumName ? a.datumName : e.datumCode);
				}
				e.k0 = e.k0 || 1, e.axis = e.axis || "enu", e.ellps = e.ellps || "wgs84", e.lat1 = e.lat1 || e.lat0;
				var g, s, I, r, o, n, B = function(A, t, e, i, a) {
					if (!A) {
						var g = bI(ur, i);
						g || (g = fr), A = g.a, t = g.b, e = g.rf;
					}
					return e && !t && (t = (1 - 1 / e) * A), (0 === e || Math.abs(A - t) < 1e-10) && (a = !0, t = A), {
						a: A,
						b: t,
						rf: e,
						sphere: a
					};
				}(e.a, e.b, e.rf, e.ellps, e.sphere), C = (g = B.a, s = B.b, B.rf, o = ((I = g * g) - (r = s * s)) / I, n = 0, e.R_A ? (I = (g *= 1 - o * (.16666666666666666 + o * (.04722222222222222 + .022156084656084655 * o))) * g, o = 0) : n = Math.sqrt(o), {
					es: o,
					e: n,
					ep2: (I - r) / r
				}), E = function(A) {
					return void 0 === A ? null : A.split(",").map(Sr);
				}(e.nadgrids), h = e.datum || function(A, t, e, i, a, g, s) {
					var I = {};
					return I.datum_type = void 0 === A || "none" === A ? 5 : 4, t && (I.datum_params = t.map(parseFloat), 0 === I.datum_params[0] && 0 === I.datum_params[1] && 0 === I.datum_params[2] || (I.datum_type = 1), I.datum_params.length > 3 && (0 === I.datum_params[3] && 0 === I.datum_params[4] && 0 === I.datum_params[5] && 0 === I.datum_params[6] || (I.datum_type = 2, I.datum_params[3] *= yI, I.datum_params[4] *= yI, I.datum_params[5] *= yI, I.datum_params[6] = I.datum_params[6] / 1e6 + 1))), s && (I.datum_type = 3, I.grids = s), I.a = e, I.b = i, I.es = a, I.ep2 = g, I;
				}(e.datumCode, e.datum_params, B.a, B.b, C.es, C.ep2, E);
				ar(this, e), ar(this, i), this.a = B.a, this.b = B.b, this.rf = B.rf, this.sphere = B.sphere, this.es = C.es, this.e = C.e, this.ep2 = C.ep2, this.datum = h, "init" in this && "function" == typeof this.init && this.init(), t(null, this);
			} else t("Could not get projection name from: " + A);
		} else t("Could not parse to valid json: " + A);
	}
	function Rr(A, t, e) {
		var i, a, g, s, I = A.x, r = A.y, o = A.z ? A.z : 0;
		if (r < -DI && r > -1.001 * DI) r = -DI;
		else if (r > DI && r < 1.001 * DI) r = DI;
		else {
			if (r < -DI) return {
				x: -1 / 0,
				y: -1 / 0,
				z: A.z
			};
			if (r > DI) return {
				x: 1 / 0,
				y: 1 / 0,
				z: A.z
			};
		}
		return I > Math.PI && (I -= 2 * Math.PI), a = Math.sin(r), s = Math.cos(r), g = a * a, {
			x: ((i = e / Math.sqrt(1 - t * g)) + o) * s * Math.cos(I),
			y: (i + o) * s * Math.sin(I),
			z: (i * (1 - t) + o) * a
		};
	}
	function Lr(A, t, e, i) {
		var a, g, s, I, r, o, n, B, C, E, h, Q, l, c, u, f = A.x, d = A.y, w = A.z ? A.z : 0;
		if (a = Math.sqrt(f * f + d * d), g = Math.sqrt(f * f + d * d + w * w), a / e < 1e-12) {
			if (c = 0, g / e < 1e-12) return u = -i, {
				x: A.x,
				y: A.y,
				z: A.z
			};
		} else c = Math.atan2(d, f);
		s = w / g, B = (I = a / g) * (1 - t) * (r = 1 / Math.sqrt(1 - t * (2 - t) * I * I)), C = s * r, l = 0;
		do
			l++, o = t * (n = e / Math.sqrt(1 - t * C * C)) / (n + (u = a * B + w * C - n * (1 - t * C * C))), Q = (h = s * (r = 1 / Math.sqrt(1 - o * (2 - o) * I * I))) * B - (E = I * (1 - o) * r) * C, B = E, C = h;
		while (Q * Q > 1e-24 && l < 30);
		return {
			x: c,
			y: Math.atan(h / Math.abs(E)),
			z: u
		};
	}
	function Ur(A) {
		return 1 === A || 2 === A;
	}
	function vr(A, t, e) {
		if (null === A.grids || 0 === A.grids.length) return console.log("Grid shift grids not found"), -1;
		var i = {
			x: -e.x,
			y: e.y
		}, a = {
			x: NaN,
			y: NaN
		}, g = [];
		A: for (var s = 0; s < A.grids.length; s++) {
			var I = A.grids[s];
			if (g.push(I.name), I.isNull) {
				a = i;
				break;
			}
			if (null !== I.grid) for (var r = I.grid.subgrids, o = 0, n = r.length; o < n; o++) {
				var B = r[o], C = (Math.abs(B.del[1]) + Math.abs(B.del[0])) / 1e4, E = B.ll[0] - C, h = B.ll[1] - C, Q = B.ll[0] + (B.lim[0] - 1) * B.del[0] + C, l = B.ll[1] + (B.lim[1] - 1) * B.del[1] + C;
				if (!(h > i.y || E > i.x || l < i.y || Q < i.x || (a = xr(i, t, B), isNaN(a.x)))) break A;
			}
			else if (I.mandatory) return console.log("Unable to find mandatory grid '" + I.name + "'"), -1;
		}
		return isNaN(a.x) ? (console.log("Failed to find a grid shift table for location '" + -i.x * SI + " " + i.y * SI + " tried: '" + g + "'"), -1) : (e.x = -a.x, e.y = a.y, 0);
	}
	function xr(A, t, e) {
		var i = {
			x: NaN,
			y: NaN
		};
		if (isNaN(A.x)) return i;
		var a = {
			x: A.x,
			y: A.y
		};
		a.x -= e.ll[0], a.y -= e.ll[1], a.x = Ir(a.x - Math.PI) + Math.PI;
		var g = Yr(a, e);
		if (t) {
			if (isNaN(g.x)) return i;
			g.x = a.x - g.x, g.y = a.y - g.y;
			var s, I, r = 9;
			do {
				if (I = Yr(g, e), isNaN(I.x)) {
					console.log("Inverse grid shift iteration failed, presumably at grid edge.  Using first approximation.");
					break;
				}
				s = {
					x: a.x - (I.x + g.x),
					y: a.y - (I.y + g.y)
				}, g.x += s.x, g.y += s.y;
			} while (r-- && Math.abs(s.x) > 1e-12 && Math.abs(s.y) > 1e-12);
			if (r < 0) return console.log("Inverse grid shift iterator failed to converge."), i;
			i.x = Ir(g.x + e.ll[0]), i.y = g.y + e.ll[1];
		} else isNaN(g.x) || (i.x = A.x + g.x, i.y = A.y + g.y);
		return i;
	}
	function Yr(A, t) {
		var e, i = {
			x: A.x / t.del[0],
			y: A.y / t.del[1]
		}, a = Math.floor(i.x), g = Math.floor(i.y), s = i.x - 1 * a, I = i.y - 1 * g, r = {
			x: NaN,
			y: NaN
		};
		if (a < 0 || a >= t.lim[0]) return r;
		if (g < 0 || g >= t.lim[1]) return r;
		e = g * t.lim[0] + a;
		var o = t.cvs[e][0], n = t.cvs[e][1];
		e++;
		var B = t.cvs[e][0], C = t.cvs[e][1];
		e += t.lim[0];
		var E = t.cvs[e][0], h = t.cvs[e][1];
		e--;
		var Q = t.cvs[e][0], l = t.cvs[e][1], c = s * I, u = s * (1 - I), f = (1 - s) * (1 - I), d = (1 - s) * I;
		return r.x = f * o + u * B + d * Q + c * E, r.y = f * n + u * C + d * l + c * h, r;
	}
	function Kr(A, t, e) {
		var i, a, g, s = e.x, I = e.y, r = e.z || 0, o = {};
		for (g = 0; g < 3; g++) if (!t || 2 !== g || void 0 !== e.z) switch (0 === g ? (i = s, a = -1 !== "ew".indexOf(A.axis[g]) ? "x" : "y") : 1 === g ? (i = I, a = -1 !== "ns".indexOf(A.axis[g]) ? "y" : "x") : (i = r, a = "z"), A.axis[g]) {
			case "e":
			case "n":
				o[a] = i;
				break;
			case "w":
			case "s":
				o[a] = -i;
				break;
			case "u":
				void 0 !== e[a] && (o.z = i);
				break;
			case "d":
				void 0 !== e[a] && (o.z = -i);
				break;
			default: return null;
		}
		return o;
	}
	function qr(A) {
		var t = {
			x: A[0],
			y: A[1]
		};
		return A.length > 2 && (t.z = A[2]), A.length > 3 && (t.m = A[3]), t;
	}
	function Hr(A) {
		if ("function" == typeof Number.isFinite) {
			if (Number.isFinite(A)) return;
			throw new TypeError("coordinates must be finite numbers");
		}
		if ("number" != typeof A || A != A || !isFinite(A)) throw new TypeError("coordinates must be finite numbers");
	}
	function Jr(A, t, e, i) {
		var a, g = void 0 !== (e = Array.isArray(e) ? qr(e) : {
			x: e.x,
			y: e.y,
			z: e.z,
			m: e.m
		}).z;
		if (function(A) {
			Hr(A.x), Hr(A.y);
		}(e), A.datum && t.datum && function(A, t) {
			return (1 === A.datum.datum_type || 2 === A.datum.datum_type || 3 === A.datum.datum_type) && "WGS84" !== t.datumCode || (1 === t.datum.datum_type || 2 === t.datum.datum_type || 3 === t.datum.datum_type) && "WGS84" !== A.datumCode;
		}(A, t) && (e = Jr(A, a = new Fr("WGS84"), e, i), A = a), i && "enu" !== A.axis && (e = Kr(A, !1, e)), "longlat" === A.projName) e = {
			x: e.x * mI,
			y: e.y * mI,
			z: e.z || 0
		};
		else if (A.to_meter && (e = {
			x: e.x * A.to_meter,
			y: e.y * A.to_meter,
			z: e.z || 0
		}), !(e = A.inverse(e))) return;
		if (A.from_greenwich && (e.x += A.from_greenwich), e = function(A, t, e) {
			if (function(A, t) {
				return A.datum_type === t.datum_type && !(A.a !== t.a || Math.abs(A.es - t.es) > 5e-11) && (1 === A.datum_type ? A.datum_params[0] === t.datum_params[0] && A.datum_params[1] === t.datum_params[1] && A.datum_params[2] === t.datum_params[2] : 2 !== A.datum_type || A.datum_params[0] === t.datum_params[0] && A.datum_params[1] === t.datum_params[1] && A.datum_params[2] === t.datum_params[2] && A.datum_params[3] === t.datum_params[3] && A.datum_params[4] === t.datum_params[4] && A.datum_params[5] === t.datum_params[5] && A.datum_params[6] === t.datum_params[6]);
			}(A, t)) return e;
			if (5 === A.datum_type || 5 === t.datum_type) return e;
			var i = A.a, a = A.es;
			if (3 === A.datum_type) {
				if (0 !== vr(A, !1, e)) return;
				i = dI, a = wI;
			}
			var g = t.a, s = t.b, I = t.es;
			return 3 === t.datum_type && (g = dI, s = 6356752.314, I = wI), a !== I || i !== g || Ur(A.datum_type) || Ur(t.datum_type) ? (e = Rr(e, a, i), Ur(A.datum_type) && (e = function(A, t, e) {
				if (1 === t) return {
					x: A.x + e[0],
					y: A.y + e[1],
					z: A.z + e[2]
				};
				if (2 === t) {
					var i = e[0], a = e[1], g = e[2], s = e[3], I = e[4], r = e[5], o = e[6];
					return {
						x: o * (A.x - r * A.y + I * A.z) + i,
						y: o * (r * A.x + A.y - s * A.z) + a,
						z: o * (-I * A.x + s * A.y + A.z) + g
					};
				}
			}(e, A.datum_type, A.datum_params)), Ur(t.datum_type) && (e = function(A, t, e) {
				if (1 === t) return {
					x: A.x - e[0],
					y: A.y - e[1],
					z: A.z - e[2]
				};
				if (2 === t) {
					var i = e[0], a = e[1], g = e[2], s = e[3], I = e[4], r = e[5], o = e[6], n = (A.x - i) / o, B = (A.y - a) / o, C = (A.z - g) / o;
					return {
						x: n + r * B - I * C,
						y: -r * n + B + s * C,
						z: I * n - s * B + C
					};
				}
			}(e, t.datum_type, t.datum_params)), e = Lr(e, I, g, s), 3 !== t.datum_type || 0 === vr(t, !0, e) ? e : void 0) : e;
		}(A.datum, t.datum, e)) return t.from_greenwich && (e = {
			x: e.x - t.from_greenwich,
			y: e.y,
			z: e.z || 0
		}), "longlat" === t.projName ? e = {
			x: e.x * SI,
			y: e.y * SI,
			z: e.z || 0
		} : (e = t.forward(e), t.to_meter && (e = {
			x: e.x / t.to_meter,
			y: e.y / t.to_meter,
			z: e.z || 0
		})), i && "enu" !== t.axis ? Kr(t, !0, e) : (e && !g && delete e.z, e);
	}
	Fr.projections = cr, Fr.projections.start();
	var Pr = Fr("WGS84");
	function Or(A, t, e, i) {
		var a, g, s;
		return Array.isArray(e) ? (a = Jr(A, t, e, i) || {
			x: NaN,
			y: NaN
		}, e.length > 2 ? void 0 !== A.name && "geocent" === A.name || void 0 !== t.name && "geocent" === t.name ? "number" == typeof a.z ? [
			a.x,
			a.y,
			a.z
		].concat(e.slice(3)) : [
			a.x,
			a.y,
			e[2]
		].concat(e.slice(3)) : [a.x, a.y].concat(e.slice(2)) : [a.x, a.y]) : (g = Jr(A, t, e, i), 2 === (s = Object.keys(e)).length || s.forEach(function(i) {
			if (void 0 !== A.name && "geocent" === A.name || void 0 !== t.name && "geocent" === t.name) {
				if ("x" === i || "y" === i || "z" === i) return;
			} else if ("x" === i || "y" === i) return;
			g[i] = e[i];
		}), g);
	}
	function Tr(A) {
		return A instanceof Fr ? A : "object" == typeof A && "oProj" in A ? A.oProj : Fr(A);
	}
	var jr = "AJSAJS", zr = "AFAFAF", Zr = 65, Wr = 73, Vr = 79, Xr = {
		forward: $r,
		inverse: function(A) {
			var t = io(go(A.toUpperCase()));
			return t.lat && t.lon ? [
				t.lon,
				t.lat,
				t.lon,
				t.lat
			] : [
				t.left,
				t.bottom,
				t.right,
				t.top
			];
		},
		toPoint: Ao
	};
	function $r(A, t) {
		return t = t || 5, function(A, t) {
			var e, i, a, g, s, I, r, o, n, B, C, E = "00000" + A.easting, h = "00000" + A.northing;
			return A.zoneNumber + A.zoneLetter + (n = A.easting, B = A.northing, C = ao(A.zoneNumber), e = Math.floor(n / 1e5), i = Math.floor(B / 1e5) % 20, g = jr.charCodeAt(a = C - 1), s = zr.charCodeAt(a), o = !1, (I = g + e - 1) > 90 && (I = I - 90 + Zr - 1, o = !0), (I === Wr || g < Wr && I > Wr || (I > Wr || g < Wr) && o) && I++, (I === Vr || g < Vr && I > Vr || (I > Vr || g < Vr) && o) && ++I === Wr && I++, I > 90 && (I = I - 90 + Zr - 1), (r = s + i) > 86 ? (r = r - 86 + Zr - 1, o = !0) : o = !1, (r === Wr || s < Wr && r > Wr || (r > Wr || s < Wr) && o) && r++, (r === Vr || s < Vr && r > Vr || (r > Vr || s < Vr) && o) && ++r === Wr && r++, r > 86 && (r = r - 86 + Zr - 1), String.fromCharCode(I) + String.fromCharCode(r)) + E.substr(E.length - 5, t) + h.substr(h.length - 5, t);
		}(function(A) {
			var t, e, i, a, g, s, I = A.lat, r = A.lon, o = 6378137, n = .00669438, B = .9996, C = to(I), E = to(r), h = Math.floor((r + 180) / 6) + 1;
			180 === r && (h = 60), I >= 56 && I < 64 && r >= 3 && r < 12 && (h = 32), I >= 72 && I < 84 && (r >= 0 && r < 9 ? h = 31 : r >= 9 && r < 21 ? h = 33 : r >= 21 && r < 33 ? h = 35 : r >= 33 && r < 42 && (h = 37)), s = to(6 * (h - 1) - 180 + 3), t = .006739496752268451, e = o / Math.sqrt(1 - n * Math.sin(C) * Math.sin(C)), i = Math.tan(C) * Math.tan(C), a = t * Math.cos(C) * Math.cos(C);
			var Q, l, c = B * e * ((g = Math.cos(C) * (E - s)) + (1 - i + a) * g * g * g / 6 + (5 - 18 * i + i * i + 72 * a - 58 * t) * g * g * g * g * g / 120) + 5e5, u = B * (o * (.9983242984503243 * C - .002514607064228144 * Math.sin(2 * C) + 2639046602129982e-21 * Math.sin(4 * C) - 3.418046101696858e-9 * Math.sin(6 * C)) + e * Math.tan(C) * (g * g / 2 + (5 - i + 9 * a + 4 * a * a) * g * g * g * g / 24 + (61 - 58 * i + i * i + 600 * a - 2.2240339282485886) * g * g * g * g * g * g / 720));
			return I < 0 && (u += 1e7), {
				northing: Math.round(u),
				easting: Math.round(c),
				zoneNumber: h,
				zoneLetter: (Q = I, l = "Z", 84 >= Q && Q >= 72 ? l = "X" : 72 > Q && Q >= 64 ? l = "W" : 64 > Q && Q >= 56 ? l = "V" : 56 > Q && Q >= 48 ? l = "U" : 48 > Q && Q >= 40 ? l = "T" : 40 > Q && Q >= 32 ? l = "S" : 32 > Q && Q >= 24 ? l = "R" : 24 > Q && Q >= 16 ? l = "Q" : 16 > Q && Q >= 8 ? l = "P" : 8 > Q && Q >= 0 ? l = "N" : 0 > Q && Q >= -8 ? l = "M" : -8 > Q && Q >= -16 ? l = "L" : -16 > Q && Q >= -24 ? l = "K" : -24 > Q && Q >= -32 ? l = "J" : -32 > Q && Q >= -40 ? l = "H" : -40 > Q && Q >= -48 ? l = "G" : -48 > Q && Q >= -56 ? l = "F" : -56 > Q && Q >= -64 ? l = "E" : -64 > Q && Q >= -72 ? l = "D" : -72 > Q && Q >= -80 && (l = "C"), l)
			};
		}({
			lat: A[1],
			lon: A[0]
		}), t);
	}
	function Ao(A) {
		var t = io(go(A.toUpperCase()));
		return t.lat && t.lon ? [t.lon, t.lat] : [(t.left + t.right) / 2, (t.top + t.bottom) / 2];
	}
	function to(A) {
		return A * (Math.PI / 180);
	}
	function eo(A) {
		return A / Math.PI * 180;
	}
	function io(A) {
		var t = A.northing, e = A.easting, i = A.zoneLetter, a = A.zoneNumber;
		if (a < 0 || a > 60) return null;
		var g, s, I, r, o, n, B, C, E, h = .9996, Q = 6378137, l = .00669438, c = (1 - Math.sqrt(.99330562)) / (1 + Math.sqrt(.99330562)), u = e - 5e5, f = t;
		i < "N" && (f -= 1e7), B = 6 * (a - 1) - 180 + 3, g = .006739496752268451, E = (C = f / h / 6367449.145945056) + (3 * c / 2 - 27 * c * c * c / 32) * Math.sin(2 * C) + (21 * c * c / 16 - 55 * c * c * c * c / 32) * Math.sin(4 * C) + 151 * c * c * c / 96 * Math.sin(6 * C), s = Q / Math.sqrt(1 - l * Math.sin(E) * Math.sin(E)), I = Math.tan(E) * Math.tan(E), r = g * Math.cos(E) * Math.cos(E), o = .99330562 * Q / Math.pow(1 - l * Math.sin(E) * Math.sin(E), 1.5), n = u / (s * h);
		var d = E - s * Math.tan(E) / o * (n * n / 2 - (5 + 3 * I + 10 * r - 4 * r * r - 9 * g) * n * n * n * n / 24 + (61 + 90 * I + 298 * r + 45 * I * I - 1.6983531815716497 - 3 * r * r) * n * n * n * n * n * n / 720);
		d = eo(d);
		var w, y = (n - (1 + 2 * I + r) * n * n * n / 6 + (5 - 2 * r + 28 * I - 3 * r * r + 8 * g + 24 * I * I) * n * n * n * n * n / 120) / Math.cos(E);
		if (y = B + eo(y), A.accuracy) {
			var D = io({
				northing: A.northing + A.accuracy,
				easting: A.easting + A.accuracy,
				zoneLetter: A.zoneLetter,
				zoneNumber: A.zoneNumber
			});
			w = {
				top: D.lat,
				right: D.lon,
				bottom: d,
				left: y
			};
		} else w = {
			lat: d,
			lon: y
		};
		return w;
	}
	function ao(A) {
		var t = A % 6;
		return 0 === t && (t = 6), t;
	}
	function go(A) {
		if (A && 0 === A.length) throw "MGRSPoint coverting from nothing";
		for (var t, e = A.length, i = null, a = "", g = 0; !/[A-Z]/.test(t = A.charAt(g));) {
			if (g >= 2) throw "MGRSPoint bad conversion from: " + A;
			a += t, g++;
		}
		var s = parseInt(a, 10);
		if (0 === g || g + 3 > e) throw "MGRSPoint bad conversion from: " + A;
		var I = A.charAt(g++);
		if (I <= "A" || "B" === I || "Y" === I || I >= "Z" || "I" === I || "O" === I) throw "MGRSPoint zone letter " + I + " not handled: " + A;
		i = A.substring(g, g += 2);
		for (var r = ao(s), o = function(A, t) {
			for (var e = jr.charCodeAt(t - 1), i = 1e5, a = !1; e !== A.charCodeAt(0);) {
				if (++e === Wr && e++, e === Vr && e++, e > 90) {
					if (a) throw "Bad character: " + A;
					e = Zr, a = !0;
				}
				i += 1e5;
			}
			return i;
		}(i.charAt(0), r), n = function(A, t) {
			if (A > "V") throw "MGRSPoint given invalid Northing " + A;
			for (var e = zr.charCodeAt(t - 1), i = 0, a = !1; e !== A.charCodeAt(0);) {
				if (++e === Wr && e++, e === Vr && e++, e > 86) {
					if (a) throw "Bad character: " + A;
					e = Zr, a = !0;
				}
				i += 1e5;
			}
			return i;
		}(i.charAt(1), r); n < so(I);) n += 2e6;
		var B = e - g;
		if (B % 2 != 0) throw "MGRSPoint has to have an even number \nof digits after the zone letter and two 100km letters - front \nhalf for easting meters, second half for \nnorthing meters" + A;
		var C, E, h, Q = B / 2, l = 0, c = 0;
		return Q > 0 && (C = 1e5 / Math.pow(10, Q), E = A.substring(g, g + Q), l = parseFloat(E) * C, h = A.substring(g + Q), c = parseFloat(h) * C), {
			easting: l + o,
			northing: c + n,
			zoneLetter: I,
			zoneNumber: s,
			accuracy: C
		};
	}
	function so(A) {
		var t;
		switch (A) {
			case "C":
				t = 11e5;
				break;
			case "D":
				t = 2e6;
				break;
			case "E":
				t = 28e5;
				break;
			case "F":
				t = 37e5;
				break;
			case "G":
				t = 46e5;
				break;
			case "H":
				t = 55e5;
				break;
			case "J":
				t = 64e5;
				break;
			case "K":
				t = 73e5;
				break;
			case "L":
				t = 82e5;
				break;
			case "M":
				t = 91e5;
				break;
			case "N":
				t = 0;
				break;
			case "P":
				t = 8e5;
				break;
			case "Q":
				t = 17e5;
				break;
			case "R":
				t = 26e5;
				break;
			case "S":
				t = 35e5;
				break;
			case "T":
				t = 44e5;
				break;
			case "U":
				t = 53e5;
				break;
			case "V":
				t = 62e5;
				break;
			case "W":
				t = 7e6;
				break;
			case "X":
				t = 79e5;
				break;
			default: t = -1;
		}
		if (t >= 0) return t;
		throw "Invalid zone letter: " + A;
	}
	function Io(A, t, e) {
		if (!(this instanceof Io)) return new Io(A, t, e);
		if (Array.isArray(A)) this.x = A[0], this.y = A[1], this.z = A[2] || 0;
		else if ("object" == typeof A) this.x = A.x, this.y = A.y, this.z = A.z || 0;
		else if ("string" == typeof A && void 0 === t) {
			var i = A.split(",");
			this.x = parseFloat(i[0]), this.y = parseFloat(i[1]), this.z = parseFloat(i[2]) || 0;
		} else this.x = A, this.y = t, this.z = e || 0;
		console.warn("proj4.Point will be removed in version 3, use proj4.toPoint");
	}
	Io.fromMGRS = function(A) {
		return new Io(Ao(A));
	}, Io.prototype.toMGRS = function(A) {
		return $r([this.x, this.y], A);
	};
	var ro = .046875, oo = .01953125, no = .01068115234375;
	function Bo(A) {
		var t = [];
		t[0] = 1 - A * (.25 + A * (ro + A * (oo + A * no))), t[1] = A * (.75 - A * (ro + A * (oo + A * no)));
		var e = A * A;
		return t[2] = e * (.46875 - A * (.013020833333333334 + .007120768229166667 * A)), e *= A, t[3] = e * (.3645833333333333 - .005696614583333333 * A), t[4] = e * A * .3076171875, t;
	}
	function Co(A, t, e, i) {
		return e *= t, t *= t, i[0] * A - e * (i[1] + t * (i[2] + t * (i[3] + t * i[4])));
	}
	function Eo(A, t, e) {
		for (var i = 1 / (1 - t), a = A, g = 20; g; --g) {
			var s = Math.sin(a), I = 1 - t * s * s;
			if (a -= I = (Co(a, s, Math.cos(a), e) - A) * (I * Math.sqrt(I)) * i, Math.abs(I) < 1e-10) return a;
		}
		return a;
	}
	var ho = {
		init: function() {
			this.x0 = void 0 !== this.x0 ? this.x0 : 0, this.y0 = void 0 !== this.y0 ? this.y0 : 0, this.long0 = void 0 !== this.long0 ? this.long0 : 0, this.lat0 = void 0 !== this.lat0 ? this.lat0 : 0, this.es && (this.en = Bo(this.es), this.ml0 = Co(this.lat0, Math.sin(this.lat0), Math.cos(this.lat0), this.en));
		},
		forward: function(A) {
			var t, e, i, a = A.x, g = A.y, s = Ir(a - this.long0, this.over), I = Math.sin(g), r = Math.cos(g);
			if (this.es) {
				var o = r * s, n = Math.pow(o, 2), B = this.ep2 * Math.pow(r, 2), C = Math.pow(B, 2), E = Math.pow(Math.abs(r) > 1e-10 ? Math.tan(g) : 0, 2), h = Math.pow(E, 2);
				t = 1 - this.es * Math.pow(I, 2), o /= Math.sqrt(t);
				var Q = Co(g, I, r, this.en);
				e = this.a * (this.k0 * o * (1 + n / 6 * (1 - E + B + n / 20 * (5 - 18 * E + h + 14 * B - 58 * E * B + n / 42 * (61 + 179 * h - h * E - 479 * E))))) + this.x0, i = this.a * (this.k0 * (Q - this.ml0 + I * s * o / 2 * (1 + n / 12 * (5 - E + 9 * B + 4 * C + n / 30 * (61 + h - 58 * E + 270 * B - 330 * E * B + n / 56 * (1385 + 543 * h - h * E - 3111 * E)))))) + this.y0;
			} else {
				var l = r * Math.sin(s);
				if (Math.abs(Math.abs(l) - 1) < 1e-10) return 93;
				if (e = .5 * this.a * this.k0 * Math.log((1 + l) / (1 - l)) + this.x0, i = r * Math.cos(s) / Math.sqrt(1 - Math.pow(l, 2)), (l = Math.abs(i)) >= 1) {
					if (l - 1 > 1e-10) return 93;
					i = 0;
				} else i = Math.acos(i);
				g < 0 && (i = -i), i = this.a * this.k0 * (i - this.lat0) + this.y0;
			}
			return A.x = e, A.y = i, A;
		},
		inverse: function(A) {
			var t, e, i, a, g = (A.x - this.x0) * (1 / this.a), s = (A.y - this.y0) * (1 / this.a);
			if (this.es) if (e = Eo(t = this.ml0 + s / this.k0, this.es, this.en), Math.abs(e) < DI) {
				var I = Math.sin(e), r = Math.cos(e), o = Math.abs(r) > 1e-10 ? Math.tan(e) : 0, n = this.ep2 * Math.pow(r, 2), B = Math.pow(n, 2), C = Math.pow(o, 2), E = Math.pow(C, 2);
				t = 1 - this.es * Math.pow(I, 2);
				var h = g * Math.sqrt(t) / this.k0, Q = Math.pow(h, 2);
				i = e - (t *= o) * Q / (1 - this.es) * .5 * (1 - Q / 12 * (5 + 3 * C - 9 * n * C + n - 4 * B - Q / 30 * (61 + 90 * C - 252 * n * C + 45 * E + 46 * n - Q / 56 * (1385 + 3633 * C + 4095 * E + 1574 * E * C)))), a = Ir(this.long0 + h * (1 - Q / 6 * (1 + 2 * C + n - Q / 20 * (5 + 28 * C + 24 * E + 8 * n * C + 6 * n - Q / 42 * (61 + 662 * C + 1320 * E + 720 * E * C)))) / r, this.over);
			} else i = DI * sr(s), a = 0;
			else {
				var l = Math.exp(g / this.k0), c = .5 * (l - 1 / l), u = this.lat0 + s / this.k0, f = Math.cos(u);
				t = Math.sqrt((1 - Math.pow(f, 2)) / (1 + Math.pow(c, 2))), i = Math.asin(t), s < 0 && (i = -i), a = 0 === c && 0 === f ? 0 : Ir(Math.atan2(c, f) + this.long0, this.over);
			}
			return A.x = a, A.y = i, A;
		},
		names: ["Fast_Transverse_Mercator", "Fast Transverse Mercator"]
	};
	function Qo(A) {
		var t = Math.exp(A);
		return (t - 1 / t) / 2;
	}
	function lo(A, t) {
		A = Math.abs(A), t = Math.abs(t);
		var e = Math.max(A, t), i = Math.min(A, t) / (e || 1);
		return e * Math.sqrt(1 + Math.pow(i, 2));
	}
	function co(A, t) {
		for (var e, i = 2 * Math.cos(2 * t), a = A.length - 1, g = A[a], s = 0; --a >= 0;) e = i * g - s + A[a], s = g, g = e;
		return t + e * Math.sin(2 * t);
	}
	function uo(A, t, e) {
		for (var i, a, g = Math.sin(t), s = Math.cos(t), I = Qo(e), r = function(A) {
			var t = Math.exp(A);
			return (t + 1 / t) / 2;
		}(e), o = 2 * s * r, n = -2 * g * I, B = A.length - 1, C = A[B], E = 0, h = 0, Q = 0; --B >= 0;) i = h, a = E, C = o * (h = C) - i - n * (E = Q) + A[B], Q = n * h - a + o * E;
		return [(o = g * r) * C - (n = s * I) * Q, o * Q + n * C];
	}
	var fo = {
		init: function() {
			if (!this.approx && (isNaN(this.es) || this.es <= 0)) throw new Error("Incorrect elliptical usage. Try using the +approx option in the proj string, or PROJECTION[\"Fast_Transverse_Mercator\"] in the WKT.");
			this.approx && (ho.init.apply(this), this.forward = ho.forward, this.inverse = ho.inverse), this.x0 = void 0 !== this.x0 ? this.x0 : 0, this.y0 = void 0 !== this.y0 ? this.y0 : 0, this.long0 = void 0 !== this.long0 ? this.long0 : 0, this.lat0 = void 0 !== this.lat0 ? this.lat0 : 0, this.cgb = [], this.cbg = [], this.utg = [], this.gtu = [];
			var A = this.es / (1 + Math.sqrt(1 - this.es)), t = A / (2 - A), e = t;
			this.cgb[0] = t * (2 + t * (-2 / 3 + t * (t * (116 / 45 + t * (26 / 45 + t * (-2854 / 675))) - 2))), this.cbg[0] = t * (t * (2 / 3 + t * (4 / 3 + t * (-82 / 45 + t * (32 / 45 + t * (4642 / 4725))))) - 2), e *= t, this.cgb[1] = e * (7 / 3 + t * (t * (-227 / 45 + t * (2704 / 315 + t * (2323 / 945))) - 1.6)), this.cbg[1] = e * (5 / 3 + t * (-16 / 15 + t * (-13 / 9 + t * (904 / 315 + t * (-1522 / 945))))), e *= t, this.cgb[2] = e * (56 / 15 + t * (-136 / 35 + t * (-1262 / 105 + t * (73814 / 2835)))), this.cbg[2] = e * (-26 / 15 + t * (34 / 21 + t * (1.6 + t * (-12686 / 2835)))), e *= t, this.cgb[3] = e * (4279 / 630 + t * (-332 / 35 + t * (-399572 / 14175))), this.cbg[3] = e * (1237 / 630 + t * (t * (-24832 / 14175) - 2.4)), e *= t, this.cgb[4] = e * (4174 / 315 + t * (-144838 / 6237)), this.cbg[4] = e * (-734 / 315 + t * (109598 / 31185)), e *= t, this.cgb[5] = e * (601676 / 22275), this.cbg[5] = e * (444337 / 155925), e = Math.pow(t, 2), this.Qn = this.k0 / (1 + t) * (1 + e * (1 / 4 + e * (1 / 64 + e / 256))), this.utg[0] = t * (t * (2 / 3 + t * (-37 / 96 + t * (1 / 360 + t * (81 / 512 + t * (-96199 / 604800))))) - .5), this.gtu[0] = t * (.5 + t * (-2 / 3 + t * (5 / 16 + t * (41 / 180 + t * (-127 / 288 + t * (7891 / 37800)))))), this.utg[1] = e * (-1 / 48 + t * (-1 / 15 + t * (437 / 1440 + t * (-46 / 105 + t * (1118711 / 3870720))))), this.gtu[1] = e * (13 / 48 + t * (t * (557 / 1440 + t * (281 / 630 + t * (-1983433 / 1935360))) - .6)), e *= t, this.utg[2] = e * (-17 / 480 + t * (37 / 840 + t * (209 / 4480 + t * (-5569 / 90720)))), this.gtu[2] = e * (61 / 240 + t * (-103 / 140 + t * (15061 / 26880 + t * (167603 / 181440)))), e *= t, this.utg[3] = e * (-4397 / 161280 + t * (11 / 504 + t * (830251 / 7257600))), this.gtu[3] = e * (49561 / 161280 + t * (-179 / 168 + t * (6601661 / 7257600))), e *= t, this.utg[4] = e * (-4583 / 161280 + t * (108847 / 3991680)), this.gtu[4] = e * (34729 / 80640 + t * (-3418889 / 1995840)), e *= t, this.utg[5] = e * (-20648693 / 638668800), this.gtu[5] = .6650675310896665 * e;
			var i = co(this.cbg, this.lat0);
			this.Zb = -this.Qn * (i + function(A, t) {
				for (var e, i = 2 * Math.cos(t), a = A.length - 1, g = A[a], s = 0; --a >= 0;) e = i * g - s + A[a], s = g, g = e;
				return Math.sin(t) * e;
			}(this.gtu, 2 * i));
		},
		forward: function(A) {
			var t = Ir(A.x - this.long0, this.over), e = A.y;
			e = co(this.cbg, e);
			var i = Math.sin(e), a = Math.cos(e), g = Math.sin(t), s = Math.cos(t);
			e = Math.atan2(i, s * a), t = Math.atan2(g * a, lo(i, a * s)), t = function(A) {
				var t = Math.abs(A);
				return t = function(A) {
					var t = 1 + A, e = t - 1;
					return 0 === e ? A : A * Math.log(t) / e;
				}(t * (1 + t / (lo(1, t) + 1))), A < 0 ? -t : t;
			}(Math.tan(t));
			var I, r, o = uo(this.gtu, 2 * e, 2 * t);
			return e += o[0], t += o[1], Math.abs(t) <= 2.623395162778 ? (I = this.a * (this.Qn * t) + this.x0, r = this.a * (this.Qn * e + this.Zb) + this.y0) : (I = 1 / 0, r = 1 / 0), A.x = I, A.y = r, A;
		},
		inverse: function(A) {
			var t, e, i = (A.x - this.x0) * (1 / this.a), a = (A.y - this.y0) * (1 / this.a);
			if (a = (a - this.Zb) / this.Qn, i /= this.Qn, Math.abs(i) <= 2.623395162778) {
				var g = uo(this.utg, 2 * a, 2 * i);
				a += g[0], i += g[1], i = Math.atan(Qo(i));
				var s = Math.sin(a), I = Math.cos(a), r = Math.sin(i), o = Math.cos(i);
				a = Math.atan2(s * o, lo(r, o * I)), t = Ir((i = Math.atan2(r, o * I)) + this.long0, this.over), e = co(this.cgb, a);
			} else t = 1 / 0, e = 1 / 0;
			return A.x = t, A.y = e, A;
		},
		names: [
			"Extended_Transverse_Mercator",
			"Extended Transverse Mercator",
			"etmerc",
			"Transverse_Mercator",
			"Transverse Mercator",
			"Gauss Kruger",
			"Gauss_Kruger",
			"tmerc"
		]
	}, wo = {
		init: function() {
			var A = function(A, t) {
				if (void 0 === A) {
					if ((A = Math.floor(30 * (Ir(t) + Math.PI) / Math.PI) + 1) < 0) return 0;
					if (A > 60) return 60;
				}
				return A;
			}(this.zone, this.long0);
			if (void 0 === A) throw new Error("unknown utm zone");
			this.lat0 = 0, this.long0 = (6 * Math.abs(A) - 183) * mI, this.x0 = 5e5, this.y0 = this.utmSouth ? 1e7 : 0, this.k0 = .9996, fo.init.apply(this), this.forward = fo.forward, this.inverse = fo.inverse;
		},
		names: ["Universal Transverse Mercator System", "utm"],
		dependsOn: "etmerc"
	};
	function yo(A, t) {
		return Math.pow((1 - A) / (1 + A), t);
	}
	var Do = {
		init: function() {
			var A = Math.sin(this.lat0), t = Math.cos(this.lat0);
			t *= t, this.rc = Math.sqrt(1 - this.es) / (1 - this.es * A * A), this.C = Math.sqrt(1 + this.es * t * t / (1 - this.es)), this.phic0 = Math.asin(A / this.C), this.ratexp = .5 * this.C * this.e, this.K = Math.tan(.5 * this.phic0 + pI) / (Math.pow(Math.tan(.5 * this.lat0 + pI), this.C) * yo(this.e * A, this.ratexp));
		},
		forward: function(A) {
			var t = A.x, e = A.y;
			return A.y = 2 * Math.atan(this.K * Math.pow(Math.tan(.5 * e + pI), this.C) * yo(this.e * Math.sin(e), this.ratexp)) - DI, A.x = this.C * t, A;
		},
		inverse: function(A) {
			for (var t = A.x / this.C, e = A.y, i = Math.pow(Math.tan(.5 * e + pI) / this.K, 1 / this.C), a = 20; a > 0 && (e = 2 * Math.atan(i * yo(this.e * Math.sin(A.y), -.5 * this.e)) - DI, !(Math.abs(e - A.y) < 1e-14)); --a) A.y = e;
			return a ? (A.x = t, A.y = e, A) : null;
		},
		names: ["gauss"]
	}, mo = {
		init: function() {
			Do.init.apply(this), this.rc && (this.sinc0 = Math.sin(this.phic0), this.cosc0 = Math.cos(this.phic0), this.R2 = 2 * this.rc, this.title || (this.title = "Oblique Stereographic Alternative"));
		},
		forward: function(A) {
			var t, e, i, a;
			return A.x = Ir(A.x - this.long0, this.over), Do.forward.apply(this, [A]), t = Math.sin(A.y), e = Math.cos(A.y), i = Math.cos(A.x), a = this.k0 * this.R2 / (1 + this.sinc0 * t + this.cosc0 * e * i), A.x = a * e * Math.sin(A.x), A.y = a * (this.cosc0 * t - this.sinc0 * e * i), A.x = this.a * A.x + this.x0, A.y = this.a * A.y + this.y0, A;
		},
		inverse: function(A) {
			var t, e, i, a, g;
			if (A.x = (A.x - this.x0) / this.a, A.y = (A.y - this.y0) / this.a, A.x /= this.k0, A.y /= this.k0, g = lo(A.x, A.y)) {
				var s = 2 * Math.atan2(g, this.R2);
				t = Math.sin(s), e = Math.cos(s), a = Math.asin(e * this.sinc0 + A.y * t * this.cosc0 / g), i = Math.atan2(A.x * t, g * this.cosc0 * e - A.y * this.sinc0 * t);
			} else a = this.phic0, i = 0;
			return A.x = i, A.y = a, Do.inverse.apply(this, [A]), A.x = Ir(A.x + this.long0, this.over), A;
		},
		names: [
			"Stereographic_North_Pole",
			"Oblique_Stereographic",
			"sterea",
			"Oblique Stereographic Alternative",
			"Double_Stereographic"
		]
	};
	function So(A, t, e) {
		return t *= e, Math.tan(.5 * (DI + A)) * Math.pow((1 - t) / (1 + t), .5 * e);
	}
	var po = {
		init: function() {
			this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, this.lat0 = this.lat0 || 0, this.long0 = this.long0 || 0, this.coslat0 = Math.cos(this.lat0), this.sinlat0 = Math.sin(this.lat0), this.sphere ? 1 === this.k0 && !isNaN(this.lat_ts) && Math.abs(this.coslat0) <= 1e-10 && (this.k0 = .5 * (1 + sr(this.lat0) * Math.sin(this.lat_ts))) : (Math.abs(this.coslat0) <= 1e-10 && (this.lat0 > 0 ? this.con = 1 : this.con = -1), this.cons = Math.sqrt(Math.pow(1 + this.e, 1 + this.e) * Math.pow(1 - this.e, 1 - this.e)), 1 === this.k0 && !isNaN(this.lat_ts) && Math.abs(this.coslat0) <= 1e-10 && Math.abs(Math.cos(this.lat_ts)) > 1e-10 && (this.k0 = .5 * this.cons * gr(this.e, Math.sin(this.lat_ts), Math.cos(this.lat_ts)) / rr(this.e, this.con * this.lat_ts, this.con * Math.sin(this.lat_ts))), this.ms1 = gr(this.e, this.sinlat0, this.coslat0), this.X0 = 2 * Math.atan(So(this.lat0, this.sinlat0, this.e)) - DI, this.cosX0 = Math.cos(this.X0), this.sinX0 = Math.sin(this.X0));
		},
		forward: function(A) {
			var t, e, i, a, g, s, I = A.x, r = A.y, o = Math.sin(r), n = Math.cos(r), B = Ir(I - this.long0, this.over);
			return Math.abs(Math.abs(I - this.long0) - Math.PI) <= 1e-10 && Math.abs(r + this.lat0) <= 1e-10 ? (A.x = NaN, A.y = NaN, A) : this.sphere ? (t = 2 * this.k0 / (1 + this.sinlat0 * o + this.coslat0 * n * Math.cos(B)), A.x = this.a * t * n * Math.sin(B) + this.x0, A.y = this.a * t * (this.coslat0 * o - this.sinlat0 * n * Math.cos(B)) + this.y0, A) : (e = 2 * Math.atan(So(r, o, this.e)) - DI, a = Math.cos(e), i = Math.sin(e), Math.abs(this.coslat0) <= 1e-10 ? (g = rr(this.e, r * this.con, this.con * o), s = 2 * this.a * this.k0 * g / this.cons, A.x = this.x0 + s * Math.sin(I - this.long0), A.y = this.y0 - this.con * s * Math.cos(I - this.long0), A) : (Math.abs(this.sinlat0) < 1e-10 ? (t = 2 * this.a * this.k0 / (1 + a * Math.cos(B)), A.y = t * i) : (t = 2 * this.a * this.k0 * this.ms1 / (this.cosX0 * (1 + this.sinX0 * i + this.cosX0 * a * Math.cos(B))), A.y = t * (this.cosX0 * i - this.sinX0 * a * Math.cos(B)) + this.y0), A.x = t * a * Math.sin(B) + this.x0, A));
		},
		inverse: function(A) {
			var t, e, i, a, g;
			A.x -= this.x0, A.y -= this.y0;
			var s = Math.sqrt(A.x * A.x + A.y * A.y);
			if (this.sphere) {
				var I = 2 * Math.atan(s / (2 * this.a * this.k0));
				return t = this.long0, e = this.lat0, s <= 1e-10 ? (A.x = t, A.y = e, A) : (e = Math.asin(Math.cos(I) * this.sinlat0 + A.y * Math.sin(I) * this.coslat0 / s), t = Math.abs(this.coslat0) < 1e-10 ? this.lat0 > 0 ? Ir(this.long0 + Math.atan2(A.x, -1 * A.y), this.over) : Ir(this.long0 + Math.atan2(A.x, A.y), this.over) : Ir(this.long0 + Math.atan2(A.x * Math.sin(I), s * this.coslat0 * Math.cos(I) - A.y * this.sinlat0 * Math.sin(I)), this.over), A.x = t, A.y = e, A);
			}
			if (Math.abs(this.coslat0) <= 1e-10) {
				if (s <= 1e-10) return e = this.lat0, t = this.long0, A.x = t, A.y = e, A;
				A.x *= this.con, A.y *= this.con, i = s * this.cons / (2 * this.a * this.k0), e = this.con * or(this.e, i), t = this.con * Ir(this.con * this.long0 + Math.atan2(A.x, -1 * A.y), this.over);
			} else a = 2 * Math.atan(s * this.cosX0 / (2 * this.a * this.k0 * this.ms1)), t = this.long0, s <= 1e-10 ? g = this.X0 : (g = Math.asin(Math.cos(a) * this.sinX0 + A.y * Math.sin(a) * this.cosX0 / s), t = Ir(this.long0 + Math.atan2(A.x * Math.sin(a), s * this.cosX0 * Math.cos(a) - A.y * this.sinX0 * Math.sin(a)), this.over)), e = -1 * or(this.e, Math.tan(.5 * (DI + g)));
			return A.x = t, A.y = e, A;
		},
		names: [
			"stere",
			"Stereographic_South_Pole",
			"Polar_Stereographic_variant_A",
			"Polar_Stereographic_variant_B",
			"Polar_Stereographic"
		],
		ssfn_: So
	}, Go = {
		init: function() {
			var A = this.lat0;
			this.lambda0 = this.long0;
			var t = Math.sin(A), e = this.a, i = 1 / this.rf, a = 2 * i - Math.pow(i, 2), g = this.e = Math.sqrt(a);
			this.R = this.k0 * e * Math.sqrt(1 - a) / (1 - a * Math.pow(t, 2)), this.alpha = Math.sqrt(1 + a / (1 - a) * Math.pow(Math.cos(A), 4)), this.b0 = Math.asin(t / this.alpha);
			var s = Math.log(Math.tan(Math.PI / 4 + this.b0 / 2)), I = Math.log(Math.tan(Math.PI / 4 + A / 2)), r = Math.log((1 + g * t) / (1 - g * t));
			this.K = s - this.alpha * I + this.alpha * g / 2 * r;
		},
		forward: function(A) {
			var t = Math.log(Math.tan(Math.PI / 4 - A.y / 2)), e = this.e / 2 * Math.log((1 + this.e * Math.sin(A.y)) / (1 - this.e * Math.sin(A.y))), i = -this.alpha * (t + e) + this.K, a = 2 * (Math.atan(Math.exp(i)) - Math.PI / 4), g = this.alpha * (A.x - this.lambda0), s = Math.atan(Math.sin(g) / (Math.sin(this.b0) * Math.tan(a) + Math.cos(this.b0) * Math.cos(g))), I = Math.asin(Math.cos(this.b0) * Math.sin(a) - Math.sin(this.b0) * Math.cos(a) * Math.cos(g));
			return A.y = this.R / 2 * Math.log((1 + Math.sin(I)) / (1 - Math.sin(I))) + this.y0, A.x = this.R * s + this.x0, A;
		},
		inverse: function(A) {
			for (var t = A.x - this.x0, e = A.y - this.y0, i = t / this.R, a = 2 * (Math.atan(Math.exp(e / this.R)) - Math.PI / 4), g = Math.asin(Math.cos(this.b0) * Math.sin(a) + Math.sin(this.b0) * Math.cos(a) * Math.cos(i)), s = Math.atan(Math.sin(i) / (Math.cos(this.b0) * Math.cos(i) - Math.sin(this.b0) * Math.tan(a))), I = this.lambda0 + s / this.alpha, r = 0, o = g, n = -1e3, B = 0; Math.abs(o - n) > 1e-7;) {
				if (++B > 20) return;
				r = 1 / this.alpha * (Math.log(Math.tan(Math.PI / 4 + g / 2)) - this.K) + this.e * Math.log(Math.tan(Math.PI / 4 + Math.asin(this.e * Math.sin(o)) / 2)), n = o, o = 2 * Math.atan(Math.exp(r)) - Math.PI / 2;
			}
			return A.x = I, A.y = o, A;
		},
		names: ["somerc"]
	}, Mo = 1e-7, No = {
		init: function() {
			var A, t, e, i, a, g, s, I, r, o, n, B, C, E, h = 0, Q = 0, l = 0, c = 0, u = 0, f = 0, d = 0;
			this.no_off = (C = [
				"Hotine_Oblique_Mercator",
				"Hotine_Oblique_Mercator_variant_A",
				"Hotine_Oblique_Mercator_Azimuth_Natural_Origin"
			], E = "object" == typeof (B = this).projName ? Object.keys(B.projName)[0] : B.projName, "no_uoff" in B || "no_off" in B || -1 !== C.indexOf(E) || -1 !== C.indexOf(lr(E))), this.no_rot = "no_rot" in this;
			var w = !1;
			"alpha" in this && (w = !0);
			var y = !1;
			if ("rectified_grid_angle" in this && (y = !0), w && (d = this.alpha), y && (h = this.rectified_grid_angle), w || y) Q = this.longc;
			else if (l = this.long1, u = this.lat1, c = this.long2, f = this.lat2, Math.abs(u - f) <= Mo || (A = Math.abs(u)) <= Mo || Math.abs(A - DI) <= Mo || Math.abs(Math.abs(this.lat0) - DI) <= Mo || Math.abs(Math.abs(f) - DI) <= Mo) throw new Error();
			var D = 1 - this.es;
			t = Math.sqrt(D), Math.abs(this.lat0) > 1e-10 ? (I = Math.sin(this.lat0), e = Math.cos(this.lat0), A = 1 - this.es * I * I, this.B = e * e, this.B = Math.sqrt(1 + this.es * this.B * this.B / D), this.A = this.B * this.k0 * t / A, (a = (i = this.B * t / (e * Math.sqrt(A))) * i - 1) <= 0 ? a = 0 : (a = Math.sqrt(a), this.lat0 < 0 && (a = -a)), this.E = a += i, this.E *= Math.pow(rr(this.e, this.lat0, I), this.B)) : (this.B = 1 / t, this.A = this.k0, this.E = i = a = 1), w || y ? (w ? (n = Math.asin(Math.sin(d) / i), y || (h = d)) : (n = h, d = Math.asin(i * Math.sin(n))), this.lam0 = Q - Math.asin(.5 * (a - 1 / a) * Math.tan(n)) / this.B) : (g = Math.pow(rr(this.e, u, Math.sin(u)), this.B), s = Math.pow(rr(this.e, f, Math.sin(f)), this.B), a = this.E / g, r = (s - g) / (s + g), o = ((o = this.E * this.E) - s * g) / (o + s * g), (A = l - c) < -Math.PI ? c -= GI : A > Math.PI && (c += GI), this.lam0 = Ir(.5 * (l + c) - Math.atan(o * Math.tan(.5 * this.B * (l - c)) / r) / this.B, this.over), n = Math.atan(2 * Math.sin(this.B * Ir(l - this.lam0, this.over)) / (a - 1 / a)), h = d = Math.asin(i * Math.sin(n))), this.singam = Math.sin(n), this.cosgam = Math.cos(n), this.sinrot = Math.sin(h), this.cosrot = Math.cos(h), this.rB = 1 / this.B, this.ArB = this.A * this.rB, this.BrA = 1 / this.ArB, this.no_off ? this.u_0 = 0 : (this.u_0 = Math.abs(this.ArB * Math.atan(Math.sqrt(i * i - 1) / Math.cos(d))), this.lat0 < 0 && (this.u_0 = -this.u_0)), a = .5 * n, this.v_pole_n = this.ArB * Math.log(Math.tan(pI - a)), this.v_pole_s = this.ArB * Math.log(Math.tan(pI + a));
		},
		forward: function(A) {
			var t, e, i, a, g, s, I, r, o = {};
			if (A.x = A.x - this.lam0, Math.abs(Math.abs(A.y) - DI) > 1e-10) {
				if (t = .5 * ((g = this.E / Math.pow(rr(this.e, A.y, Math.sin(A.y)), this.B)) - (s = 1 / g)), e = .5 * (g + s), a = Math.sin(this.B * A.x), i = (t * this.singam - a * this.cosgam) / e, Math.abs(Math.abs(i) - 1) < 1e-10) throw new Error();
				r = .5 * this.ArB * Math.log((1 - i) / (1 + i)), s = Math.cos(this.B * A.x), I = Math.abs(s) < Mo ? this.A * A.x : this.ArB * Math.atan2(t * this.cosgam + a * this.singam, s);
			} else r = A.y > 0 ? this.v_pole_n : this.v_pole_s, I = this.ArB * A.y;
			return this.no_rot ? (o.x = I, o.y = r) : (I -= this.u_0, o.x = r * this.cosrot + I * this.sinrot, o.y = I * this.cosrot - r * this.sinrot), o.x = this.a * o.x + this.x0, o.y = this.a * o.y + this.y0, o;
		},
		inverse: function(A) {
			var t, e, i, a, g, s, I, r = {};
			if (A.x = (A.x - this.x0) * (1 / this.a), A.y = (A.y - this.y0) * (1 / this.a), this.no_rot ? (e = A.y, t = A.x) : (e = A.x * this.cosrot - A.y * this.sinrot, t = A.y * this.cosrot + A.x * this.sinrot + this.u_0), a = .5 * ((i = Math.exp(-this.BrA * e)) - 1 / i), g = .5 * (i + 1 / i), I = ((s = Math.sin(this.BrA * t)) * this.cosgam + a * this.singam) / g, Math.abs(Math.abs(I) - 1) < 1e-10) r.x = 0, r.y = I < 0 ? -DI : DI;
			else {
				if (r.y = this.E / Math.sqrt((1 + I) / (1 - I)), r.y = or(this.e, Math.pow(r.y, 1 / this.B)), r.y === 1 / 0) throw new Error();
				r.x = -this.rB * Math.atan2(a * this.cosgam - s * this.singam, Math.cos(this.BrA * t));
			}
			return r.x += this.lam0, r;
		},
		names: [
			"Hotine_Oblique_Mercator",
			"Hotine Oblique Mercator",
			"Hotine_Oblique_Mercator_variant_A",
			"Hotine_Oblique_Mercator_Variant_B",
			"Hotine_Oblique_Mercator_Azimuth_Natural_Origin",
			"Hotine_Oblique_Mercator_Two_Point_Natural_Origin",
			"Hotine_Oblique_Mercator_Azimuth_Center",
			"Oblique_Mercator",
			"omerc"
		]
	}, _o = {
		init: function() {
			if (this.lat2 || (this.lat2 = this.lat1), this.k0 || (this.k0 = 1), this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, !(Math.abs(this.lat1 + this.lat2) < 1e-10)) {
				var A = this.b / this.a;
				this.e = Math.sqrt(1 - A * A);
				var t = Math.sin(this.lat1), e = Math.cos(this.lat1), i = gr(this.e, t, e), a = rr(this.e, this.lat1, t), g = Math.sin(this.lat2), s = Math.cos(this.lat2), I = gr(this.e, g, s), r = rr(this.e, this.lat2, g), o = Math.abs(Math.abs(this.lat0) - DI) < 1e-10 ? 0 : rr(this.e, this.lat0, Math.sin(this.lat0));
				Math.abs(this.lat1 - this.lat2) > 1e-10 ? this.ns = Math.log(i / I) / Math.log(a / r) : this.ns = t, isNaN(this.ns) && (this.ns = t), this.f0 = i / (this.ns * Math.pow(a, this.ns)), this.rh = this.a * this.f0 * Math.pow(o, this.ns), this.title || (this.title = "Lambert Conformal Conic");
			}
		},
		forward: function(A) {
			var t = A.x, e = A.y;
			Math.abs(2 * Math.abs(e) - Math.PI) <= 1e-10 && (e = sr(e) * (DI - 2e-10));
			var i, a, g = Math.abs(Math.abs(e) - DI);
			if (g > 1e-10) i = rr(this.e, e, Math.sin(e)), a = this.a * this.f0 * Math.pow(i, this.ns);
			else {
				if ((g = e * this.ns) <= 0) return null;
				a = 0;
			}
			var s = this.ns * Ir(t - this.long0, this.over);
			return A.x = this.k0 * (a * Math.sin(s)) + this.x0, A.y = this.k0 * (this.rh - a * Math.cos(s)) + this.y0, A;
		},
		inverse: function(A) {
			var t, e, i, a, g, s = (A.x - this.x0) / this.k0, I = this.rh - (A.y - this.y0) / this.k0;
			this.ns > 0 ? (t = Math.sqrt(s * s + I * I), e = 1) : (t = -Math.sqrt(s * s + I * I), e = -1);
			var r = 0;
			if (0 !== t && (r = Math.atan2(e * s, e * I)), 0 !== t || this.ns > 0) {
				if (e = 1 / this.ns, i = Math.pow(t / (this.a * this.f0), e), -9999 === (a = or(this.e, i))) return null;
			} else a = -DI;
			return g = Ir(r / this.ns + this.long0, this.over), A.x = g, A.y = a, A;
		},
		names: [
			"Lambert Tangential Conformal Conic Projection",
			"Lambert_Conformal_Conic",
			"Lambert_Conformal_Conic_1SP",
			"Lambert_Conformal_Conic_2SP",
			"lcc",
			"Lambert Conic Conformal (1SP)",
			"Lambert Conic Conformal (2SP)"
		]
	}, ko = {
		init: function() {
			this.a = 6377397.155, this.es = .006674372230614, this.e = Math.sqrt(this.es), this.lat0 || (this.lat0 = .863937979737193), this.long0 || (this.long0 = .4334234309119251), this.k0 || (this.k0 = .9999), this.s45 = .785398163397448, this.s90 = 2 * this.s45, this.fi0 = this.lat0, this.e2 = this.es, this.e = Math.sqrt(this.e2), this.alfa = Math.sqrt(1 + this.e2 * Math.pow(Math.cos(this.fi0), 4) / (1 - this.e2)), this.uq = 1.04216856380474, this.u0 = Math.asin(Math.sin(this.fi0) / this.alfa), this.g = Math.pow((1 + this.e * Math.sin(this.fi0)) / (1 - this.e * Math.sin(this.fi0)), this.alfa * this.e / 2), this.k = Math.tan(this.u0 / 2 + this.s45) / Math.pow(Math.tan(this.fi0 / 2 + this.s45), this.alfa) * this.g, this.k1 = this.k0, this.n0 = this.a * Math.sqrt(1 - this.e2) / (1 - this.e2 * Math.pow(Math.sin(this.fi0), 2)), this.s0 = 1.37008346281555, this.n = Math.sin(this.s0), this.ro0 = this.k1 * this.n0 / Math.tan(this.s0), this.ad = this.s90 - this.uq;
		},
		forward: function(A) {
			var t, e, i, a, g, s, I, r = A.x, o = A.y, n = Ir(r - this.long0, this.over);
			return t = Math.pow((1 + this.e * Math.sin(o)) / (1 - this.e * Math.sin(o)), this.alfa * this.e / 2), e = 2 * (Math.atan(this.k * Math.pow(Math.tan(o / 2 + this.s45), this.alfa) / t) - this.s45), i = -n * this.alfa, a = Math.asin(Math.cos(this.ad) * Math.sin(e) + Math.sin(this.ad) * Math.cos(e) * Math.cos(i)), g = Math.asin(Math.cos(e) * Math.sin(i) / Math.cos(a)), s = this.n * g, I = this.ro0 * Math.pow(Math.tan(this.s0 / 2 + this.s45), this.n) / Math.pow(Math.tan(a / 2 + this.s45), this.n), A.y = I * Math.cos(s) / 1, A.x = I * Math.sin(s) / 1, this.czech || (A.y *= -1, A.x *= -1), A;
		},
		inverse: function(A) {
			var t, e, i, a, g, s, I, r = A.x;
			A.x = A.y, A.y = r, this.czech || (A.y *= -1, A.x *= -1), g = Math.sqrt(A.x * A.x + A.y * A.y), a = Math.atan2(A.y, A.x) / Math.sin(this.s0), i = 2 * (Math.atan(Math.pow(this.ro0 / g, 1 / this.n) * Math.tan(this.s0 / 2 + this.s45)) - this.s45), t = Math.asin(Math.cos(this.ad) * Math.sin(i) - Math.sin(this.ad) * Math.cos(i) * Math.cos(a)), e = Math.asin(Math.cos(i) * Math.sin(a) / Math.cos(t)), A.x = this.long0 - e / this.alfa, s = t, I = 0;
			var o = 0;
			do
				A.y = 2 * (Math.atan(Math.pow(this.k, -1 / this.alfa) * Math.pow(Math.tan(t / 2 + this.s45), 1 / this.alfa) * Math.pow((1 + this.e * Math.sin(s)) / (1 - this.e * Math.sin(s)), this.e / 2)) - this.s45), Math.abs(s - A.y) < 1e-10 && (I = 1), s = A.y, o += 1;
			while (0 === I && o < 15);
			return o >= 15 ? null : A;
		},
		names: ["Krovak", "krovak"]
	};
	function bo(A, t, e, i, a) {
		return A * a - t * Math.sin(2 * a) + e * Math.sin(4 * a) - i * Math.sin(6 * a);
	}
	function Fo(A) {
		return 1 - .25 * A * (1 + A / 16 * (3 + 1.25 * A));
	}
	function Ro(A) {
		return .375 * A * (1 + .25 * A * (1 + .46875 * A));
	}
	function Lo(A) {
		return .05859375 * A * A * (1 + .75 * A);
	}
	function Uo(A) {
		return A * A * A * (35 / 3072);
	}
	function vo(A, t, e) {
		var i = t * e;
		return A / Math.sqrt(1 - i * i);
	}
	function xo(A) {
		return Math.abs(A) < DI ? A : A - sr(A) * Math.PI;
	}
	function Yo(A, t, e, i, a) {
		var g = A / t, s;
		for (var I = 0; I < 15; I++) if (g += s = (A - (t * g - e * Math.sin(2 * g) + i * Math.sin(4 * g) - a * Math.sin(6 * g))) / (t - 2 * e * Math.cos(2 * g) + 4 * i * Math.cos(4 * g) - 6 * a * Math.cos(6 * g)), Math.abs(s) <= 1e-10) return g;
		return NaN;
	}
	var Ko = {
		init: function() {
			this.sphere || (this.e0 = Fo(this.es), this.e1 = Ro(this.es), this.e2 = Lo(this.es), this.e3 = Uo(this.es), this.ml0 = this.a * bo(this.e0, this.e1, this.e2, this.e3, this.lat0));
		},
		forward: function(A) {
			var t, e, i = A.x, a = A.y;
			if (i = Ir(i - this.long0, this.over), this.sphere) t = this.a * Math.asin(Math.cos(a) * Math.sin(i)), e = this.a * (Math.atan2(Math.tan(a), Math.cos(i)) - this.lat0);
			else {
				var g = Math.sin(a), s = Math.cos(a), I = vo(this.a, this.e, g), r = Math.tan(a) * Math.tan(a), o = i * Math.cos(a), n = o * o, B = this.es * s * s / (1 - this.es);
				t = I * o * (1 - n * r * (1 / 6 - (8 - r + 8 * B) * n / 120)), e = this.a * bo(this.e0, this.e1, this.e2, this.e3, a) - this.ml0 + I * g / s * n * (.5 + (5 - r + 6 * B) * n / 24);
			}
			return A.x = t + this.x0, A.y = e + this.y0, A;
		},
		inverse: function(A) {
			A.x -= this.x0, A.y -= this.y0;
			var t, e, i = A.x / this.a, a = A.y / this.a;
			if (this.sphere) {
				var g = a + this.lat0;
				t = Math.asin(Math.sin(g) * Math.cos(i)), e = Math.atan2(Math.tan(i), Math.cos(g));
			} else {
				var s = Yo(this.ml0 / this.a + a, this.e0, this.e1, this.e2, this.e3);
				if (Math.abs(Math.abs(s) - DI) <= 1e-10) return A.x = this.long0, A.y = DI, a < 0 && (A.y *= -1), A;
				var I = vo(this.a, this.e, Math.sin(s)), r = I * I * I / this.a / this.a * (1 - this.es), o = Math.pow(Math.tan(s), 2), n = i * this.a / I, B = n * n;
				t = s - I * Math.tan(s) / r * n * n * (.5 - (1 + 3 * o) * n * n / 24), e = n * (1 - B * (o / 3 + (1 + 3 * o) * o * B / 15)) / Math.cos(s);
			}
			return A.x = Ir(e + this.long0, this.over), A.y = xo(t), A;
		},
		names: [
			"Cassini",
			"Cassini_Soldner",
			"cass"
		]
	};
	function qo(A, t) {
		var e;
		return A > 1e-7 ? (1 - A * A) * (t / (1 - (e = A * t) * e) - .5 / A * Math.log((1 - e) / (1 + e))) : 2 * t;
	}
	var Ho = {
		init: function() {
			var A, t = Math.abs(this.lat0);
			if (Math.abs(t - DI) < 1e-10 ? this.mode = this.lat0 < 0 ? 1 : 2 : Math.abs(t) < 1e-10 ? this.mode = 3 : this.mode = 4, this.es > 0) switch (this.qp = qo(this.e, 1), this.mmf = .5 / (1 - this.es), this.apa = function(A) {
				var t, e = [];
				return e[0] = .3333333333333333 * A, t = A * A, e[0] += .17222222222222222 * t, e[1] = .06388888888888888 * t, t *= A, e[0] += .10257936507936508 * t, e[1] += .0664021164021164 * t, e[2] = .016415012942191543 * t, e;
			}(this.es), this.mode) {
				case 2:
				case 1:
					this.dd = 1;
					break;
				case 3:
					this.rq = Math.sqrt(.5 * this.qp), this.dd = 1 / this.rq, this.xmf = 1, this.ymf = .5 * this.qp;
					break;
				case 4: this.rq = Math.sqrt(.5 * this.qp), A = Math.sin(this.lat0), this.sinb1 = qo(this.e, A) / this.qp, this.cosb1 = Math.sqrt(1 - this.sinb1 * this.sinb1), this.dd = Math.cos(this.lat0) / (Math.sqrt(1 - this.es * A * A) * this.rq * this.cosb1), this.ymf = (this.xmf = this.rq) / this.dd, this.xmf *= this.dd;
			}
			else 4 === this.mode && (this.sinph0 = Math.sin(this.lat0), this.cosph0 = Math.cos(this.lat0));
		},
		forward: function(A) {
			var t, e, i, a, g, s, I, r, o, n, B = A.x, C = A.y;
			if (B = Ir(B - this.long0, this.over), this.sphere) {
				if (g = Math.sin(C), n = Math.cos(C), i = Math.cos(B), this.mode === this.OBLIQ || this.mode === this.EQUIT) {
					if ((e = this.mode === this.EQUIT ? 1 + n * i : 1 + this.sinph0 * g + this.cosph0 * n * i) <= 1e-10) return null;
					t = (e = Math.sqrt(2 / e)) * n * Math.sin(B), e *= this.mode === this.EQUIT ? g : this.cosph0 * g - this.sinph0 * n * i;
				} else if (this.mode === this.N_POLE || this.mode === this.S_POLE) {
					if (this.mode === this.N_POLE && (i = -i), Math.abs(C + this.lat0) < 1e-10) return null;
					e = pI - .5 * C, t = (e = 2 * (this.mode === this.S_POLE ? Math.cos(e) : Math.sin(e))) * Math.sin(B), e *= i;
				}
			} else {
				switch (I = 0, r = 0, o = 0, i = Math.cos(B), a = Math.sin(B), g = Math.sin(C), s = qo(this.e, g), this.mode !== this.OBLIQ && this.mode !== this.EQUIT || (I = s / this.qp, r = Math.sqrt(1 - I * I)), this.mode) {
					case this.OBLIQ:
						o = 1 + this.sinb1 * I + this.cosb1 * r * i;
						break;
					case this.EQUIT:
						o = 1 + r * i;
						break;
					case this.N_POLE:
						o = DI + C, s = this.qp - s;
						break;
					case this.S_POLE: o = C - DI, s = this.qp + s;
				}
				if (Math.abs(o) < 1e-10) return null;
				switch (this.mode) {
					case this.OBLIQ:
					case this.EQUIT:
						o = Math.sqrt(2 / o), e = this.mode === this.OBLIQ ? this.ymf * o * (this.cosb1 * I - this.sinb1 * r * i) : (o = Math.sqrt(2 / (1 + r * i))) * I * this.ymf, t = this.xmf * o * r * a;
						break;
					case this.N_POLE:
					case this.S_POLE: s >= 0 ? (t = (o = Math.sqrt(s)) * a, e = i * (this.mode === this.S_POLE ? o : -o)) : t = e = 0;
				}
			}
			return A.x = this.a * t + this.x0, A.y = this.a * e + this.y0, A;
		},
		inverse: function(A) {
			A.x -= this.x0, A.y -= this.y0;
			var t, e, i, a, g, s, I, r, o, n, B = A.x / this.a, C = A.y / this.a;
			if (this.sphere) {
				var E, h = 0, Q = 0;
				if ((e = .5 * (E = Math.sqrt(B * B + C * C))) > 1) return null;
				switch (e = 2 * Math.asin(e), this.mode !== this.OBLIQ && this.mode !== this.EQUIT || (Q = Math.sin(e), h = Math.cos(e)), this.mode) {
					case this.EQUIT:
						e = Math.abs(E) <= 1e-10 ? 0 : Math.asin(C * Q / E), B *= Q, C = h * E;
						break;
					case this.OBLIQ:
						e = Math.abs(E) <= 1e-10 ? this.lat0 : Math.asin(h * this.sinph0 + C * Q * this.cosph0 / E), B *= Q * this.cosph0, C = (h - Math.sin(e) * this.sinph0) * E;
						break;
					case this.N_POLE:
						C = -C, e = DI - e;
						break;
					case this.S_POLE: e -= DI;
				}
				t = 0 !== C || this.mode !== this.EQUIT && this.mode !== this.OBLIQ ? Math.atan2(B, C) : 0;
			} else {
				if (I = 0, this.mode === this.OBLIQ || this.mode === this.EQUIT) {
					if (B /= this.dd, C *= this.dd, (s = Math.sqrt(B * B + C * C)) < 1e-10) return A.x = this.long0, A.y = this.lat0, A;
					a = 2 * Math.asin(.5 * s / this.rq), i = Math.cos(a), B *= a = Math.sin(a), this.mode === this.OBLIQ ? (I = i * this.sinb1 + C * a * this.cosb1 / s, g = this.qp * I, C = s * this.cosb1 * i - C * this.sinb1 * a) : (I = C * a / s, g = this.qp * I, C = s * i);
				} else if (this.mode === this.N_POLE || this.mode === this.S_POLE) {
					if (this.mode === this.N_POLE && (C = -C), !(g = B * B + C * C)) return A.x = this.long0, A.y = this.lat0, A;
					I = 1 - g / this.qp, this.mode === this.S_POLE && (I = -I);
				}
				t = Math.atan2(B, C), n = (r = Math.asin(I)) + r, e = r + (o = this.apa)[0] * Math.sin(n) + o[1] * Math.sin(n + n) + o[2] * Math.sin(n + n + n);
			}
			return A.x = Ir(this.long0 + t, this.over), A.y = e, A;
		},
		names: [
			"Lambert Azimuthal Equal Area",
			"Lambert_Azimuthal_Equal_Area",
			"laea"
		],
		S_POLE: 1,
		N_POLE: 2,
		EQUIT: 3,
		OBLIQ: 4
	};
	function Jo(A) {
		return Math.abs(A) > 1 && (A = A > 1 ? 1 : -1), Math.asin(A);
	}
	var Po = {
		init: function() {
			Math.abs(this.lat1 + this.lat2) < 1e-10 || (this.temp = this.b / this.a, this.es = 1 - Math.pow(this.temp, 2), this.e3 = Math.sqrt(this.es), this.sin_po = Math.sin(this.lat1), this.cos_po = Math.cos(this.lat1), this.t1 = this.sin_po, this.con = this.sin_po, this.ms1 = gr(this.e3, this.sin_po, this.cos_po), this.qs1 = qo(this.e3, this.sin_po), this.sin_po = Math.sin(this.lat2), this.cos_po = Math.cos(this.lat2), this.t2 = this.sin_po, this.ms2 = gr(this.e3, this.sin_po, this.cos_po), this.qs2 = qo(this.e3, this.sin_po), this.sin_po = Math.sin(this.lat0), this.cos_po = Math.cos(this.lat0), this.t3 = this.sin_po, this.qs0 = qo(this.e3, this.sin_po), Math.abs(this.lat1 - this.lat2) > 1e-10 ? this.ns0 = (this.ms1 * this.ms1 - this.ms2 * this.ms2) / (this.qs2 - this.qs1) : this.ns0 = this.con, this.c = this.ms1 * this.ms1 + this.ns0 * this.qs1, this.rh = this.a * Math.sqrt(this.c - this.ns0 * this.qs0) / this.ns0);
		},
		forward: function(A) {
			var t = A.x, e = A.y;
			this.sin_phi = Math.sin(e), this.cos_phi = Math.cos(e);
			var i = qo(this.e3, this.sin_phi), a = this.a * Math.sqrt(this.c - this.ns0 * i) / this.ns0, g = this.ns0 * Ir(t - this.long0, this.over), s = a * Math.sin(g) + this.x0, I = this.rh - a * Math.cos(g) + this.y0;
			return A.x = s, A.y = I, A;
		},
		inverse: function(A) {
			var t, e, i, a, g, s;
			return A.x -= this.x0, A.y = this.rh - A.y + this.y0, this.ns0 >= 0 ? (t = Math.sqrt(A.x * A.x + A.y * A.y), i = 1) : (t = -Math.sqrt(A.x * A.x + A.y * A.y), i = -1), a = 0, 0 !== t && (a = Math.atan2(i * A.x, i * A.y)), i = t * this.ns0 / this.a, this.sphere ? s = Math.asin((this.c - i * i) / (2 * this.ns0)) : (e = (this.c - i * i) / this.ns0, s = this.phi1z(this.e3, e)), g = Ir(a / this.ns0 + this.long0, this.over), A.x = g, A.y = s, A;
		},
		names: [
			"Albers_Conic_Equal_Area",
			"Albers_Equal_Area",
			"Albers",
			"aea"
		],
		phi1z: function(A, t) {
			var e, i, a, g, s = Jo(.5 * t);
			if (A < 1e-10) return s;
			for (var I = A * A, r = 1; r <= 25; r++) if (s += g = .5 * (a = 1 - (i = A * (e = Math.sin(s))) * i) * a / Math.cos(s) * (t / (1 - I) - e / a + .5 / A * Math.log((1 - i) / (1 + i))), Math.abs(g) <= 1e-7) return s;
			return null;
		}
	}, Oo = {
		init: function() {
			this.sin_p14 = Math.sin(this.lat0), this.cos_p14 = Math.cos(this.lat0), this.infinity_dist = 1e3 * this.a, this.rc = 1;
		},
		forward: function(A) {
			var t, e, i, a, g, s, I, r = A.x, o = A.y;
			return i = Ir(r - this.long0, this.over), t = Math.sin(o), e = Math.cos(o), a = Math.cos(i), (g = this.sin_p14 * t + this.cos_p14 * e * a) > 0 || Math.abs(g) <= 1e-10 ? (s = this.x0 + 1 * this.a * e * Math.sin(i) / g, I = this.y0 + 1 * this.a * (this.cos_p14 * t - this.sin_p14 * e * a) / g) : (s = this.x0 + this.infinity_dist * e * Math.sin(i), I = this.y0 + this.infinity_dist * (this.cos_p14 * t - this.sin_p14 * e * a)), A.x = s, A.y = I, A;
		},
		inverse: function(A) {
			var t, e, i, a, g, s;
			return A.x = (A.x - this.x0) / this.a, A.y = (A.y - this.y0) / this.a, A.x /= this.k0, A.y /= this.k0, (t = Math.sqrt(A.x * A.x + A.y * A.y)) ? (a = Math.atan2(t, this.rc), e = Math.sin(a), s = Jo((i = Math.cos(a)) * this.sin_p14 + A.y * e * this.cos_p14 / t), g = Math.atan2(A.x * e, t * this.cos_p14 * i - A.y * this.sin_p14 * e), g = Ir(this.long0 + g, this.over)) : (s = this.phic0, g = 0), A.x = g, A.y = s, A;
		},
		names: ["gnom"]
	}, To = {
		init: function() {
			this.sphere || (this.k0 = gr(this.e, Math.sin(this.lat_ts), Math.cos(this.lat_ts)));
		},
		forward: function(A) {
			var t, e, i = A.x, a = A.y, g = Ir(i - this.long0, this.over);
			if (this.sphere) t = this.x0 + this.a * g * Math.cos(this.lat_ts), e = this.y0 + this.a * Math.sin(a) / Math.cos(this.lat_ts);
			else {
				var s = qo(this.e, Math.sin(a));
				t = this.x0 + this.a * this.k0 * g, e = this.y0 + this.a * s * .5 / this.k0;
			}
			return A.x = t, A.y = e, A;
		},
		inverse: function(A) {
			var t, e;
			return A.x -= this.x0, A.y -= this.y0, this.sphere ? (t = Ir(this.long0 + A.x / this.a / Math.cos(this.lat_ts), this.over), e = Math.asin(A.y / this.a * Math.cos(this.lat_ts))) : (e = function(A, t) {
				var e = 1 - (1 - A * A) / (2 * A) * Math.log((1 - A) / (1 + A));
				if (Math.abs(Math.abs(t) - e) < 1e-6) return t < 0 ? -1 * DI : DI;
				for (var i, a, g, s, I = Math.asin(.5 * t), r = 0; r < 30; r++) if (a = Math.sin(I), g = Math.cos(I), s = A * a, I += i = Math.pow(1 - s * s, 2) / (2 * g) * (t / (1 - A * A) - a / (1 - s * s) + .5 / A * Math.log((1 - s) / (1 + s))), Math.abs(i) <= 1e-10) return I;
				return NaN;
			}(this.e, 2 * A.y * this.k0 / this.a), t = Ir(this.long0 + A.x / (this.a * this.k0), this.over)), A.x = t, A.y = e, A;
		},
		names: ["cea"]
	}, jo = {
		init: function() {
			this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, this.lat0 = this.lat0 || 0, this.long0 = this.long0 || 0, this.lat_ts = this.lat_ts || 0, this.title = this.title || "Equidistant Cylindrical (Plate Carre)", this.rc = Math.cos(this.lat_ts);
		},
		forward: function(A) {
			var t = A.x, e = A.y, i = Ir(t - this.long0, this.over), a = xo(e - this.lat0);
			return A.x = this.x0 + this.a * i * this.rc, A.y = this.y0 + this.a * a, A;
		},
		inverse: function(A) {
			var t = A.x, e = A.y;
			return A.x = Ir(this.long0 + (t - this.x0) / (this.a * this.rc), this.over), A.y = xo(this.lat0 + (e - this.y0) / this.a), A;
		},
		names: [
			"Equirectangular",
			"Equidistant_Cylindrical",
			"Equidistant_Cylindrical_Spherical",
			"eqc"
		]
	}, zo = {
		init: function() {
			this.temp = this.b / this.a, this.es = 1 - Math.pow(this.temp, 2), this.e = Math.sqrt(this.es), this.e0 = Fo(this.es), this.e1 = Ro(this.es), this.e2 = Lo(this.es), this.e3 = Uo(this.es), this.ml0 = this.a * bo(this.e0, this.e1, this.e2, this.e3, this.lat0);
		},
		forward: function(A) {
			var t, e, i, a = A.x, g = A.y, s = Ir(a - this.long0, this.over);
			if (i = s * Math.sin(g), this.sphere) Math.abs(g) <= 1e-10 ? (t = this.a * s, e = -1 * this.a * this.lat0) : (t = this.a * Math.sin(i) / Math.tan(g), e = this.a * (xo(g - this.lat0) + (1 - Math.cos(i)) / Math.tan(g)));
			else if (Math.abs(g) <= 1e-10) t = this.a * s, e = -1 * this.ml0;
			else {
				var I = vo(this.a, this.e, Math.sin(g)) / Math.tan(g);
				t = I * Math.sin(i), e = this.a * bo(this.e0, this.e1, this.e2, this.e3, g) - this.ml0 + I * (1 - Math.cos(i));
			}
			return A.x = t + this.x0, A.y = e + this.y0, A;
		},
		inverse: function(A) {
			var t, e, i = A.x - this.x0, a = A.y - this.y0, g, s, I, r, o;
			if (this.sphere) if (Math.abs(a + this.a * this.lat0) <= 1e-10) t = Ir(i / this.a + this.long0, this.over), e = 0;
			else {
				var n;
				for (s = this.lat0 + a / this.a, I = i * i / this.a / this.a + s * s, r = s, g = 20; g; --g) if (r += o = -1 * (s * (r * (n = Math.tan(r)) + 1) - r - .5 * (r * r + I) * n) / ((r - s) / n - 1), Math.abs(o) <= 1e-10) {
					e = r;
					break;
				}
				t = Ir(this.long0 + Math.asin(i * Math.tan(r) / this.a) / Math.sin(e), this.over);
			}
			else if (Math.abs(a + this.ml0) <= 1e-10) e = 0, t = Ir(this.long0 + i / this.a, this.over);
			else {
				var B, C, E, h, Q;
				for (s = (this.ml0 + a) / this.a, I = i * i / this.a / this.a + s * s, r = s, g = 20; g; --g) if (Q = this.e * Math.sin(r), B = Math.sqrt(1 - Q * Q) * Math.tan(r), C = this.a * bo(this.e0, this.e1, this.e2, this.e3, r), E = this.e0 - 2 * this.e1 * Math.cos(2 * r) + 4 * this.e2 * Math.cos(4 * r) - 6 * this.e3 * Math.cos(6 * r), r -= o = (s * (B * (h = C / this.a) + 1) - h - .5 * B * (h * h + I)) / (this.es * Math.sin(2 * r) * (h * h + I - 2 * s * h) / (4 * B) + (s - h) * (B * E - 2 / Math.sin(2 * r)) - E), Math.abs(o) <= 1e-10) {
					e = r;
					break;
				}
				B = Math.sqrt(1 - this.es * Math.pow(Math.sin(e), 2)) * Math.tan(e), t = Ir(this.long0 + Math.asin(i * B / this.a) / Math.sin(e), this.over);
			}
			return A.x = t, A.y = e, A;
		},
		names: [
			"Polyconic",
			"American_Polyconic",
			"poly"
		]
	}, Zo = {
		init: function() {
			this.A = [], this.A[1] = .6399175073, this.A[2] = -.1358797613, this.A[3] = .063294409, this.A[4] = -.02526853, this.A[5] = .0117879, this.A[6] = -.0055161, this.A[7] = .0026906, this.A[8] = -.001333, this.A[9] = 67e-5, this.A[10] = -34e-5, this.B_re = [], this.B_im = [], this.B_re[1] = .7557853228, this.B_im[1] = 0, this.B_re[2] = .249204646, this.B_im[2] = .003371507, this.B_re[3] = -.001541739, this.B_im[3] = .04105856, this.B_re[4] = -.10162907, this.B_im[4] = .01727609, this.B_re[5] = -.26623489, this.B_im[5] = -.36249218, this.B_re[6] = -.6870983, this.B_im[6] = -1.1651967, this.C_re = [], this.C_im = [], this.C_re[1] = 1.3231270439, this.C_im[1] = 0, this.C_re[2] = -.577245789, this.C_im[2] = -.007809598, this.C_re[3] = .508307513, this.C_im[3] = -.112208952, this.C_re[4] = -.15094762, this.C_im[4] = .18200602, this.C_re[5] = 1.01418179, this.C_im[5] = 1.64497696, this.C_re[6] = 1.9660549, this.C_im[6] = 2.5127645, this.D = [], this.D[1] = 1.5627014243, this.D[2] = .5185406398, this.D[3] = -.03333098, this.D[4] = -.1052906, this.D[5] = -.0368594, this.D[6] = .007317, this.D[7] = .0122, this.D[8] = .00394, this.D[9] = -.0013;
		},
		forward: function(A) {
			var t, e = A.x, i = A.y - this.lat0, a = e - this.long0, g = i / yI * 1e-5, s = a, I = 1, r = 0;
			for (t = 1; t <= 10; t++) I *= g, r += this.A[t] * I;
			var o, n = r, B = s, C = 1, E = 0, h = 0, Q = 0;
			for (t = 1; t <= 6; t++) o = E * n + C * B, C = C * n - E * B, E = o, h = h + this.B_re[t] * C - this.B_im[t] * E, Q = Q + this.B_im[t] * C + this.B_re[t] * E;
			return A.x = Q * this.a + this.x0, A.y = h * this.a + this.y0, A;
		},
		inverse: function(A) {
			var t, e, i = A.x, a = A.y, g = i - this.x0, s = (a - this.y0) / this.a, I = g / this.a, r = 1, o = 0, n = 0, B = 0;
			for (t = 1; t <= 6; t++) e = o * s + r * I, r = r * s - o * I, o = e, n = n + this.C_re[t] * r - this.C_im[t] * o, B = B + this.C_im[t] * r + this.C_re[t] * o;
			for (var C = 0; C < this.iterations; C++) {
				var E, h = n, Q = B, l = s, c = I;
				for (t = 2; t <= 6; t++) E = Q * n + h * B, h = h * n - Q * B, Q = E, l += (t - 1) * (this.B_re[t] * h - this.B_im[t] * Q), c += (t - 1) * (this.B_im[t] * h + this.B_re[t] * Q);
				h = 1, Q = 0;
				var u = this.B_re[1], f = this.B_im[1];
				for (t = 2; t <= 6; t++) E = Q * n + h * B, h = h * n - Q * B, Q = E, u += t * (this.B_re[t] * h - this.B_im[t] * Q), f += t * (this.B_im[t] * h + this.B_re[t] * Q);
				var d = u * u + f * f;
				n = (l * u + c * f) / d, B = (c * u - l * f) / d;
			}
			var w = n, y = B, D = 1, m = 0;
			for (t = 1; t <= 9; t++) D *= w, m += this.D[t] * D;
			var S = this.lat0 + m * yI * 1e5;
			return A.x = this.long0 + y, A.y = S, A;
		},
		names: ["New_Zealand_Map_Grid", "nzmg"]
	}, Wo = {
		init: function() {},
		forward: function(A) {
			var t = A.x, e = A.y, i = Ir(t - this.long0, this.over), a = this.x0 + this.a * i, g = this.y0 + this.a * Math.log(Math.tan(Math.PI / 4 + e / 2.5)) * 1.25;
			return A.x = a, A.y = g, A;
		},
		inverse: function(A) {
			A.x -= this.x0, A.y -= this.y0;
			var t = Ir(this.long0 + A.x / this.a, this.over), e = 2.5 * (Math.atan(Math.exp(.8 * A.y / this.a)) - Math.PI / 4);
			return A.x = t, A.y = e, A;
		},
		names: ["Miller_Cylindrical", "mill"]
	}, Vo = {
		init: function() {
			this.sphere ? (this.n = 1, this.m = 0, this.es = 0, this.C_y = Math.sqrt((this.m + 1) / this.n), this.C_x = this.C_y / (this.m + 1)) : this.en = Bo(this.es);
		},
		forward: function(A) {
			var t, e, i = A.x, a = A.y;
			if (i = Ir(i - this.long0, this.over), this.sphere) {
				if (this.m) for (var g = this.n * Math.sin(a), s = 20; s; --s) {
					var I = (this.m * a + Math.sin(a) - g) / (this.m + Math.cos(a));
					if (a -= I, Math.abs(I) < 1e-10) break;
				}
				else a = 1 !== this.n ? Math.asin(this.n * Math.sin(a)) : a;
				t = this.a * this.C_x * i * (this.m + Math.cos(a)), e = this.a * this.C_y * a;
			} else {
				var r = Math.sin(a), o = Math.cos(a);
				e = this.a * Co(a, r, o, this.en), t = this.a * i * o / Math.sqrt(1 - this.es * r * r);
			}
			return A.x = t, A.y = e, A;
		},
		inverse: function(A) {
			var t, e, i;
			return A.x -= this.x0, e = A.x / this.a, A.y -= this.y0, t = A.y / this.a, this.sphere ? (t /= this.C_y, e /= this.C_x * (this.m + Math.cos(t)), this.m ? t = Jo((this.m * t + Math.sin(t)) / this.n) : 1 !== this.n && (t = Jo(Math.sin(t) / this.n)), e = Ir(e + this.long0, this.over), t = xo(t)) : (t = Eo(A.y / this.a, this.es, this.en), (i = Math.abs(t)) < DI ? (i = Math.sin(t), e = Ir(this.long0 + A.x * Math.sqrt(1 - this.es * i * i) / (this.a * Math.cos(t)), this.over)) : i - 1e-10 < DI && (e = this.long0)), A.x = e, A.y = t, A;
		},
		names: ["Sinusoidal", "sinu"]
	}, Xo = {
		init: function() {
			this.x0 = void 0 !== this.x0 ? this.x0 : 0, this.y0 = void 0 !== this.y0 ? this.y0 : 0, this.long0 = void 0 !== this.long0 ? this.long0 : 0;
		},
		forward: function(A) {
			for (var t = A.x, e = A.y, i = Ir(t - this.long0, this.over), a = e, g = Math.PI * Math.sin(e);;) {
				var s = -(a + Math.sin(a) - g) / (1 + Math.cos(a));
				if (a += s, Math.abs(s) < 1e-10) break;
			}
			a /= 2, Math.PI / 2 - Math.abs(e) < 1e-10 && (i = 0);
			var I = .900316316158 * this.a * i * Math.cos(a) + this.x0, r = 1.4142135623731 * this.a * Math.sin(a) + this.y0;
			return A.x = I, A.y = r, A;
		},
		inverse: function(A) {
			var t, e;
			A.x -= this.x0, A.y -= this.y0, e = A.y / (1.4142135623731 * this.a), Math.abs(e) > .999999999999 && (e = .999999999999), t = Math.asin(e);
			var i = Ir(this.long0 + A.x / (.900316316158 * this.a * Math.cos(t)), this.over);
			i < -Math.PI && (i = -Math.PI), i > Math.PI && (i = Math.PI), e = (2 * t + Math.sin(2 * t)) / Math.PI, Math.abs(e) > 1 && (e = 1);
			var a = Math.asin(e);
			return A.x = i, A.y = a, A;
		},
		names: ["Mollweide", "moll"]
	}, $o = {
		init: function() {
			Math.abs(this.lat1 + this.lat2) < 1e-10 || (this.lat2 = this.lat2 || this.lat1, this.temp = this.b / this.a, this.es = 1 - Math.pow(this.temp, 2), this.e = Math.sqrt(this.es), this.e0 = Fo(this.es), this.e1 = Ro(this.es), this.e2 = Lo(this.es), this.e3 = Uo(this.es), this.sin_phi = Math.sin(this.lat1), this.cos_phi = Math.cos(this.lat1), this.ms1 = gr(this.e, this.sin_phi, this.cos_phi), this.ml1 = bo(this.e0, this.e1, this.e2, this.e3, this.lat1), Math.abs(this.lat1 - this.lat2) < 1e-10 ? this.ns = this.sin_phi : (this.sin_phi = Math.sin(this.lat2), this.cos_phi = Math.cos(this.lat2), this.ms2 = gr(this.e, this.sin_phi, this.cos_phi), this.ml2 = bo(this.e0, this.e1, this.e2, this.e3, this.lat2), this.ns = (this.ms1 - this.ms2) / (this.ml2 - this.ml1)), this.g = this.ml1 + this.ms1 / this.ns, this.ml0 = bo(this.e0, this.e1, this.e2, this.e3, this.lat0), this.rh = this.a * (this.g - this.ml0));
		},
		forward: function(A) {
			var t, e = A.x, i = A.y;
			if (this.sphere) t = this.a * (this.g - i);
			else {
				var a = bo(this.e0, this.e1, this.e2, this.e3, i);
				t = this.a * (this.g - a);
			}
			var g = this.ns * Ir(e - this.long0, this.over), s = this.x0 + t * Math.sin(g), I = this.y0 + this.rh - t * Math.cos(g);
			return A.x = s, A.y = I, A;
		},
		inverse: function(A) {
			var t, e, i, a;
			A.x -= this.x0, A.y = this.rh - A.y + this.y0, this.ns >= 0 ? (e = Math.sqrt(A.x * A.x + A.y * A.y), t = 1) : (e = -Math.sqrt(A.x * A.x + A.y * A.y), t = -1);
			var g = 0;
			return 0 !== e && (g = Math.atan2(t * A.x, t * A.y)), this.sphere ? (a = Ir(this.long0 + g / this.ns, this.over), i = xo(this.g - e / this.a), A.x = a, A.y = i, A) : (i = Yo(this.g - e / this.a, this.e0, this.e1, this.e2, this.e3), a = Ir(this.long0 + g / this.ns, this.over), A.x = a, A.y = i, A);
		},
		names: ["Equidistant_Conic", "eqdc"]
	}, An = {
		init: function() {
			this.R = this.a;
		},
		forward: function(A) {
			var t, e, i = A.x, a = A.y, g = Ir(i - this.long0, this.over);
			Math.abs(a) <= 1e-10 && (t = this.x0 + this.R * g, e = this.y0);
			var s = Jo(2 * Math.abs(a / Math.PI));
			(Math.abs(g) <= 1e-10 || Math.abs(Math.abs(a) - DI) <= 1e-10) && (t = this.x0, e = a >= 0 ? this.y0 + Math.PI * this.R * Math.tan(.5 * s) : this.y0 + Math.PI * this.R * -Math.tan(.5 * s));
			var I = .5 * Math.abs(Math.PI / g - g / Math.PI), r = I * I, o = Math.sin(s), n = Math.cos(s), B = n / (o + n - 1), C = B * B, E = B * (2 / o - 1), h = E * E, Q = Math.PI * this.R * (I * (B - h) + Math.sqrt(r * (B - h) * (B - h) - (h + r) * (C - h))) / (h + r);
			g < 0 && (Q = -Q), t = this.x0 + Q;
			var l = r + B;
			return Q = Math.PI * this.R * (E * l - I * Math.sqrt((h + r) * (r + 1) - l * l)) / (h + r), e = a >= 0 ? this.y0 + Q : this.y0 - Q, A.x = t, A.y = e, A;
		},
		inverse: function(A) {
			var t, e, i, a, g, s, I, r, o, n, B, C;
			return A.x -= this.x0, A.y -= this.y0, B = Math.PI * this.R, g = (i = A.x / B) * i + (a = A.y / B) * a, B = 3 * (a * a / (r = -2 * (s = -Math.abs(a) * (1 + g)) + 1 + 2 * a * a + g * g) + (2 * (I = s - 2 * a * a + i * i) * I * I / r / r / r - 9 * s * I / r / r) / 27) / (o = (s - I * I / 3 / r) / r) / (n = 2 * Math.sqrt(-o / 3)), Math.abs(B) > 1 && (B = B >= 0 ? 1 : -1), C = Math.acos(B) / 3, e = A.y >= 0 ? (-n * Math.cos(C + Math.PI / 3) - I / 3 / r) * Math.PI : -(-n * Math.cos(C + Math.PI / 3) - I / 3 / r) * Math.PI, t = Math.abs(i) < 1e-10 ? this.long0 : Ir(this.long0 + Math.PI * (g - 1 + Math.sqrt(1 + 2 * (i * i - a * a) + g * g)) / 2 / i, this.over), A.x = t, A.y = e, A;
		},
		names: [
			"Van_der_Grinten_I",
			"VanDerGrinten",
			"Van_der_Grinten",
			"vandg"
		]
	}, tn = {
		init: function() {
			this.sin_p12 = Math.sin(this.lat0), this.cos_p12 = Math.cos(this.lat0), this.f = this.es / (1 + Math.sqrt(1 - this.es));
		},
		forward: function(A) {
			var t, e, i, a, g, s, I, r, o, n, B, C = A.x, E = A.y, h = Math.sin(A.y), Q = Math.cos(A.y), l = Ir(C - this.long0, this.over);
			return this.sphere ? Math.abs(this.sin_p12 - 1) <= 1e-10 ? (A.x = this.x0 + this.a * (DI - E) * Math.sin(l), A.y = this.y0 - this.a * (DI - E) * Math.cos(l), A) : Math.abs(this.sin_p12 + 1) <= 1e-10 ? (A.x = this.x0 + this.a * (DI + E) * Math.sin(l), A.y = this.y0 + this.a * (DI + E) * Math.cos(l), A) : (o = this.sin_p12 * h + this.cos_p12 * Q * Math.cos(l), r = (I = Math.acos(o)) ? I / Math.sin(I) : 1, A.x = this.x0 + this.a * r * Q * Math.sin(l), A.y = this.y0 + this.a * r * (this.cos_p12 * h - this.sin_p12 * Q * Math.cos(l)), A) : (t = Fo(this.es), e = Ro(this.es), i = Lo(this.es), a = Uo(this.es), Math.abs(this.sin_p12 - 1) <= 1e-10 ? (g = this.a * bo(t, e, i, a, DI), s = this.a * bo(t, e, i, a, E), A.x = this.x0 + (g - s) * Math.sin(l), A.y = this.y0 - (g - s) * Math.cos(l), A) : Math.abs(this.sin_p12 + 1) <= 1e-10 ? (g = this.a * bo(t, e, i, a, DI), s = this.a * bo(t, e, i, a, E), A.x = this.x0 + (g + s) * Math.sin(l), A.y = this.y0 + (g + s) * Math.cos(l), A) : Math.abs(C) < 1e-10 && Math.abs(E - this.lat0) < 1e-10 ? (A.x = A.y = 0, A) : (n = function(A, t, e, i, a, g) {
				const s = i - t, I = Math.atan((1 - g) * Math.tan(A)), r = Math.atan((1 - g) * Math.tan(e)), o = Math.sin(I), n = Math.cos(I), B = Math.sin(r), C = Math.cos(r);
				let E, h, Q, l, c, u, f, d, w, y, D, m, S, p, G, M = s, N = 100;
				do {
					if (h = Math.sin(M), Q = Math.cos(M), l = Math.sqrt(C * h * (C * h) + (n * B - o * C * Q) * (n * B - o * C * Q)), 0 === l) return {
						azi1: 0,
						s12: 0
					};
					c = o * B + n * C * Q, u = Math.atan2(l, c), f = n * C * h / l, d = 1 - f * f, w = 0 !== d ? c - 2 * o * B / d : 0, y = g / 16 * d * (4 + g * (4 - 3 * d)), E = M, M = s + (1 - y) * g * f * (u + y * l * (w + y * c * (2 * w * w - 1)));
				} while (Math.abs(M - E) > 1e-12 && --N > 0);
				return 0 === N ? {
					azi1: NaN,
					s12: NaN
				} : (D = d * (a * a - a * (1 - g) * (a * (1 - g))) / (a * (1 - g) * (a * (1 - g))), m = 1 + D / 16384 * (4096 + D * (D * (320 - 175 * D) - 768)), S = D / 1024 * (256 + D * (D * (74 - 47 * D) - 128)), p = S * l * (w + S / 4 * (c * (2 * w * w - 1) - S / 6 * w * (4 * l * l - 3) * (4 * w * w - 3))), G = a * (1 - g) * m * (u - p), {
					azi1: Math.atan2(C * h, n * B - o * C * Q),
					s12: G
				});
			}(this.lat0, this.long0, E, C, this.a, this.f), B = n.azi1, A.x = n.s12 * Math.sin(B), A.y = n.s12 * Math.cos(B), A));
		},
		inverse: function(A) {
			var t, e, i, a, g, s, I, r, o, n, B, C, E, h, Q;
			if (A.x -= this.x0, A.y -= this.y0, this.sphere) {
				if ((t = Math.sqrt(A.x * A.x + A.y * A.y)) > 2 * DI * this.a) return;
				return e = t / this.a, i = Math.sin(e), a = Math.cos(e), g = this.long0, Math.abs(t) <= 1e-10 ? s = this.lat0 : (s = Jo(a * this.sin_p12 + A.y * i * this.cos_p12 / t), I = Math.abs(this.lat0) - DI, g = Math.abs(I) <= 1e-10 ? this.lat0 >= 0 ? Ir(this.long0 + Math.atan2(A.x, -A.y), this.over) : Ir(this.long0 - Math.atan2(-A.x, A.y), this.over) : Ir(this.long0 + Math.atan2(A.x * i, t * this.cos_p12 * a - A.y * this.sin_p12 * i), this.over)), A.x = g, A.y = s, A;
			}
			return r = Fo(this.es), o = Ro(this.es), n = Lo(this.es), B = Uo(this.es), Math.abs(this.sin_p12 - 1) <= 1e-10 ? (s = Yo(((C = this.a * bo(r, o, n, B, DI)) - (t = Math.sqrt(A.x * A.x + A.y * A.y))) / this.a, r, o, n, B), g = Ir(this.long0 + Math.atan2(A.x, -1 * A.y), this.over), A.x = g, A.y = s, A) : Math.abs(this.sin_p12 + 1) <= 1e-10 ? (C = this.a * bo(r, o, n, B, DI), s = Yo(((t = Math.sqrt(A.x * A.x + A.y * A.y)) - C) / this.a, r, o, n, B), g = Ir(this.long0 + Math.atan2(A.x, A.y), this.over), A.x = g, A.y = s, A) : (E = Math.atan2(A.x, A.y), h = Math.sqrt(A.x * A.x + A.y * A.y), Q = function(A, t, e, i, a, g) {
				const s = Math.atan((1 - g) * Math.tan(A)), I = Math.sin(s), r = Math.cos(s), o = Math.sin(e), n = Math.cos(e), B = Math.atan2(I, r * n), C = r * o, E = 1 - C * C, h = E * (a * a - a * (1 - g) * (a * (1 - g))) / (a * (1 - g) * (a * (1 - g))), Q = 1 + h / 16384 * (4096 + h * (h * (320 - 175 * h) - 768)), l = h / 1024 * (256 + h * (h * (74 - 47 * h) - 128));
				let c, u, f, d, w, y = i / (a * (1 - g) * Q), D = 100;
				do
					u = Math.cos(2 * B + y), f = Math.sin(y), d = Math.cos(y), w = l * f * (u + l / 4 * (d * (2 * u * u - 1) - l / 6 * u * (4 * f * f - 3) * (4 * u * u - 3))), c = y, y = i / (a * (1 - g) * Q) + w;
				while (Math.abs(y - c) > 1e-12 && --D > 0);
				if (0 === D) return {
					lat2: NaN,
					lon2: NaN
				};
				const m = I * f - r * d * n, S = g / 16 * E * (4 + g * (4 - 3 * E));
				return {
					lat2: Math.atan2(I * d + r * f * n, (1 - g) * Math.sqrt(C * C + m * m)),
					lon2: t + (Math.atan2(f * o, r * d - I * f * n) - (1 - S) * g * C * (y + S * f * (u + S * d * (2 * u * u - 1))))
				};
			}(this.lat0, this.long0, E, h, this.a, this.f), A.x = Q.lon2, A.y = Q.lat2, A);
		},
		names: ["Azimuthal_Equidistant", "aeqd"]
	}, en = {
		init: function() {
			this.sin_p14 = Math.sin(this.lat0), this.cos_p14 = Math.cos(this.lat0);
		},
		forward: function(A) {
			var t, e, i, a, g, s, I, r = A.x, o = A.y;
			return i = Ir(r - this.long0, this.over), t = Math.sin(o), e = Math.cos(o), a = Math.cos(i), ((g = this.sin_p14 * t + this.cos_p14 * e * a) > 0 || Math.abs(g) <= 1e-10) && (s = 1 * this.a * e * Math.sin(i), I = this.y0 + 1 * this.a * (this.cos_p14 * t - this.sin_p14 * e * a)), A.x = s, A.y = I, A;
		},
		inverse: function(A) {
			var t, e, i, a, g, s, I;
			return A.x -= this.x0, A.y -= this.y0, e = Jo((t = Math.sqrt(A.x * A.x + A.y * A.y)) / this.a), i = Math.sin(e), a = Math.cos(e), s = this.long0, Math.abs(t) <= 1e-10 ? (I = this.lat0, A.x = s, A.y = I, A) : (I = Jo(a * this.sin_p14 + A.y * i * this.cos_p14 / t), g = Math.abs(this.lat0) - DI, Math.abs(g) <= 1e-10 ? (s = this.lat0 >= 0 ? Ir(this.long0 + Math.atan2(A.x, -A.y), this.over) : Ir(this.long0 - Math.atan2(-A.x, A.y), this.over), A.x = s, A.y = I, A) : (s = Ir(this.long0 + Math.atan2(A.x * i, t * this.cos_p14 * a - A.y * this.sin_p14 * i), this.over), A.x = s, A.y = I, A));
		},
		names: ["ortho"]
	};
	function an(A, t, e, i) {
		var a;
		return A < 1e-10 ? (i.value = 1, a = 0) : (a = Math.atan2(t, e), Math.abs(a) <= pI ? i.value = 1 : a > pI && a <= DI + pI ? (i.value = 2, a -= DI) : a > DI + pI || a <= -(DI + pI) ? (i.value = 3, a = a >= 0 ? a - MI : a + MI) : (i.value = 4, a += DI)), a;
	}
	function gn(A, t) {
		var e = A + t;
		return e < -3.14159265359 ? e += GI : e > 3.14159265359 && (e -= GI), e;
	}
	var sn = {
		init: function() {
			this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, this.lat0 = this.lat0 || 0, this.long0 = this.long0 || 0, this.lat_ts = this.lat_ts || 0, this.title = this.title || "Quadrilateralized Spherical Cube", this.lat0 >= DI - pI / 2 ? this.face = 5 : this.lat0 <= -(DI - pI / 2) ? this.face = 6 : Math.abs(this.long0) <= pI ? this.face = 1 : Math.abs(this.long0) <= DI + pI ? this.face = this.long0 > 0 ? 2 : 4 : this.face = 3, 0 !== this.es && (this.one_minus_f = 1 - (this.a - this.b) / this.a, this.one_minus_f_squared = this.one_minus_f * this.one_minus_f);
		},
		forward: function(A) {
			var t, e, i, a, g, s, I = {
				x: 0,
				y: 0
			}, r = { value: 0 };
			if (A.x -= this.long0, t = 0 !== this.es ? Math.atan(this.one_minus_f_squared * Math.tan(A.y)) : A.y, e = A.x, 5 === this.face) a = DI - t, e >= pI && e <= DI + pI ? (r.value = 1, i = e - DI) : e > DI + pI || e <= -(DI + pI) ? (r.value = 2, i = e > 0 ? e - MI : e + MI) : e > -(DI + pI) && e <= -pI ? (r.value = 3, i = e + DI) : (r.value = 4, i = e);
			else if (6 === this.face) a = DI + t, e >= pI && e <= DI + pI ? (r.value = 1, i = -e + DI) : e < pI && e >= -pI ? (r.value = 2, i = -e) : e < -pI && e >= -(DI + pI) ? (r.value = 3, i = -e - DI) : (r.value = 4, i = e > 0 ? -e + MI : -e - MI);
			else {
				var o, n, B, C, E, h;
				2 === this.face ? e = gn(e, +DI) : 3 === this.face ? e = gn(e, +MI) : 4 === this.face && (e = gn(e, -DI)), C = Math.sin(t), E = Math.cos(t), h = Math.sin(e), o = E * Math.cos(e), n = E * h, B = C, 1 === this.face ? i = an(a = Math.acos(o), B, n, r) : 2 === this.face ? i = an(a = Math.acos(n), B, -o, r) : 3 === this.face ? i = an(a = Math.acos(-o), B, -n, r) : 4 === this.face ? i = an(a = Math.acos(-n), B, o, r) : (a = i = 0, r.value = 1);
			}
			return s = Math.atan(12 / MI * (i + Math.acos(Math.sin(i) * Math.cos(pI)) - DI)), g = Math.sqrt((1 - Math.cos(a)) / (Math.cos(s) * Math.cos(s)) / (1 - Math.cos(Math.atan(1 / Math.cos(i))))), 2 === r.value ? s += DI : 3 === r.value ? s += MI : 4 === r.value && (s += 1.5 * MI), I.x = g * Math.cos(s), I.y = g * Math.sin(s), I.x = I.x * this.a + this.x0, I.y = I.y * this.a + this.y0, A.x = I.x, A.y = I.y, A;
		},
		inverse: function(A) {
			var t, e, i, a, g, s, I, r, o, n, B, C, E = {
				lam: 0,
				phi: 0
			}, h = { value: 0 };
			if (A.x = (A.x - this.x0) / this.a, A.y = (A.y - this.y0) / this.a, e = Math.atan(Math.sqrt(A.x * A.x + A.y * A.y)), t = Math.atan2(A.y, A.x), A.x >= 0 && A.x >= Math.abs(A.y) ? h.value = 1 : A.y >= 0 && A.y >= Math.abs(A.x) ? (h.value = 2, t -= DI) : A.x < 0 && -A.x >= Math.abs(A.y) ? (h.value = 3, t = t < 0 ? t + MI : t - MI) : (h.value = 4, t += DI), o = MI / 12 * Math.tan(t), g = Math.sin(o) / (Math.cos(o) - 1 / Math.sqrt(2)), s = Math.atan(g), (I = 1 - (i = Math.cos(t)) * i * (a = Math.tan(e)) * a * (1 - Math.cos(Math.atan(1 / Math.cos(s))))) < -1 ? I = -1 : I > 1 && (I = 1), 5 === this.face) r = Math.acos(I), E.phi = DI - r, 1 === h.value ? E.lam = s + DI : 2 === h.value ? E.lam = s < 0 ? s + MI : s - MI : 3 === h.value ? E.lam = s - DI : E.lam = s;
			else if (6 === this.face) r = Math.acos(I), E.phi = r - DI, 1 === h.value ? E.lam = -s + DI : 2 === h.value ? E.lam = -s : 3 === h.value ? E.lam = -s - DI : E.lam = s < 0 ? -s - MI : -s + MI;
			else {
				var Q, l, c = I;
				o = c * c, Q = (o += (l = o >= 1 ? 0 : Math.sqrt(1 - o) * Math.sin(s)) * l) >= 1 ? 0 : Math.sqrt(1 - o), 2 === h.value ? (o = Q, Q = -l, l = o) : 3 === h.value ? (Q = -Q, l = -l) : 4 === h.value && (o = Q, Q = l, l = -o), 2 === this.face ? (o = c, c = -Q, Q = o) : 3 === this.face ? (c = -c, Q = -Q) : 4 === this.face && (o = c, c = Q, Q = -o), E.phi = Math.acos(-l) - DI, E.lam = Math.atan2(Q, c), 2 === this.face ? E.lam = gn(E.lam, -DI) : 3 === this.face ? E.lam = gn(E.lam, -MI) : 4 === this.face && (E.lam = gn(E.lam, +DI));
			}
			return 0 !== this.es && (n = E.phi < 0 ? 1 : 0, B = Math.tan(E.phi), C = this.b / Math.sqrt(B * B + this.one_minus_f_squared), E.phi = Math.atan(Math.sqrt(this.a * this.a - C * C) / (this.one_minus_f * C)), n && (E.phi = -E.phi)), E.lam += this.long0, A.x = E.lam, A.y = E.phi, A;
		},
		names: [
			"Quadrilateralized Spherical Cube",
			"Quadrilateralized_Spherical_Cube",
			"qsc"
		]
	}, In = [
		[
			1,
			22199e-21,
			-715515e-10,
			31103e-10
		],
		[
			.9986,
			-482243e-9,
			-24897e-9,
			-13309e-10
		],
		[
			.9954,
			-83103e-8,
			-448605e-10,
			-9.86701e-7
		],
		[
			.99,
			-.00135364,
			-59661e-9,
			36777e-10
		],
		[
			.9822,
			-.00167442,
			-449547e-11,
			-572411e-11
		],
		[
			.973,
			-.00214868,
			-903571e-10,
			1.8736e-8
		],
		[
			.96,
			-.00305085,
			-900761e-10,
			164917e-11
		],
		[
			.9427,
			-.00382792,
			-653386e-10,
			-26154e-10
		],
		[
			.9216,
			-.00467746,
			-10457e-8,
			481243e-11
		],
		[
			.8962,
			-.00536223,
			-323831e-10,
			-543432e-11
		],
		[
			.8679,
			-.00609363,
			-113898e-9,
			332484e-11
		],
		[
			.835,
			-.00698325,
			-640253e-10,
			9.34959e-7
		],
		[
			.7986,
			-.00755338,
			-500009e-10,
			9.35324e-7
		],
		[
			.7597,
			-.00798324,
			-35971e-9,
			-227626e-11
		],
		[
			.7186,
			-.00851367,
			-701149e-10,
			-86303e-10
		],
		[
			.6732,
			-.00986209,
			-199569e-9,
			191974e-10
		],
		[
			.6213,
			-.010418,
			883923e-10,
			624051e-11
		],
		[
			.5722,
			-.00906601,
			182e-6,
			624051e-11
		],
		[
			.5322,
			-.00677797,
			275608e-9,
			624051e-11
		]
	], rn = [
		[
			-520417e-23,
			.0124,
			121431e-23,
			-845284e-16
		],
		[
			.062,
			.0124,
			-1.26793e-9,
			422642e-15
		],
		[
			.124,
			.0124,
			5.07171e-9,
			-1.60604e-9
		],
		[
			.186,
			.0123999,
			-1.90189e-8,
			6.00152e-9
		],
		[
			.248,
			.0124002,
			7.10039e-8,
			-2.24e-8
		],
		[
			.31,
			.0123992,
			-2.64997e-7,
			8.35986e-8
		],
		[
			.372,
			.0124029,
			9.88983e-7,
			-3.11994e-7
		],
		[
			.434,
			.0123893,
			-369093e-11,
			-4.35621e-7
		],
		[
			.4958,
			.0123198,
			-102252e-10,
			-3.45523e-7
		],
		[
			.5571,
			.0121916,
			-154081e-10,
			-5.82288e-7
		],
		[
			.6176,
			.0119938,
			-241424e-10,
			-5.25327e-7
		],
		[
			.6769,
			.011713,
			-320223e-10,
			-5.16405e-7
		],
		[
			.7346,
			.0113541,
			-397684e-10,
			-6.09052e-7
		],
		[
			.7903,
			.0109107,
			-489042e-10,
			-104739e-11
		],
		[
			.8435,
			.0103431,
			-64615e-9,
			-1.40374e-9
		],
		[
			.8936,
			.00969686,
			-64636e-9,
			-8547e-9
		],
		[
			.9394,
			.00840947,
			-192841e-9,
			-42106e-10
		],
		[
			.9761,
			.00616527,
			-256e-6,
			-42106e-10
		],
		[
			1,
			.00328947,
			-319159e-9,
			-42106e-10
		]
	], on = .8487, nn = 1.3523, Bn = SI / 5, Cn = 1 / Bn, En = function(A, t) {
		return A[0] + t * (A[1] + t * (A[2] + t * A[3]));
	}, hn = {
		init: function() {
			this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, this.long0 = this.long0 || 0, this.es = 0, this.title = this.title || "Robinson";
		},
		forward: function(A) {
			var t = Ir(A.x - this.long0, this.over), e = Math.abs(A.y), i = Math.floor(e * Bn);
			i < 0 ? i = 0 : i >= 18 && (i = 17);
			var a = {
				x: En(In[i], e = SI * (e - Cn * i)) * t,
				y: En(rn[i], e)
			};
			return A.y < 0 && (a.y = -a.y), a.x = a.x * this.a * on + this.x0, a.y = a.y * this.a * nn + this.y0, a;
		},
		inverse: function(A) {
			var t = {
				x: (A.x - this.x0) / (this.a * on),
				y: Math.abs(A.y - this.y0) / (this.a * nn)
			};
			if (t.y >= 1) t.x /= In[18][0], t.y = A.y < 0 ? -DI : DI;
			else {
				var e = Math.floor(18 * t.y);
				for (e < 0 ? e = 0 : e >= 18 && (e = 17);;) if (rn[e][0] > t.y) --e;
				else {
					if (!(rn[e + 1][0] <= t.y)) break;
					++e;
				}
				var i = rn[e], a = 5 * (t.y - i[0]) / (rn[e + 1][0] - i[0]);
				a = function(A, t, e, i) {
					for (var a = t; i; --i) {
						var g = A(a);
						if (a -= g, Math.abs(g) < 1e-10) break;
					}
					return a;
				}(function(A) {
					return (En(i, A) - t.y) / function(A, t) {
						return A[1] + t * (2 * A[2] + 3 * t * A[3]);
					}(i, A);
				}, a, 0, 100), t.x /= En(In[e], a), t.y = (5 * e + a) * mI, A.y < 0 && (t.y = -t.y);
			}
			return t.x = Ir(t.x + this.long0, this.over), t;
		},
		names: ["Robinson", "robin"]
	}, Qn = {
		init: function() {
			this.name = "geocent";
		},
		forward: function(A) {
			return Rr(A, this.es, this.a);
		},
		inverse: function(A) {
			return Lr(A, this.es, this.a, this.b);
		},
		names: [
			"Geocentric",
			"geocentric",
			"geocent",
			"Geocent"
		]
	}, ln = {
		h: {
			def: 1e5,
			num: !0
		},
		azi: {
			def: 0,
			num: !0,
			degrees: !0
		},
		tilt: {
			def: 0,
			num: !0,
			degrees: !0
		},
		long0: {
			def: 0,
			num: !0
		},
		lat0: {
			def: 0,
			num: !0
		}
	}, cn = {
		init: function() {
			if (Object.keys(ln).forEach(function(A) {
				if (void 0 === this[A]) this[A] = ln[A].def;
				else {
					if (ln[A].num && isNaN(this[A])) throw new Error("Invalid parameter value, must be numeric " + A + " = " + this[A]);
					ln[A].num && (this[A] = parseFloat(this[A]));
				}
				ln[A].degrees && (this[A] = this[A] * mI);
			}.bind(this)), Math.abs(Math.abs(this.lat0) - DI) < 1e-10 ? this.mode = this.lat0 < 0 ? 1 : 0 : Math.abs(this.lat0) < 1e-10 ? this.mode = 2 : (this.mode = 3, this.sinph0 = Math.sin(this.lat0), this.cosph0 = Math.cos(this.lat0)), this.pn1 = this.h / this.a, this.pn1 <= 0 || this.pn1 > 1e10) throw new Error("Invalid height");
			this.p = 1 + this.pn1, this.rp = 1 / this.p, this.h1 = 1 / this.pn1, this.pfact = (this.p + 1) * this.h1, this.es = 0;
			var A = this.tilt, t = this.azi;
			this.cg = Math.cos(t), this.sg = Math.sin(t), this.cw = Math.cos(A), this.sw = Math.sin(A);
		},
		forward: function(A) {
			A.x -= this.long0;
			var t, e, i = Math.sin(A.y), a = Math.cos(A.y), g = Math.cos(A.x);
			switch (this.mode) {
				case 3:
					e = this.sinph0 * i + this.cosph0 * a * g;
					break;
				case 2:
					e = a * g;
					break;
				case 1:
					e = -i;
					break;
				case 0: e = i;
			}
			switch (t = (e = this.pn1 / (this.p - e)) * a * Math.sin(A.x), this.mode) {
				case 3:
					e *= this.cosph0 * i - this.sinph0 * a * g;
					break;
				case 2:
					e *= i;
					break;
				case 0:
					e *= -a * g;
					break;
				case 1: e *= a * g;
			}
			var s = e * this.cg + t * this.sg, I = 1 / (s * this.sw * this.h1 + this.cw);
			return t = (t * this.cg - e * this.sg) * this.cw * I, e = s * I, A.x = t * this.a, A.y = e * this.a, A;
		},
		inverse: function(A) {
			A.x /= this.a, A.y /= this.a;
			var t, e, i = {
				x: A.x,
				y: A.y
			}, a = 1 / (this.pn1 - A.y * this.sw);
			t = this.pn1 * A.x * a, e = this.pn1 * A.y * this.cw * a, A.x = t * this.cg + e * this.sg, A.y = e * this.cg - t * this.sg;
			var g = lo(A.x, A.y);
			if (Math.abs(g) < 1e-10) i.x = 0, i.y = A.y;
			else {
				var s, I = 1 - g * g * this.pfact;
				switch (I = (this.p - Math.sqrt(I)) / (this.pn1 / g + g / this.pn1), s = Math.sqrt(1 - I * I), this.mode) {
					case 3:
						i.y = Math.asin(s * this.sinph0 + A.y * I * this.cosph0 / g), A.y = (s - this.sinph0 * Math.sin(i.y)) * g, A.x *= I * this.cosph0;
						break;
					case 2:
						i.y = Math.asin(A.y * I / g), A.y = s * g, A.x *= I;
						break;
					case 0:
						i.y = Math.asin(s), A.y = -A.y;
						break;
					case 1: i.y = -Math.asin(s);
				}
				i.x = Math.atan2(A.x, A.y);
			}
			return A.x = i.x + this.long0, A.y = i.y, A;
		},
		names: ["Tilted_Perspective", "tpers"]
	}, un = {
		init: function() {
			if (this.flip_axis = "x" === this.sweep ? 1 : 0, this.h = Number(this.h), this.radius_g_1 = this.h / this.a, this.radius_g_1 <= 0 || this.radius_g_1 > 1e10) throw new Error();
			if (this.radius_g = 1 + this.radius_g_1, this.C = this.radius_g * this.radius_g - 1, 0 !== this.es) {
				var A = 1 - this.es, t = 1 / A;
				this.radius_p = Math.sqrt(A), this.radius_p2 = A, this.radius_p_inv2 = t, this.shape = "ellipse";
			} else this.radius_p = 1, this.radius_p2 = 1, this.radius_p_inv2 = 1, this.shape = "sphere";
			this.title || (this.title = "Geostationary Satellite View");
		},
		forward: function(A) {
			var t, e, i, a, g = A.x, s = A.y;
			if (g -= this.long0, "ellipse" === this.shape) {
				s = Math.atan(this.radius_p2 * Math.tan(s));
				var I = this.radius_p / lo(this.radius_p * Math.cos(s), Math.sin(s));
				if (e = I * Math.cos(g) * Math.cos(s), i = I * Math.sin(g) * Math.cos(s), a = I * Math.sin(s), (this.radius_g - e) * e - i * i - a * a * this.radius_p_inv2 < 0) return A.x = NaN, A.y = NaN, A;
				t = this.radius_g - e, this.flip_axis ? (A.x = this.radius_g_1 * Math.atan(i / lo(a, t)), A.y = this.radius_g_1 * Math.atan(a / t)) : (A.x = this.radius_g_1 * Math.atan(i / t), A.y = this.radius_g_1 * Math.atan(a / lo(i, t)));
			} else "sphere" === this.shape && (t = Math.cos(s), e = Math.cos(g) * t, i = Math.sin(g) * t, a = Math.sin(s), t = this.radius_g - e, this.flip_axis ? (A.x = this.radius_g_1 * Math.atan(i / lo(a, t)), A.y = this.radius_g_1 * Math.atan(a / t)) : (A.x = this.radius_g_1 * Math.atan(i / t), A.y = this.radius_g_1 * Math.atan(a / lo(i, t))));
			return A.x = A.x * this.a, A.y = A.y * this.a, A;
		},
		inverse: function(A) {
			var t, e, i, a, g = -1, s = 0, I = 0;
			if (A.x = A.x / this.a, A.y = A.y / this.a, "ellipse" === this.shape) {
				this.flip_axis ? (I = Math.tan(A.y / this.radius_g_1), s = Math.tan(A.x / this.radius_g_1) * lo(1, I)) : (s = Math.tan(A.x / this.radius_g_1), I = Math.tan(A.y / this.radius_g_1) * lo(1, s));
				var r = I / this.radius_p;
				if (t = s * s + r * r + g * g, (i = (e = 2 * this.radius_g * g) * e - 4 * t * this.C) < 0) return A.x = NaN, A.y = NaN, A;
				a = (-e - Math.sqrt(i)) / (2 * t), g = this.radius_g + a * g, s *= a, I *= a, A.x = Math.atan2(s, g), A.y = Math.atan(I * Math.cos(A.x) / g), A.y = Math.atan(this.radius_p_inv2 * Math.tan(A.y));
			} else if ("sphere" === this.shape) {
				if (this.flip_axis ? (I = Math.tan(A.y / this.radius_g_1), s = Math.tan(A.x / this.radius_g_1) * Math.sqrt(1 + I * I)) : (s = Math.tan(A.x / this.radius_g_1), I = Math.tan(A.y / this.radius_g_1) * Math.sqrt(1 + s * s)), t = s * s + I * I + g * g, (i = (e = 2 * this.radius_g * g) * e - 4 * t * this.C) < 0) return A.x = NaN, A.y = NaN, A;
				a = (-e - Math.sqrt(i)) / (2 * t), g = this.radius_g + a * g, s *= a, I *= a, A.x = Math.atan2(s, g), A.y = Math.atan(I * Math.cos(A.x) / g);
			}
			return A.x = A.x + this.long0, A;
		},
		names: [
			"Geostationary Satellite View",
			"Geostationary_Satellite",
			"geos"
		]
	}, fn = 1.340264, dn = -.081106, wn = 893e-6, yn = .003796, Dn = Math.sqrt(3) / 2, mn = {
		init: function() {
			this.es = 0, this.long0 = void 0 !== this.long0 ? this.long0 : 0, this.x0 = void 0 !== this.x0 ? this.x0 : 0, this.y0 = void 0 !== this.y0 ? this.y0 : 0;
		},
		forward: function(A) {
			var t = Ir(A.x - this.long0, this.over), e = A.y, i = Math.asin(Dn * Math.sin(e)), a = i * i, g = a * a * a;
			return A.x = t * Math.cos(i) / (Dn * (fn + 3 * dn * a + g * (7 * wn + 9 * yn * a))), A.y = i * (fn + dn * a + g * (wn + yn * a)), A.x = this.a * A.x + this.x0, A.y = this.a * A.y + this.y0, A;
		},
		inverse: function(A) {
			A.x = (A.x - this.x0) / this.a, A.y = (A.y - this.y0) / this.a;
			for (var t, e, i, a = A.y, g = 0; g < 12 && (a -= i = (a * (fn + dn * (t = a * a) + (e = t * t * t) * (wn + yn * t)) - A.y) / (fn + 3 * dn * t + e * (7 * wn + 9 * yn * t)), !(Math.abs(i) < 1e-9)); ++g);
			return e = (t = a * a) * t * t, A.x = Dn * A.x * (fn + 3 * dn * t + e * (7 * wn + 9 * yn * t)) / Math.cos(a), A.y = Math.asin(Math.sin(a) / Dn), A.x = Ir(A.x + this.long0, this.over), A;
		},
		names: [
			"eqearth",
			"Equal Earth",
			"Equal_Earth"
		]
	}, Sn = 1e-10;
	function pn(A) {
		var t, e = Ir(A.x - (this.long0 || 0), this.over), i = A.y, a = this.am1 + this.m1 - Co(i, g = Math.sin(i), t = Math.cos(i), this.en), g = t * e / (a * Math.sqrt(1 - this.es * g * g));
		return A.x = a * Math.sin(g), A.y = this.am1 - a * Math.cos(g), A.x = this.a * A.x + (this.x0 || 0), A.y = this.a * A.y + (this.y0 || 0), A;
	}
	function Gn(A) {
		A.x = (A.x - (this.x0 || 0)) / this.a, A.y = (A.y - (this.y0 || 0)) / this.a;
		var t, e, i = lo(A.x, A.y = this.am1 - A.y), a = Eo(this.am1 + this.m1 - i, this.es, this.en);
		if ((t = Math.abs(a)) < DI) t = Math.sin(a), e = i * Math.atan2(A.x, A.y) * Math.sqrt(1 - this.es * t * t) / Math.cos(a);
		else {
			if (!(Math.abs(t - DI) <= Sn)) throw new Error();
			e = 0;
		}
		return A.x = Ir(e + (this.long0 || 0), this.over), A.y = xo(a), A;
	}
	function Mn(A) {
		var t, e = Ir(A.x - (this.long0 || 0), this.over), i = A.y, a = this.cphi1 + this.phi1 - i;
		return Math.abs(a) > Sn ? (A.x = a * Math.sin(t = e * Math.cos(i) / a), A.y = this.cphi1 - a * Math.cos(t)) : A.x = A.y = 0, A.x = this.a * A.x + (this.x0 || 0), A.y = this.a * A.y + (this.y0 || 0), A;
	}
	function Nn(A) {
		var t, e;
		A.x = (A.x - (this.x0 || 0)) / this.a, A.y = (A.y - (this.y0 || 0)) / this.a;
		var i = lo(A.x, A.y = this.cphi1 - A.y);
		if (e = this.cphi1 + this.phi1 - i, Math.abs(e) > DI) throw new Error();
		return t = Math.abs(Math.abs(e) - DI) <= Sn ? 0 : i * Math.atan2(A.x, A.y) / Math.cos(e), A.x = Ir(t + (this.long0 || 0), this.over), A.y = xo(e), A;
	}
	var _n = {
		init: function() {
			var A;
			if (this.phi1 = this.lat1, Math.abs(this.phi1) < Sn) throw new Error();
			this.es ? (this.en = Bo(this.es), this.m1 = Co(this.phi1, this.am1 = Math.sin(this.phi1), A = Math.cos(this.phi1), this.en), this.am1 = A / (Math.sqrt(1 - this.es * this.am1 * this.am1) * this.am1), this.inverse = Gn, this.forward = pn) : (Math.abs(this.phi1) + Sn >= DI ? this.cphi1 = 0 : this.cphi1 = 1 / Math.tan(this.phi1), this.inverse = Nn, this.forward = Mn);
		},
		names: ["bonne", "Bonne (Werner lat_1=90)"]
	};
	const kn = {
		OBLIQUE: {
			forward: function(A, t) {
				let { x: e, y: i } = t;
				e += A.long0;
				const a = Math.cos(e), g = Math.sin(i), s = Math.cos(i);
				t.x = Ir(Math.atan2(s * Math.sin(e), A.sphip * s * a + A.cphip * g) + A.lamp), t.y = Math.asin(A.sphip * g - A.cphip * s * a);
				const I = A.obliqueProjection.forward(t);
				return A.isIdentity && (I.x *= SI, I.y *= SI), I;
			},
			inverse: function(A, t) {
				A.isIdentity && (t.x *= mI, t.y *= mI);
				let { x: e, y: i } = A.obliqueProjection.inverse(t);
				if (e < Number.MAX_VALUE) {
					e -= A.lamp;
					const a = Math.cos(e), g = Math.sin(i), s = Math.cos(i);
					t.x = Math.atan2(s * Math.sin(e), A.sphip * s * a - A.cphip * g), t.y = Math.asin(A.sphip * g + A.cphip * s * a);
				}
				return t.x = Ir(t.x + A.long0), t;
			}
		},
		TRANSVERSE: {
			forward: function(A, t) {
				let { x: e, y: i } = t;
				e += A.long0;
				const a = Math.cos(i), g = Math.cos(e);
				t.x = Ir(Math.atan2(a * Math.sin(e), Math.sin(i)) + A.lamp), t.y = Math.asin(-1 * a * g);
				const s = A.obliqueProjection.forward(t);
				return A.isIdentity && (s.x *= SI, s.y *= SI), s;
			},
			inverse: function(A, t) {
				A.isIdentity && (t.x *= mI, t.y *= mI);
				let { x: e, y: i } = A.obliqueProjection.inverse(t);
				if (e < Number.MAX_VALUE) {
					const a = Math.cos(i);
					e -= A.lamp, t.x = Math.atan2(a * Math.sin(e), -1 * Math.sin(i)), t.y = Math.asin(a * Math.cos(e));
				}
				return t.x = Ir(t.x + A.long0), t;
			}
		}
	}, bn = {
		ROTATE: {
			o_alpha: "oAlpha",
			o_lon_c: "oLongC",
			o_lat_c: "oLatC"
		},
		NEW_POLE: {
			o_lat_p: "oLatP",
			o_lon_p: "oLongP"
		},
		NEW_EQUATOR: {
			o_lon_1: "oLong1",
			o_lat_1: "oLat1",
			o_lon_2: "oLong2",
			o_lat_2: "oLat2"
		}
	};
	var Fn = {
		init: function() {
			if (this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, this.long0 = this.long0 || 0, this.title = this.title || "General Oblique Transformation", this.isIdentity = Br.includes(this.o_proj), !this.o_proj) throw new Error("Missing parameter: o_proj");
			if ("ob_tran" === this.o_proj) throw new Error("Invalid value for o_proj: " + this.o_proj);
			const A = Fr(this.projStr.replace("+proj=ob_tran", "").replace("+o_proj=", "+proj=").trim());
			if (!A) throw new Error("Invalid parameter: o_proj. Unknown projection " + this.o_proj);
			let t;
			A.long0 = 0, this.obliqueProjection = A;
			const e = Object.keys(bn), i = (A) => {
				if (void 0 === this[A]) return;
				const t = parseFloat(this[A]) * mI;
				if (isNaN(t)) throw new Error("Invalid value for " + A + ": " + this[A]);
				return t;
			};
			for (let s = 0; s < e.length; s++) {
				const A = e[s], a = bn[A], g = Object.entries(a);
				if (g.some(([A]) => void 0 !== this[A])) {
					t = a;
					for (let A = 0; A < g.length; A++) {
						const [t, e] = g[A], a = i(t);
						if (void 0 === a) throw new Error("Missing parameter: " + t + ".");
						this[e] = a;
					}
					break;
				}
			}
			if (!t) throw new Error("No valid parameters provided for ob_tran projection.");
			const { lamp: a, phip: g } = function(A, t) {
				let e, i;
				if (t === bn.ROTATE) {
					let t = A.oLongC, a = A.oLatC, g = A.oAlpha;
					if (Math.abs(Math.abs(a) - DI) <= 1e-10) throw new Error("Invalid value for o_lat_c: " + A.o_lat_c + " should be < 90°");
					i = t + Math.atan2(-1 * Math.cos(g), -1 * Math.sin(g) * Math.sin(a)), e = Math.asin(Math.cos(a) * Math.sin(g));
				} else if (t === bn.NEW_POLE) i = A.oLongP, e = A.oLatP;
				else {
					let t = A.oLong1, a = A.oLat1, g = A.oLong2, s = A.oLat2, I = Math.abs(a);
					if (Math.abs(a) > DI - 1e-10) throw new Error("Invalid value for o_lat_1: " + A.o_lat_1 + " should be < 90°");
					if (Math.abs(s) > DI - 1e-10) throw new Error("Invalid value for o_lat_2: " + A.o_lat_2 + " should be < 90°");
					if (Math.abs(a - s) < 1e-10) throw new Error("Invalid value for o_lat_1 and o_lat_2: o_lat_1 should be different from o_lat_2");
					if (I < 1e-10) throw new Error("Invalid value for o_lat_1: o_lat_1 should be different from zero");
					i = Math.atan2(Math.cos(a) * Math.sin(s) * Math.cos(t) - Math.sin(a) * Math.cos(s) * Math.cos(g), Math.sin(a) * Math.cos(s) * Math.sin(g) - Math.cos(a) * Math.sin(s) * Math.sin(t)), e = Math.atan(-1 * Math.cos(i - t) / Math.tan(a));
				}
				return {
					lamp: i,
					phip: e
				};
			}(this, t);
			this.lamp = a, Math.abs(g) > 1e-10 ? (this.cphip = Math.cos(g), this.sphip = Math.sin(g), this.projectionType = kn.OBLIQUE) : this.projectionType = kn.TRANSVERSE;
		},
		forward: function(A) {
			return this.projectionType.forward(this, A);
		},
		inverse: function(A) {
			return this.projectionType.inverse(this, A);
		},
		names: [
			"General Oblique Transformation",
			"General_Oblique_Transformation",
			"ob_tran"
		]
	};
	const Rn = Object.assign(function(A, t, e) {
		var i, a, g, s = !1;
		return void 0 === t ? (a = Tr(A), i = Pr, s = !0) : (void 0 !== t.x || Array.isArray(t)) && (e = t, a = Tr(A), i = Pr, s = !0), i || (i = Tr(A)), a || (a = Tr(t)), e ? Or(i, a, e) : (g = {
			forward: function(A, t) {
				return Or(i, a, A, t);
			},
			inverse: function(A, t) {
				return Or(a, i, A, t);
			}
		}, s && (g.oProj = a), g);
	}, {
		defaultDatum: "WGS84",
		Proj: Fr,
		WGS84: new Fr("WGS84"),
		Point: Io,
		toPoint: qr,
		defs: er,
		nadgrid: function(A, t, e) {
			return t instanceof ArrayBuffer ? function(A, t, e) {
				var i = !0;
				void 0 !== e && !1 === e.includeErrorFields && (i = !1);
				var a = new DataView(t), g = function(A) {
					var t = A.getInt32(8, !1);
					return 11 !== t && (11 !== (t = A.getInt32(8, !0)) && console.warn("Failed to detect nadgrid endian-ness, defaulting to little-endian"), !0);
				}(a), s = function(A, t) {
					return {
						nFields: A.getInt32(8, t),
						nSubgridFields: A.getInt32(24, t),
						nSubgrids: A.getInt32(40, t),
						shiftType: Mr(A, 56, 64).trim(),
						fromSemiMajorAxis: A.getFloat64(120, t),
						fromSemiMinorAxis: A.getFloat64(136, t),
						toSemiMajorAxis: A.getFloat64(152, t),
						toSemiMinorAxis: A.getFloat64(168, t)
					};
				}(a, g), I = {
					header: s,
					subgrids: Nr(a, s, g, i)
				};
				return Dr[A] = I, I;
			}(A, t, e) : { ready: mr(A, t) };
		},
		transform: Jr,
		mgrs: Xr,
		version: "__VERSION__"
	});
	(function(A) {
		A.Proj.projections.add(ho), A.Proj.projections.add(fo), A.Proj.projections.add(wo), A.Proj.projections.add(mo), A.Proj.projections.add(po), A.Proj.projections.add(Go), A.Proj.projections.add(No), A.Proj.projections.add(_o), A.Proj.projections.add(ko), A.Proj.projections.add(Ko), A.Proj.projections.add(Ho), A.Proj.projections.add(Po), A.Proj.projections.add(Oo), A.Proj.projections.add(To), A.Proj.projections.add(jo), A.Proj.projections.add(zo), A.Proj.projections.add(Zo), A.Proj.projections.add(Wo), A.Proj.projections.add(Vo), A.Proj.projections.add(Xo), A.Proj.projections.add($o), A.Proj.projections.add(An), A.Proj.projections.add(tn), A.Proj.projections.add(en), A.Proj.projections.add(sn), A.Proj.projections.add(hn), A.Proj.projections.add(Qn), A.Proj.projections.add(cn), A.Proj.projections.add(un), A.Proj.projections.add(mn), A.Proj.projections.add(_n), A.Proj.projections.add(Fn);
	})(Rn);
	const Ln = Object.freeze({
		HELMERT: "helmert",
		AFIM: "afim",
		PROJETIVA: "projetiva",
		POLINOMIO2: "polinomio2",
		SPLINE: "spline"
	}), Un = Object.freeze({
		[Ln.HELMERT]: 2,
		[Ln.AFIM]: 3,
		[Ln.PROJETIVA]: 4,
		[Ln.POLINOMIO2]: 6,
		[Ln.SPLINE]: 3
	}), vn = (Object.freeze([
		Ln.HELMERT,
		Ln.AFIM,
		Ln.PROJETIVA,
		Ln.POLINOMIO2,
		Ln.SPLINE
	]), Object.freeze({
		POUCOS_PONTOS: "poucos_pontos",
		REPETIDO: "repetido",
		ALINHADOS: "alinhados",
		INDETERMINADO: "indeterminado",
		DOBRA: "dobra",
		ESPELHADA: "espelhada",
		DESCONHECIDA: "desconhecida"
	}));
	function xn(A, t) {
		const e = A.length, i = A[0].length, a = t[0].length, g = A.map((A) => A.slice()), s = t.map((A) => A.slice());
		if (e < i) return {
			x: null,
			deficiente: !0
		};
		for (let o = 0; o < i; o += 1) {
			let A = 0;
			for (let i = o; i < e; i += 1) A += g[i][o] * g[i][o];
			if (A = Math.sqrt(A), 0 === A) continue;
			const t = g[o][o] > 0 ? -A : A, I = new Array(e).fill(0);
			I[o] = g[o][o] - t;
			for (let i = o + 1; i < e; i += 1) I[i] = g[i][o];
			let r = 0;
			for (let i = o; i < e; i += 1) r += I[i] * I[i];
			if (0 !== r) {
				for (let A = o; A < i; A += 1) {
					let t = 0;
					for (let i = o; i < e; i += 1) t += I[i] * g[i][A];
					t = 2 * t / r;
					for (let i = o; i < e; i += 1) g[i][A] -= t * I[i];
				}
				for (let A = 0; A < a; A += 1) {
					let t = 0;
					for (let i = o; i < e; i += 1) t += I[i] * s[i][A];
					t = 2 * t / r;
					for (let i = o; i < e; i += 1) s[i][A] -= t * I[i];
				}
			}
		}
		let I = 0;
		for (let o = 0; o < i; o += 1) I = Math.max(I, Math.abs(g[o][o]));
		for (let o = 0; o < i; o += 1) if (!(Math.abs(g[o][o]) > 1e-9 * I)) return {
			x: null,
			deficiente: !0
		};
		const r = Array.from({ length: i }, () => new Array(a).fill(0));
		for (let o = 0; o < a; o += 1) for (let A = i - 1; A >= 0; A -= 1) {
			let t = s[A][o];
			for (let e = A + 1; e < i; e += 1) t -= g[A][e] * r[e][o];
			r[A][o] = t / g[A][A];
		}
		return {
			x: r,
			deficiente: !1
		};
	}
	function Yn(A, t) {
		const e = A.length, i = t[0].length, a = A.map((A, e) => [...A, ...t[e]]);
		let g = 0;
		for (const I of A) for (const A of I) g = Math.max(g, Math.abs(A));
		for (let I = 0; I < e; I += 1) {
			let A = I;
			for (let t = I + 1; t < e; t += 1) Math.abs(a[t][I]) > Math.abs(a[A][I]) && (A = t);
			if (!(Math.abs(a[A][I]) > 1e-9 * g)) return null;
			[a[I], a[A]] = [a[A], a[I]];
			for (let t = I + 1; t < e; t += 1) {
				const A = a[t][I] / a[I][I];
				if (0 !== A) for (let g = I; g < e + i; g += 1) a[t][g] -= A * a[I][g];
			}
		}
		const s = Array.from({ length: e }, () => new Array(i).fill(0));
		for (let I = 0; I < i; I += 1) for (let A = e - 1; A >= 0; A -= 1) {
			let t = a[A][e + I];
			for (let i = A + 1; i < e; i += 1) t -= a[A][i] * s[i][I];
			s[A][I] = t / a[A][A];
		}
		return s;
	}
	function Kn(A) {
		return Array.from({ length: A }, (t, e) => Array.from({ length: A }, (A, t) => e === t ? 1 : 0));
	}
	function qn(A, t) {
		const e = A[0].length, i = new Float64Array(e);
		for (let a = 0; a < t.length; a += 1) {
			if (!t[a]) continue;
			const g = A[a];
			for (let A = 0; A < e; A += 1) i[A] += t[a] * g[A];
		}
		return i;
	}
	function Hn(A) {
		const t = new Float64Array(2 * A.length), e = new Float64Array(2 * A.length);
		for (let i = 0; i < A.length; i += 1) t[2 * i] = A[i], e[2 * i + 1] = A[i];
		return {
			wx: t,
			wy: e
		};
	}
	const Jn = 1e-6;
	function Pn(A, t) {
		const e = A.length;
		let i = 0, a = 0;
		for (let s = 0; s < e; s += 1) i += A[s], a += t[s];
		i /= e, a /= e;
		let g = 0;
		for (let s = 0; s < e; s += 1) g += (A[s] - i) ** 2 + (t[s] - a) ** 2;
		return g = Math.sqrt(g / e), {
			mx: i,
			my: a,
			s: g > 0 ? Math.SQRT2 / g : 1
		};
	}
	function On(A, t, e, i, a) {
		const g = 1 === a ? (A, t) => [
			1,
			A,
			t
		] : (A, t) => [
			1,
			A,
			t,
			A * A,
			A * t,
			t * t
		], s = A.map((A, e) => g(A, t[e])), { x: I, deficiente: r } = xn(s, e.map((A, t) => [A, i[t]]));
		if (r) return null;
		const o = I.map((A) => A[0]), n = I.map((A) => A[1]);
		let B = null;
		const C = (A, t) => (B ?? (B = xn(s, Kn(s.length)).x), Hn(qn(B, g(A, t)))), E = (A, t) => {
			const e = g(A, t);
			let i = 0, a = 0;
			for (let g = 0; g < e.length; g += 1) i += o[g] * e[g], a += n[g] * e[g];
			return [i, a];
		};
		if (1 !== a) return {
			direta: E,
			pesos: C
		};
		const [h, Q, l] = o, [c, u, f] = n, d = Q * f - l * u;
		return d ? {
			direta: E,
			pesos: C,
			inversa: (A, t) => {
				const e = A - h, i = t - c;
				return [(f * e - l * i) / d, (-u * e + Q * i) / d];
			}
		} : null;
	}
	function Tn(A, t, e, i) {
		const a = [], g = [];
		for (let C = 0; C < A.length; C += 1) a.push([
			A[C],
			t[C],
			1,
			0,
			0,
			0,
			-e[C] * A[C],
			-e[C] * t[C]
		]), g.push([e[C]]), a.push([
			0,
			0,
			0,
			A[C],
			t[C],
			1,
			-i[C] * A[C],
			-i[C] * t[C]
		]), g.push([i[C]]);
		const { x: s, deficiente: I } = xn(a, g);
		if (I) return null;
		const r = [...s.map((A) => A[0]), 1], o = function(A) {
			const [t, e, i, a, g, s, I, r, o] = A, n = g * o - s * r, B = -(a * o - s * I), C = a * r - g * I, E = t * n + e * B + i * C;
			return E ? [
				n / E,
				-(e * o - i * r) / E,
				(e * s - i * g) / E,
				B / E,
				(t * o - i * I) / E,
				-(t * s - i * a) / E,
				C / E,
				-(t * r - e * I) / E,
				(t * g - e * a) / E
			] : null;
		}(r);
		if (!o) return null;
		const n = (A, t, e) => {
			const i = A[6] * t + A[7] * e + A[8];
			return [(A[0] * t + A[1] * e + A[2]) / i, (A[3] * t + A[4] * e + A[5]) / i];
		};
		let B = null;
		return {
			h: r,
			direta: (A, t) => n(r, A, t),
			inversa: (A, t) => n(o, A, t),
			pesos: (a, g) => {
				if (!B) {
					B = [];
					for (let a = 0; a < A.length; a += 1) for (const g of [0, 1]) {
						const s = 0 === g ? e.map((A, t) => t === a ? A + Jn : A) : e, I = 1 === g ? i.map((A, t) => t === a ? A + Jn : A) : i;
						B.push(Tn(A, t, s, I)?.h ?? r);
					}
				}
				const [s, I] = n(r, a, g), o = new Float64Array(B.length), C = new Float64Array(B.length);
				return B.forEach((A, t) => {
					const [e, i] = n(A, a, g);
					o[t] = (e - s) / Jn, C[t] = (i - I) / Jn;
				}), {
					wx: o,
					wy: C
				};
			}
		};
	}
	const jn = (A) => A > 0 ? .5 * A * Math.log(A) : 0;
	function zn(A, t) {
		const e = A.length;
		let i = 0, a = 0;
		for (let C = 0; C < e; C += 1) i += A[C], a += t[C];
		i /= e, a /= e;
		let g = 0, s = 0, I = 0;
		for (let C = 0; C < e; C += 1) {
			const e = A[C] - i, r = t[C] - a;
			g += e * e, s += r * r, I += e * r;
		}
		const r = (g + s) / 2, o = Math.sqrt(((g - s) / 2) ** 2 + I * I), n = r + o, B = Math.max(0, r - o);
		return n > 0 ? Math.sqrt(B / n) : 0;
	}
	function Zn(A, t, e = {}) {
		const i = function(A, t) {
			const e = Un[t];
			if (!e) return { codigo: vn.DESCONHECIDA };
			const i = A.length;
			if (i < e) return {
				codigo: vn.POUCOS_PONTOS,
				minimo: e,
				faltam: e - i
			};
			const a = Pn(A.map((A) => A.x), A.map((A) => A.y));
			for (let g = 0; g < i; g += 1) for (let t = g + 1; t < i; t += 1) {
				if (Math.hypot(A[g].c - A[t].c, A[g].l - A[t].l) < .5) return {
					codigo: vn.REPETIDO,
					lado: "imagem",
					pontos: [g, t]
				};
				if (Math.hypot(A[g].x - A[t].x, A[g].y - A[t].y) * a.s < 1e-4 * Math.SQRT2) return {
					codigo: vn.REPETIDO,
					lado: "mapa",
					pontos: [g, t]
				};
			}
			if (t === Ln.HELMERT) return null;
			for (const [g, s, I] of [[
				"imagem",
				A.map((A) => A.c),
				A.map((A) => A.l)
			], [
				"mapa",
				A.map((A) => A.x),
				A.map((A) => A.y)
			]]) {
				if (zn(s, I) < .02) return {
					codigo: vn.ALINHADOS,
					lado: g
				};
				if (t === Ln.PROJETIVA && i === e) for (let A = 0; A < i; A += 1) {
					const t = [
						0,
						1,
						2,
						3
					].filter((t) => t !== A);
					if (zn(t.map((A) => s[A]), t.map((A) => I[A])) < .02) return {
						codigo: vn.ALINHADOS,
						lado: g,
						pontos: t
					};
				}
			}
			return null;
		}(A, t);
		if (i) return {
			ok: !1,
			recusa: i
		};
		const a = Pn(A.map((A) => A.c), A.map((A) => A.l)), g = Pn(A.map((A) => A.x), A.map((A) => A.y)), s = A.map((A) => (A.c - a.mx) * a.s), I = A.map((A) => (A.l - a.my) * a.s), r = A.map((A) => (A.x - g.mx) * g.s), o = A.map((A) => (A.y - g.my) * g.s);
		let n = null;
		if (t === Ln.HELMERT ? n = function(A, t, e, i) {
			const a = [], g = [];
			for (let h = 0; h < A.length; h += 1) a.push([
				A[h],
				t[h],
				1,
				0
			]), g.push([e[h]]), a.push([
				-t[h],
				A[h],
				0,
				1
			]), g.push([i[h]]);
			const { x: s, deficiente: I } = xn(a, g);
			if (I) return null;
			const [r, o, n, B] = s.map((A) => A[0]), C = r * r + o * o;
			let E = null;
			return {
				direta: (A, t) => [r * A + o * t + n, o * A - r * t + B],
				inversa: (A, t) => {
					const e = A - n, i = t - B;
					return [(r * e + o * i) / C, (o * e - r * i) / C];
				},
				pesos: (A, t) => (E ?? (E = xn(a, Kn(a.length)).x), {
					wx: qn(E, [
						A,
						t,
						1,
						0
					]),
					wy: qn(E, [
						-t,
						A,
						0,
						1
					])
				})
			};
		}(s, I, r, o) : t === Ln.AFIM ? n = On(s, I, r, o, 1) : t === Ln.POLINOMIO2 ? n = On(s, I, r, o, 2) : t === Ln.PROJETIVA ? n = Tn(s, I, r, o) : t === Ln.SPLINE && (n = function(A, t, e, i) {
			const a = A.length, g = Array.from({ length: a + 3 }, () => new Array(a + 3).fill(0)), s = Array.from({ length: a + 3 }, () => [0, 0]);
			for (let n = 0; n < a; n += 1) {
				for (let e = 0; e < a; e += 1) g[n][e] = jn((A[n] - A[e]) ** 2 + (t[n] - t[e]) ** 2);
				g[n][a] = 1, g[n][a + 1] = A[n], g[n][a + 2] = t[n], g[a][n] = 1, g[a + 1][n] = A[n], g[a + 2][n] = t[n], s[n] = [e[n], i[n]];
			}
			const I = Yn(g, s);
			if (!I) return null;
			let r = null, o = null;
			return {
				pesos: (e, i) => {
					r ?? (r = Yn(g, Array.from({ length: a + 3 }, (A, t) => Array.from({ length: a }, (A, e) => t === e ? 1 : 0))));
					const s = new Float64Array(a), I = A.map((A, a) => jn((e - A) ** 2 + (i - t[a]) ** 2));
					for (let A = 0; A < a; A += 1) {
						let t = r[a][A] + r[a + 1][A] * e + r[a + 2][A] * i;
						for (let e = 0; e < a; e += 1) t += I[e] * r[e][A];
						s[A] = t;
					}
					return Hn(s);
				},
				deixarUmDeFora: () => (o ?? (o = Yn(g, Kn(a + 3))), o ? A.map((A, t) => [-I[t][0] / o[t][t], -I[t][1] / o[t][t]]) : null),
				direta: (e, i) => {
					let g = I[a][0] + I[a + 1][0] * e + I[a + 2][0] * i, s = I[a][1] + I[a + 1][1] * e + I[a + 2][1] * i;
					for (let r = 0; r < a; r += 1) {
						const a = jn((e - A[r]) ** 2 + (i - t[r]) ** 2);
						g += I[r][0] * a, s += I[r][1] * a;
					}
					return [g, s];
				}
			};
		}(s, I, r, o)), !n) return {
			ok: !1,
			recusa: { codigo: vn.INDETERMINADO }
		};
		if (!n.inversa) {
			const A = On(s, I, r, o, 1);
			if (!A) return {
				ok: !1,
				recusa: { codigo: vn.INDETERMINADO }
			};
			n.inversa = function(A, t) {
				const e = 1e-6;
				return (i, a) => {
					let [g, s] = t(i, a);
					for (let t = 0; t < 40; t += 1) {
						const [t, I] = A(g, s), r = t - i, o = I - a, [n, B] = A(g + e, s), [C, E] = A(g, s + e), h = (n - t) / e, Q = (B - I) / e, l = (C - t) / e, c = (E - I) / e, u = h * c - l * Q;
						if (!u || !Number.isFinite(u)) return [NaN, NaN];
						const f = (c * r - l * o) / u, d = (-Q * r + h * o) / u;
						if (g -= f, s -= d, Math.abs(f) + Math.abs(d) < 1e-11) return [g, s];
					}
					return [NaN, NaN];
				};
			}(n.direta, A.inversa);
		}
		const B = Wn(n.direta, a, e, A);
		if (B.positivos && B.negativos) return {
			ok: !1,
			recusa: { codigo: vn.DOBRA }
		};
		if (t === Ln.HELMERT && A.length >= 3) {
			const t = On(s, I, r, o, 1);
			if (t && Wn(t.direta, a, e, A).positivos > 0) return {
				ok: !1,
				recusa: { codigo: vn.ESPELHADA }
			};
		}
		const C = n.deixarUmDeFora;
		return {
			ok: !0,
			tipo: t,
			direta: (A, t) => {
				const [e, i] = n.direta((A - a.mx) * a.s, (t - a.my) * a.s);
				return [e / g.s + g.mx, i / g.s + g.my];
			},
			inversa: (A, t) => {
				const [e, i] = n.inversa((A - g.mx) * g.s, (t - g.my) * g.s);
				return [e / a.s + a.mx, i / a.s + a.my];
			},
			espelhada: B.positivos > 0,
			pesos: (A, t) => n.pesos((A - a.mx) * a.s, (t - a.my) * a.s),
			deixarUmDeFora: C ? () => C()?.map(([A, t]) => [A / g.s, t / g.s]) ?? null : null
		};
	}
	function Wn(A, t, { colunas: e, linhas: i }, a) {
		let g = 0, s = 0, I = e, r = i;
		I > 0 && r > 0 || (g = Math.min(...a.map((A) => A.c)), I = Math.max(...a.map((A) => A.c)), s = Math.min(...a.map((A) => A.l)), r = Math.max(...a.map((A) => A.l)));
		const o = 1e-5;
		let n = 0, B = 0;
		for (let C = 0; C <= 24; C += 1) for (let e = 0; e <= 24; e += 1) {
			const i = (g + (I - g) * e / 24 - t.mx) * t.s, a = (s + (r - s) * C / 24 - t.my) * t.s, [E, h] = A(i, a), [Q, l] = A(i + o, a), [c, u] = A(i, a + o), f = (Q - E) * (u - h) - (c - E) * (l - h);
			f > 0 ? n += 1 : f < 0 && (B += 1);
		}
		return {
			positivos: n,
			negativos: B
		};
	}
	Object.freeze({
		[Ln.HELMERT]: 4,
		[Ln.AFIM]: 6,
		[Ln.PROJETIVA]: 8,
		[Ln.POLINOMIO2]: 12,
		[Ln.SPLINE]: 6
	}), Object.freeze({
		[Ln.HELMERT]: Ln.AFIM,
		[Ln.AFIM]: Ln.PROJETIVA
	}), Object.freeze({
		[Ln.HELMERT]: 120,
		[Ln.AFIM]: 120,
		[Ln.PROJETIVA]: 60,
		[Ln.POLINOMIO2]: 120,
		[Ln.SPLINE]: 60
	});
	const Vn = (A) => ((A + 180) % 360 + 360) % 360 - 180;
	const Xn = Object.freeze({
		RETANGULO: "retangulo",
		POLIGONO: "poligono"
	});
	function $n(A) {
		let t = 0;
		for (let e = 0; e < A.length; e += 1) {
			const [i, a] = A[e], [g, s] = A[(e + 1) % A.length];
			t += i * s - g * a;
		}
		return t / 2;
	}
	const AB = (A, t, e) => (t[0] - A[0]) * (e[1] - A[1]) - (t[1] - A[1]) * (e[0] - A[0]), tB = (A, t, e) => Math.min(A[0], t[0]) <= e[0] && e[0] <= Math.max(A[0], t[0]) && Math.min(A[1], t[1]) <= e[1] && e[1] <= Math.max(A[1], t[1]);
	function eB([A, t], [e, i]) {
		const a = AB(e, i, A), g = AB(e, i, t), s = AB(A, t, e), I = AB(A, t, i);
		return (a > 0 && g < 0 || a < 0 && g > 0) && (s > 0 && I < 0 || s < 0 && I > 0) || 0 === a && tB(e, i, A) || 0 === g && tB(e, i, t) || 0 === s && tB(A, t, e) || 0 === I && tB(A, t, i);
	}
	function iB(A) {
		const t = A.map((A) => A[0]), e = A.map((A) => A[1]);
		return [
			Math.min(...t),
			Math.min(...e),
			Math.max(...t),
			Math.max(...e)
		];
	}
	function aB(A, t, e, i, a, g) {
		if (g && !g[t]) return !1;
		let s = null != a;
		for (const I of i) {
			const i = A[t * e + I];
			if (Number.isNaN(i)) return !1;
			s && i !== a && (s = !1);
		}
		return !s;
	}
	function gB(A, t) {
		const e = t ? 255 * (A - t[0]) / (t[1] - t[0]) : A;
		return e < 0 ? 0 : e > 255 ? 255 : e;
	}
	function sB(A) {
		const { w: t, h: e, gx: i, gy: a, gw: g, cols: s, rows: I, s: r, wx0: o, wy0: n, ww: B, wh: C, dados: E, nb: h, bandasCor: Q } = A, l = A.passo ?? 16, c = A.nodata ?? null, u = A.mascara ?? null, f = A.faixas ?? null, d = A.dentro ?? null, w = A.saida ?? new Uint8ClampedArray(t * e * 4);
		w.fill(0);
		const y = Math.floor(i.length / g), D = null != c || null != u || !0 === A.float, m = null == c && !0 !== A.float && u ? (A) => 0 !== u[A] : (A) => aB(E, A, h, Q, c, u);
		let S = !1;
		for (let p = 0; p < e; p += 1) {
			const A = Math.min(y - 2, p / l | 0), e = (p + .5 - A * l) / l;
			for (let c = 0; c < t; c += 1) {
				const u = Math.min(g - 2, c / l | 0), y = (c + .5 - u * l) / l, G = A * g + u, M = (i[G] * (1 - y) + i[G + 1] * y) * (1 - e) + (i[G + g] * (1 - y) + i[G + g + 1] * y) * e, N = (a[G] * (1 - y) + a[G + 1] * y) * (1 - e) + (a[G + g] * (1 - y) + a[G + g + 1] * y) * e;
				if (!(M >= 0 && N >= 0 && M < s && N < I)) continue;
				if (d && !d(M, N)) continue;
				const _ = M / r - .5 - o, k = N / r - .5 - n;
				let b = Math.floor(_), F = Math.floor(k), R = _ - b, L = k - F;
				b < 0 ? (b = 0, R = 0) : b >= B - 1 && (b = Math.max(0, B - 2), R = B > 1 ? Math.min(1, _ - b) : 0), F < 0 ? (F = 0, L = 0) : F >= C - 1 && (F = Math.max(0, C - 2), L = C > 1 ? Math.min(1, k - F) : 0);
				const U = F * B + b, v = B > 1 ? U + 1 : U, x = C > 1 ? U + B : U, Y = x + (B > 1 ? 1 : 0), K = R < .5 ? L < .5 ? U : x : L < .5 ? v : Y;
				if (D && !m(K)) continue;
				const q = 4 * (p * t + c), H = !D || m(U) && m(v) && m(x) && m(Y);
				for (let A = 0; A < 3; A += 1) {
					const t = Q[A], e = H ? (E[U * h + t] * (1 - R) + E[v * h + t] * R) * (1 - L) + (E[x * h + t] * (1 - R) + E[Y * h + t] * R) * L : E[K * h + t];
					w[q + A] = f ? gB(e, f[t]) : e;
				}
				w[q + 3] = 255, S = !0;
			}
		}
		return {
			rgba: w,
			algum: S
		};
	}
	function IB(A, t) {
		let e = !1;
		for (let i = 0; i < A.length; i += 4) A[i + 3] && (null != t && A[i] >= t && A[i + 1] >= t && A[i + 2] >= t ? A[i + 3] = 0 : e = !0);
		return e;
	}
	function rB({ bandas: A, bits: t, formato: e }) {
		return {
			bandasCor: A >= 3 ? [
				0,
				1,
				2
			] : [
				0,
				0,
				0
			],
			esticar: !(8 === t && "uint" === e)
		};
	}
	function oB(A, t, e, i, a = 256) {
		for (let g = i * a; g < (i + 1) * a; g += 1) {
			let i = 4 * (g * t + e * a) + 3;
			for (let t = 0; t < a; t += 1, i += 4) if (A[i]) return !0;
		}
		return !1;
	}
	function nB(A, { definicao: t, nome: e }, i = null) {
		const a = A.geotransform, g = i ? function(A, t, e) {
			if (t) {
				const A = Zn(t.pares, t.tipo, e);
				if (!A.ok) throw new Error(`pontos de controle recusados: ${A.recusa.codigo}`);
				if (!t.plano) return {
					paraSistema: A.direta,
					paraPixel: A.inversa
				};
				const { paraPlano: i, doPlano: a } = function(A, t) {
					const e = 6371008.8 * Math.PI / 180, i = e * Math.cos(t * Math.PI / 180);
					return {
						paraPlano: (a, g) => [Vn(a - A) * i, (g - t) * e],
						doPlano: (a, g) => [Vn(A + a / i), t + g / e]
					};
				}(t.plano.lon0, t.plano.lat0);
				return {
					paraSistema: (t, e) => a(...A.direta(t, e)),
					paraPixel: (t, e) => A.inversa(...i(t, e))
				};
			}
			const [i, a, g, s, I, r] = A, o = a * r - g * I;
			if (!o) throw new Error("geotransform sem inversa");
			return {
				paraSistema: (A, t) => [i + A * a + t * g, s + A * I + t * r],
				paraPixel: (A, t) => {
					const e = A - i, n = t - s;
					return [(r * e - g * n) / o, (-I * e + a * n) / o];
				}
			};
		}(a, i, {
			colunas: A.colunas,
			linhas: A.linhas
		}) : null, s = Rn(t, "EPSG:4326"), I = Rn("EPSG:4326", t), r = g ? (A, t) => s.forward(g.paraSistema(A, t)) : (A, t) => s.forward([a[0] + A * a[1] + t * a[2], a[3] + A * a[4] + t * a[5]]), o = {
			colunas: A.colunas,
			linhas: A.linhas
		}, n = i?.recorte ? function(A, t) {
			if (!A || "object" != typeof A || !Array.isArray(A.vertices)) return null;
			const e = A.vertices;
			if (!e.every((A) => Array.isArray(A) && 2 === A.length && A.every(Number.isFinite))) return null;
			let i;
			if (A.forma === Xn.RETANGULO && 4 === e.length) {
				const [t, a, g, s] = iB(e), I = [
					[t, a],
					[g, a],
					[g, s],
					[t, s]
				], r = (A) => I.findIndex((t) => t[0] === A[0] && t[1] === A[1]), o = e.map(r), n = e.every((A, t) => {
					const i = e[(t + 1) % 4];
					return A[0] === i[0] != (A[1] === i[1]);
				});
				if (o.some((A) => A < 0) || 4 !== new Set(o).size || !n) return null;
				i = {
					forma: A.forma,
					vertices: I
				};
			} else i = {
				forma: A.forma,
				vertices: $n(e) < 0 ? [...e].reverse().map((A) => [...A]) : e.map((A) => [...A])
			};
			return function(A, { colunas: t, linhas: e }) {
				if (!A || "object" != typeof A || !Object.values(Xn).includes(A.forma)) return !1;
				const i = A.vertices;
				if (!Array.isArray(i) || i.length < 3 || i.length > 64) return !1;
				if (!i.every((A) => Array.isArray(A) && 2 === A.length && A.every(Number.isFinite) && A[0] >= 0 && A[0] <= t && A[1] >= 0 && A[1] <= e)) return !1;
				if (A.forma === Xn.RETANGULO) {
					if (4 !== i.length) return !1;
					const [A, t, e, a] = i;
					if (A[1] !== t[1] || e[1] !== a[1] || A[0] !== a[0] || t[0] !== e[0]) return !1;
				}
				return Math.abs($n(i)) >= 16 && !function(A) {
					const t = A.length;
					for (let e = 0; e < t; e += 1) {
						const i = A[e], a = A[(e + 1) % t], g = A[(e + 2) % t];
						if (0 === AB(i, a, g) && (a[0] - i[0]) * (g[0] - a[0]) + (a[1] - i[1]) * (g[1] - a[1]) <= 0) return !0;
						for (let s = e + 2; s < t; s += 1) if ((0 !== e || s !== t - 1) && eB([i, a], [A[s], A[(s + 1) % t]])) return !0;
					}
					return !1;
				}(i);
			}(i, t) ? i : null;
		}(i.recorte, o) : null;
		if (i?.recorte && !n) throw new qs("recorte_invalido", "O recorte da moldura se cruza ou não tem área. Volte ao recorte e corrija-o.");
		const B = n ? function(A, t) {
			const e = iB(A), i = Math.max(0, Math.floor(e[1])), a = Math.min(t - 1, Math.ceil(e[3])), g = [];
			let s = 0;
			for (let n = i; n <= a; n += 1) {
				const t = n + .5, e = [];
				for (let i = 0; i < A.length; i += 1) {
					const [a, g] = A[i], [s, I] = A[(i + 1) % A.length];
					(g <= t && t < I || I <= t && t < g) && e.push(a + (t - g) * (s - a) / (I - g));
				}
				e.sort((A, t) => A - t), g.push(e), s += e.length;
			}
			const I = new Int32Array(g.length + 1), r = new Float64Array(s);
			let o = 0;
			return g.forEach((A, t) => {
				I[t] = o;
				for (const e of A) r[o++] = e;
			}), I[g.length] = o, {
				caixa: e,
				dentro(A, t) {
					const a = Math.floor(t) - i;
					if (a < 0 || a >= g.length || A < e[0] || A > e[2]) return !1;
					let s = !1;
					for (let e = I[a]; e < I[a + 1] && r[e] <= A; e += 1) s = !s;
					return s;
				}
			};
		}(n.vertices, A.linhas) : null, C = B ? function(A, t) {
			let e = 1 / 0, i = 1 / 0, a = -1 / 0, g = -1 / 0;
			for (const [s, I] of A) {
				const [A, r] = t(s, I), o = EI(A), n = hI(r);
				Number.isFinite(o) && Number.isFinite(n) && (o < e && (e = o), o > a && (a = o), n < i && (i = n), n > g && (g = n));
			}
			return [
				e,
				i,
				a,
				g
			];
		}(function(A, t = 16) {
			const e = [];
			for (let i = 0; i < A.length; i += 1) {
				const [a, g] = A[i], [s, I] = A[(i + 1) % A.length];
				for (let A = 0; A < t; A += 1) e.push([a + (s - a) * A / t, g + (I - g) * A / t]);
			}
			return e;
		}(n.vertices), r) : function(A, t, e) {
			let i = 1 / 0, a = 1 / 0, g = -1 / 0, s = -1 / 0;
			const I = (A, t) => {
				const [I, r] = e(A, t), o = EI(I), n = hI(r);
				Number.isFinite(o) && Number.isFinite(n) && (o < i && (i = o), o > g && (g = o), n < a && (a = n), n > s && (s = n));
			};
			for (let r = 0; r <= 32; r += 1) {
				const e = r / 32;
				I(e * A, 0), I(e * A, t), I(0, e * t), I(A, e * t);
			}
			return [
				i,
				a,
				g,
				s
			];
		}(A.colunas, A.linhas, r), E = [
			QI(C[0]),
			lI(C[1]),
			QI(C[2]),
			lI(C[3])
		];
		if (!E.every(Number.isFinite) || E[0] < -180 || E[2] > 180 || !(C[2] > C[0]) || !(C[3] > C[1])) throw new qs("fora_do_mundo", `As coordenadas do arquivo não cabem no sistema ${e}. Confira o sistema escolhido.`);
		const h = g ? g.paraPixel : function(A) {
			const [t, e, i, a, g, s] = A, I = e * s - i * g;
			if (!I) throw new qs("sem_posicao", "A posição do arquivo é degenerada: a escala do pixel é zero.");
			return (A, r) => {
				const o = A - t, n = r - a;
				return [(s * o - i * n) / I, (-g * o + e * n) / I];
			};
		}(a), Q = function(A, t, e) {
			const i = (A, t) => {
				const [i, a] = e(A, t);
				return [EI(i), hI(a)];
			}, a = A / 2, g = t / 2, s = Math.max(1, Math.floor(Math.min(A, t) / 10)), [I, r] = i(a, g), [o, n] = i(a + s, g), [B, C] = i(a, g + s), E = Math.min(Math.hypot(o - I, n - r), Math.hypot(B - I, C - r)) / s;
			return Number.isFinite(E) && E > 0 ? E : null;
		}(A.colunas, A.linhas, r);
		return {
			caixa: C,
			paraPixel: (A, t) => {
				const [e, i] = I.forward([QI(A), lI(t)]);
				return h(e, i);
			},
			limites: E,
			recorte: B,
			plano: uI({
				caixa: C,
				colunas: A.colunas,
				linhas: A.linhas,
				ladoDoPixel: Q,
				zTeto: A.zoomDaFonte ?? null
			})
		};
	}
	function BB({ fonte: A, paraPixel: t, recorte: e, m: i, px: a, bx: g, by: s, w: I, h: r }) {
		const o = function({ w: A, h: t, X0: e, Y0: i, px: a, mercatorParaPixel: g, passo: s = 16 }) {
			const I = Math.ceil(A / s) + 1, r = Math.ceil(t / s) + 1, o = new Float64Array(I * r), n = new Float64Array(I * r);
			let B = 1 / 0, C = -1 / 0, E = 1 / 0, h = -1 / 0;
			for (let Q = 0; Q < r; Q += 1) for (let A = 0; A < I; A += 1) {
				const [t, r] = g(e + A * s * a, i - Q * s * a);
				o[Q * I + A] = t, n[Q * I + A] = r, t < B && (B = t), t > C && (C = t), r < E && (E = r), r > h && (h = r);
			}
			return {
				gx: o,
				gy: n,
				gw: I,
				gh: r,
				minX: B,
				maxX: C,
				minY: E,
				maxY: h
			};
		}({
			w: I,
			h: r,
			X0: g * i - BI,
			Y0: BI - s * i,
			px: a,
			mercatorParaPixel: t
		}), [n, B, C, E] = e ? e.caixa : [
			0,
			0,
			A.colunas,
			A.linhas
		];
		if (o.maxX < n || o.maxY < B || o.minX > C || o.minY > E) return null;
		const h = Math.hypot(o.gx[1] - o.gx[0], o.gy[1] - o.gy[0]) / 16;
		let Q = 0;
		A.niveis.forEach((t, e) => {
			A.colunas / t.largura <= 1.0001 * h && (Q = e);
		});
		const l = A.niveis[Q], c = A.colunas / l.largura, u = Math.max(0, Math.floor(o.minX / c) - 2), f = Math.max(0, Math.floor(o.minY / c) - 2), d = Math.min(l.largura, Math.ceil(o.maxX / c) + 2), w = Math.min(l.altura, Math.ceil(o.maxY / c) + 2);
		return d <= u || w <= f ? null : {
			malha: o,
			iNivel: Q,
			s: c,
			wx0: u,
			wy0: f,
			wx1: d,
			wy1: w
		};
	}
	function CB(A, t, e) {
		return {
			minzoom: A.zMin,
			maxzoom: A.zMax,
			bounds: fI(t, e.gravadosNoMaximo, A.zMax),
			tiles: e.gravados,
			bytes: e.bytes,
			porZoom: e.porZoom
		};
	}
	Object.freeze({
		min: 128,
		max: 255
	});
	const EB = (A, t) => 2 ** A - 1 - t;
	function hB(A) {
		return hB = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(A) {
			return typeof A;
		} : function(A) {
			return A && "function" == typeof Symbol && A.constructor === Symbol && A !== Symbol.prototype ? "symbol" : typeof A;
		}, hB(A);
	}
	var QB = s(() => {}), lB = s(() => {
		QB();
	});
	var cB = s(() => {
		QB(), lB();
	});
	function uB(A, t, e) {
		return (t = function(A) {
			var t = function(A) {
				if ("object" != hB(A) || !A) return A;
				var t = A[Symbol.toPrimitive];
				if (void 0 !== t) {
					var e = t.call(A, "string");
					if ("object" != hB(e)) return e;
					throw new TypeError("@@toPrimitive must return a primitive value.");
				}
				return String(A);
			}(A);
			return "symbol" == hB(t) ? t : t + "";
		}(t)) in A ? Object.defineProperty(A, t, {
			value: e,
			enumerable: !0,
			configurable: !0,
			writable: !0
		}) : A[t] = e, A;
	}
	var fB = s(() => {
		cB();
	}), wB = o(I((A, t) => {
		fB();
		var e = void 0, i = function(A) {
			return e || (e = new Promise(function(t, e) {
				var i, a = void 0 !== A ? A : {}, g = a.onAbort;
				a.onAbort = function(A) {
					e(new Error(A)), g && g(A);
				}, a.postRun = a.postRun || [], a.postRun.push(function() {
					t(a);
				}), i || (i = void 0 !== a ? a : {});
				var s = "object" == typeof window, I = "undefined" != typeof WorkerGlobalScope, r = "object" == typeof process && "object" == typeof process.versions && "string" == typeof process.versions.node && "renderer" != process.type;
				i.onRuntimeInitialized = function() {
					function A(A, t) {
						switch (typeof t) {
							case "boolean":
								V(A, t ? 1 : 0);
								break;
							case "number":
								P(A, t);
								break;
							case "string":
								Z(A, t, -1, -1);
								break;
							case "object":
								if (null === t) j(A);
								else if (null != t.length) {
									var e = lt(t, Qt);
									W(A, e, t.length, -1), Dt(e);
								} else X(A, "Wrong API use : tried to return a value of an unknown type (" + t + ").", -1);
								break;
							default: j(A);
						}
					}
					function t(A, t) {
						for (var e = [], i = 0; i < A; i += 1) {
							var a = q(t + 4 * i, "i32"), g = v(a);
							if (1 === g || 2 === g) a = H(a);
							else if (3 === g) a = Y(a);
							else if (4 === g) {
								a = x(g = a), g = K(g);
								for (var s = new Uint8Array(a), I = 0; I < a; I += 1) s[I] = d[g + I];
								a = s;
							} else a = null;
							e.push(a);
						}
						return e;
					}
					function e(A, t) {
						this.Qa = A, this.db = t, this.Oa = 1, this.lb = [];
					}
					function a(A, t) {
						if (this.db = t, t = $(A) + 1, this.eb = yt(t), null === this.eb) throw Error("Unable to allocate memory for the SQL string");
						AA(A, w, this.eb, t), this.kb = this.eb, this.Za = this.pb = null;
					}
					function g(A) {
						if (this.filename = "dbfile_" + (4294967295 * Math.random() >>> 0), null != A) {
							var t = this.filename, e = "/", i = t;
							if (e && (e = "string" == typeof e ? e : wA(e), i = t ? z(e + "/" + t) : e), i = function(A, t = 438) {
								return xA(A, 4095 & t | 32768, 0);
							}(i, t = rA(!0, !0)), A) {
								if ("string" == typeof A) {
									e = Array(A.length);
									for (var a = 0, g = A.length; a < g; ++a) e[a] = A.charCodeAt(a);
									A = e;
								}
								TA(i, 146 | t), XA(e = zA(i, 577), A, 0, A.length, 0), ZA(e), TA(i, t);
							}
						}
						this.handleError(r(this.filename, s)), this.db = q(s, "i32"), iA(this.db), this.fb = {}, this.Sa = {};
					}
					var s = Gt(4), I = i.cwrap, r = I("sqlite3_open", "number", ["string", "number"]), o = I("sqlite3_close_v2", "number", ["number"]), n = I("sqlite3_exec", "number", [
						"number",
						"string",
						"number",
						"number",
						"number"
					]), B = I("sqlite3_changes", "number", ["number"]), C = I("sqlite3_prepare_v2", "number", [
						"number",
						"string",
						"number",
						"number",
						"number"
					]), E = I("sqlite3_sql", "string", ["number"]), h = I("sqlite3_normalized_sql", "string", ["number"]), Q = I("sqlite3_prepare_v2", "number", [
						"number",
						"number",
						"number",
						"number",
						"number"
					]), l = I("sqlite3_bind_text", "number", [
						"number",
						"number",
						"number",
						"number",
						"number"
					]), c = I("sqlite3_bind_blob", "number", [
						"number",
						"number",
						"number",
						"number",
						"number"
					]), u = I("sqlite3_bind_double", "number", [
						"number",
						"number",
						"number"
					]), f = I("sqlite3_bind_int", "number", [
						"number",
						"number",
						"number"
					]), y = I("sqlite3_bind_parameter_index", "number", ["number", "string"]), D = I("sqlite3_step", "number", ["number"]), m = I("sqlite3_errmsg", "string", ["number"]), S = I("sqlite3_column_count", "number", ["number"]), p = I("sqlite3_data_count", "number", ["number"]), G = I("sqlite3_column_double", "number", ["number", "number"]), M = I("sqlite3_column_text", "string", ["number", "number"]), N = I("sqlite3_column_blob", "number", ["number", "number"]), _ = I("sqlite3_column_bytes", "number", ["number", "number"]), k = I("sqlite3_column_type", "number", ["number", "number"]), b = I("sqlite3_column_name", "string", ["number", "number"]), F = I("sqlite3_reset", "number", ["number"]), R = I("sqlite3_clear_bindings", "number", ["number"]), L = I("sqlite3_finalize", "number", ["number"]), U = I("sqlite3_create_function_v2", "number", "number string number number number number number number number".split(" ")), v = I("sqlite3_value_type", "number", ["number"]), x = I("sqlite3_value_bytes", "number", ["number"]), Y = I("sqlite3_value_text", "string", ["number"]), K = I("sqlite3_value_blob", "number", ["number"]), H = I("sqlite3_value_double", "number", ["number"]), P = I("sqlite3_result_double", "", ["number", "number"]), j = I("sqlite3_result_null", "", ["number"]), Z = I("sqlite3_result_text", "", [
						"number",
						"string",
						"number",
						"number"
					]), W = I("sqlite3_result_blob", "", [
						"number",
						"number",
						"number",
						"number"
					]), V = I("sqlite3_result_int", "", ["number", "number"]), X = I("sqlite3_result_error", "", [
						"number",
						"string",
						"number"
					]), eA = I("sqlite3_aggregate_context", "number", ["number", "number"]), iA = I("RegisterExtensionFunctions", "number", ["number"]), aA = I("sqlite3_update_hook", "number", [
						"number",
						"number",
						"number"
					]);
					e.prototype.bind = function(A) {
						if (!this.Qa) throw "Statement closed";
						return this.reset(), Array.isArray(A) ? this.Cb(A) : null == A || "object" != typeof A || this.Db(A);
					}, e.prototype.step = function() {
						if (!this.Qa) throw "Statement closed";
						this.Oa = 1;
						var A = D(this.Qa);
						switch (A) {
							case 100: return !0;
							case 101: return !1;
							default: throw this.db.handleError(A);
						}
					}, e.prototype.wb = function(A) {
						return A ?? (A = this.Oa, this.Oa += 1), G(this.Qa, A);
					}, e.prototype.Gb = function(A) {
						if (A ?? (A = this.Oa, this.Oa += 1), A = M(this.Qa, A), "function" != typeof BigInt) throw Error("BigInt is not supported");
						return BigInt(A);
					}, e.prototype.Hb = function(A) {
						return A ?? (A = this.Oa, this.Oa += 1), M(this.Qa, A);
					}, e.prototype.getBlob = function(A) {
						A ?? (A = this.Oa, this.Oa += 1);
						var t = _(this.Qa, A);
						A = N(this.Qa, A);
						for (var e = new Uint8Array(t), i = 0; i < t; i += 1) e[i] = d[A + i];
						return e;
					}, e.prototype.get = function(A, t) {
						t = t || {}, null != A && this.bind(A) && this.step(), A = [];
						for (var e = p(this.Qa), i = 0; i < e; i += 1) switch (k(this.Qa, i)) {
							case 1:
								var a = t.useBigInt ? this.Gb(i) : this.wb(i);
								A.push(a);
								break;
							case 2:
								A.push(this.wb(i));
								break;
							case 3:
								A.push(this.Hb(i));
								break;
							case 4:
								A.push(this.getBlob(i));
								break;
							default: A.push(null);
						}
						return A;
					}, e.prototype.getColumnNames = function() {
						for (var A = [], t = S(this.Qa), e = 0; e < t; e += 1) A.push(b(this.Qa, e));
						return A;
					}, e.prototype.getAsObject = function(A, t) {
						A = this.get(A, t), t = this.getColumnNames();
						for (var e = {}, i = 0; i < t.length; i += 1) e[t[i]] = A[i];
						return e;
					}, e.prototype.getSQL = function() {
						return E(this.Qa);
					}, e.prototype.getNormalizedSQL = function() {
						return h(this.Qa);
					}, e.prototype.run = function(A) {
						return null != A && this.bind(A), this.step(), this.reset();
					}, e.prototype.sb = function(A, t) {
						t ?? (t = this.Oa, this.Oa += 1), A = tA(A);
						var e = lt(A, Qt);
						this.lb.push(e), this.db.handleError(l(this.Qa, t, e, A.length - 1, 0));
					}, e.prototype.Bb = function(A, t) {
						t ?? (t = this.Oa, this.Oa += 1);
						var e = lt(A, Qt);
						this.lb.push(e), this.db.handleError(c(this.Qa, t, e, A.length, 0));
					}, e.prototype.rb = function(A, t) {
						t ?? (t = this.Oa, this.Oa += 1), this.db.handleError((A === (0 | A) ? f : u)(this.Qa, t, A));
					}, e.prototype.Eb = function(A) {
						A ?? (A = this.Oa, this.Oa += 1), c(this.Qa, A, 0, 0, 0);
					}, e.prototype.tb = function(A, t) {
						switch (t ?? (t = this.Oa, this.Oa += 1), typeof A) {
							case "string":
								this.sb(A, t);
								return;
							case "number":
								this.rb(A, t);
								return;
							case "bigint":
								this.sb(A.toString(), t);
								return;
							case "boolean":
								this.rb(A + 0, t);
								return;
							case "object":
								if (null === A) return void this.Eb(t);
								if (null != A.length) return void this.Bb(A, t);
						}
						throw "Wrong API use : tried to bind a value of an unknown type (" + A + ").";
					}, e.prototype.Db = function(A) {
						var t = this;
						return Object.keys(A).forEach(function(e) {
							var i = y(t.Qa, e);
							0 !== i && t.tb(A[e], i);
						}), !0;
					}, e.prototype.Cb = function(A) {
						for (var t = 0; t < A.length; t += 1) this.tb(A[t], t + 1);
						return !0;
					}, e.prototype.reset = function() {
						return this.freemem(), 0 === R(this.Qa) && 0 === F(this.Qa);
					}, e.prototype.freemem = function() {
						for (var A; void 0 !== (A = this.lb.pop());) Dt(A);
					}, e.prototype.free = function() {
						this.freemem();
						var A = 0 === L(this.Qa);
						return delete this.db.fb[this.Qa], this.Qa = 0, A;
					}, a.prototype.next = function() {
						if (null === this.eb) return { done: !0 };
						if (null !== this.Za && (this.Za.free(), this.Za = null), !this.db.db) throw this.mb(), Error("Database closed");
						var A = Mt(), t = Gt(4);
						J(s), J(t);
						try {
							this.db.handleError(Q(this.db.db, this.kb, -1, s, t)), this.kb = q(t, "i32");
							var i = q(s, "i32");
							return 0 === i ? (this.mb(), { done: !0 }) : (this.Za = new e(i, this.db), this.db.fb[i] = this.Za, {
								value: this.Za,
								done: !1
							});
						} catch (a) {
							throw this.pb = T(this.kb), this.mb(), a;
						} finally {
							pt(A);
						}
					}, a.prototype.mb = function() {
						Dt(this.eb), this.eb = null;
					}, a.prototype.getRemainingSQL = function() {
						return null !== this.pb ? this.pb : T(this.kb);
					}, "function" == typeof Symbol && "symbol" == typeof Symbol.iterator && (a.prototype[Symbol.iterator] = function() {
						return this;
					}), g.prototype.run = function(A, t) {
						if (!this.db) throw "Database closed";
						if (t) {
							A = this.prepare(A, t);
							try {
								A.step();
							} finally {
								A.free();
							}
						} else this.handleError(n(this.db, A, 0, 0, s));
						return this;
					}, g.prototype.exec = function(A, t, i) {
						if (!this.db) throw "Database closed";
						var a = Mt(), g = null;
						try {
							var I = ht(A), r = Gt(4);
							for (A = []; 0 !== q(I, "i8");) {
								J(s), J(r), this.handleError(Q(this.db, I, -1, s, r));
								var o = q(s, "i32");
								if (I = q(r, "i32"), 0 !== o) {
									var n = null;
									for (g = new e(o, this), null != t && g.bind(t); g.step();) null === n && (n = {
										columns: g.getColumnNames(),
										values: []
									}, A.push(n)), n.values.push(g.get(null, i));
									g.free();
								}
							}
							return A;
						} catch (Dn) {
							throw g && g.free(), Dn;
						} finally {
							pt(a);
						}
					}, g.prototype.each = function(A, t, e, i, a) {
						"function" == typeof t && (i = e, e = t, t = void 0), A = this.prepare(A, t);
						try {
							for (; A.step();) e(A.getAsObject(null, a));
						} finally {
							A.free();
						}
						if ("function" == typeof i) return i();
					}, g.prototype.prepare = function(A, t) {
						if (J(s), this.handleError(C(this.db, A, -1, s, 0)), 0 === (A = q(s, "i32"))) throw "Nothing to prepare";
						var i = new e(A, this);
						return null != t && i.bind(t), this.fb[A] = i;
					}, g.prototype.iterateStatements = function(A) {
						return new a(A, this);
					}, g.prototype.export = function() {
						Object.values(this.fb).forEach(function(A) {
							A.free();
						}), Object.values(this.Sa).forEach(ut), this.Sa = {}, this.handleError(o(this.db));
						var A = function(A) {
							var t;
							var e = zA(A, e || 0);
							A = PA(A).size;
							var i = new Uint8Array(A);
							return VA(e, i, 0, A, 0), t = i, ZA(e), t;
						}(this.filename);
						return this.handleError(r(this.filename, s)), this.db = q(s, "i32"), iA(this.db), A;
					}, g.prototype.close = function() {
						null !== this.db && (Object.values(this.fb).forEach(function(A) {
							A.free();
						}), Object.values(this.Sa).forEach(ut), this.Sa = {}, this.Ya && (ut(this.Ya), this.Ya = void 0), this.handleError(o(this.db)), JA("/" + this.filename), this.db = null);
					}, g.prototype.handleError = function(A) {
						if (0 === A) return null;
						throw A = m(this.db), Error(A);
					}, g.prototype.getRowsModified = function() {
						return B(this.db);
					}, g.prototype.create_function = function(e, i) {
						Object.prototype.hasOwnProperty.call(this.Sa, e) && (ut(this.Sa[e]), delete this.Sa[e]);
						var a = ft(function(e, a, g) {
							a = t(a, g);
							try {
								var s = i.apply(null, a);
							} catch (I) {
								X(e, I, -1);
								return;
							}
							A(e, s);
						}, "viii");
						return this.Sa[e] = a, this.handleError(U(this.db, e, i.length, 1, 0, a, 0, 0, 0)), this;
					}, g.prototype.create_aggregate = function(e, i) {
						var a = i.init || function() {
							return null;
						}, g = i.finalize || function(A) {
							return A;
						}, s = i.step;
						if (!s) throw "An aggregate function must have a step function in " + e;
						var I = {};
						Object.hasOwnProperty.call(this.Sa, e) && (ut(this.Sa[e]), delete this.Sa[e]), i = e + "__finalize", Object.hasOwnProperty.call(this.Sa, i) && (ut(this.Sa[i]), delete this.Sa[i]);
						var r = ft(function(A, e, i) {
							var g = eA(A, 1);
							Object.hasOwnProperty.call(I, g) || (I[g] = a()), e = t(e, i), e = [I[g]].concat(e);
							try {
								I[g] = s.apply(null, e);
							} catch (r) {
								delete I[g], X(A, r, -1);
							}
						}, "viii"), o = ft(function(t) {
							var e = eA(t, 1);
							try {
								var i = g(I[e]);
							} catch (a) {
								delete I[e], X(t, a, -1);
								return;
							}
							A(t, i), delete I[e];
						}, "vi");
						return this.Sa[e] = r, this.Sa[i] = o, this.handleError(U(this.db, e, s.length - 1, 1, 0, 0, r, o, 0)), this;
					}, g.prototype.updateHook = function(A) {
						this.Ya && (aA(this.db, 0, 0), ut(this.Ya), this.Ya = void 0), A && (this.Ya = ft(function(t, e, i, a, g) {
							switch (e) {
								case 18:
									t = "insert";
									break;
								case 23:
									t = "update";
									break;
								case 9:
									t = "delete";
									break;
								default: throw "unknown operationCode in updateHook callback: " + e;
							}
							if (i = i ? O(w, i) : "", a = a ? O(w, a) : "", g > Number.MAX_SAFE_INTEGER) throw "rowId too big to fit inside a Number";
							A(t, i, a, Number(g));
						}, "viiiij"), aA(this.db, this.Ya, 0));
					}, i.Database = g;
				};
				var o, n, B = { ...i }, C = "./this.program", E = (A, t) => {
					throw t;
				}, h = "";
				if (r) {
					var Q = Hg();
					Hg(), h = __dirname + "/", n = (A) => (A = _(A) ? new URL(A) : A, Q.readFileSync(A)), o = async (A) => (A = _(A) ? new URL(A) : A, Q.readFileSync(A, void 0)), !i.thisProgram && 1 < process.argv.length && (C = process.argv[1].replace(/\\/g, "/")), process.argv.slice(2), E = (A, t) => {
						throw process.exitCode = A, t;
					};
				} else (s || I) && (I ? h = self.location.href : "undefined" != typeof document && document.currentScript && (h = document.currentScript.src), h = h.startsWith("blob:") ? "" : h.slice(0, h.replace(/[?#].*/, "").lastIndexOf("/") + 1), I && (n = (A) => {
					var t = new XMLHttpRequest();
					return t.open("GET", A, !1), t.responseType = "arraybuffer", t.send(null), new Uint8Array(t.response);
				}), o = async (A) => {
					if (_(A)) return new Promise((t, e) => {
						var i = new XMLHttpRequest();
						i.open("GET", A, !0), i.responseType = "arraybuffer", i.onload = () => {
							200 == i.status || 0 == i.status && i.response ? t(i.response) : e(i.status);
						}, i.onerror = e, i.send(null);
					});
					var t = await fetch(A, { credentials: "same-origin" });
					if (t.ok) return t.arrayBuffer();
					throw Error(t.status + " : " + t.url);
				});
				var l = i.print || console.log.bind(console), c = i.printErr || console.error.bind(console);
				Object.assign(i, B), B = null, i.thisProgram && (C = i.thisProgram);
				var u, f, d, w, y, D, m, S, p, G, M = i.wasmBinary, N = !1, _ = (A) => A.startsWith("file://");
				function k() {
					var A = u.buffer;
					i.HEAP8 = d = new Int8Array(A), i.HEAP16 = y = new Int16Array(A), i.HEAPU8 = w = new Uint8Array(A), i.HEAPU16 = new Uint16Array(A), i.HEAP32 = D = new Int32Array(A), i.HEAPU32 = m = new Uint32Array(A), i.HEAPF32 = S = new Float32Array(A), i.HEAPF64 = G = new Float64Array(A), i.HEAP64 = p = new BigInt64Array(A), i.HEAPU64 = new BigUint64Array(A);
				}
				var b, F = 0, R = null;
				function L(A) {
					throw i.onAbort?.(A), c(A = "Aborted(" + A + ")"), N = !0, new WebAssembly.RuntimeError(A + ". Build with -sASSERTIONS for more info.");
				}
				class U {
					constructor(A) {
						uB(this, "name", "ExitStatus"), this.message = `Program terminated with exit(${A})`, this.status = A;
					}
				}
				var v = (A) => {
					for (; 0 < A.length;) A.shift()(i);
				}, x = [], Y = [], K = () => {
					var A = i.preRun.shift();
					Y.unshift(A);
				};
				function q(A, t = "i8") {
					switch (t.endsWith("*") && (t = "*"), t) {
						case "i1":
						case "i8": return d[A];
						case "i16": return y[A >> 1];
						case "i32": return D[A >> 2];
						case "i64": return p[A >> 3];
						case "float": return S[A >> 2];
						case "double": return G[A >> 3];
						case "*": return m[A >> 2];
						default: L(`invalid type for getValue: ${t}`);
					}
				}
				var H = i.noExitRuntime || !0;
				function J(A) {
					var t = "i32";
					switch (t.endsWith("*") && (t = "*"), t) {
						case "i1":
						case "i8":
							d[A] = 0;
							break;
						case "i16":
							y[A >> 1] = 0;
							break;
						case "i32":
							D[A >> 2] = 0;
							break;
						case "i64":
							p[A >> 3] = BigInt(0);
							break;
						case "float":
							S[A >> 2] = 0;
							break;
						case "double":
							G[A >> 3] = 0;
							break;
						case "*":
							m[A >> 2] = 0;
							break;
						default: L(`invalid type for setValue: ${t}`);
					}
				}
				var P = "undefined" != typeof TextDecoder ? new TextDecoder() : void 0, O = (A, t = 0, e = NaN) => {
					var i = t + e;
					for (e = t; A[e] && !(e >= i);) ++e;
					if (16 < e - t && A.buffer && P) return P.decode(A.subarray(t, e));
					for (i = ""; t < e;) {
						var a = A[t++];
						if (128 & a) {
							var g = 63 & A[t++];
							if (192 == (224 & a)) i += String.fromCharCode((31 & a) << 6 | g);
							else {
								var s = 63 & A[t++];
								65536 > (a = 224 == (240 & a) ? (15 & a) << 12 | g << 6 | s : (7 & a) << 18 | g << 12 | s << 6 | 63 & A[t++]) ? i += String.fromCharCode(a) : (a -= 65536, i += String.fromCharCode(55296 | a >> 10, 56320 | 1023 & a));
							}
						} else i += String.fromCharCode(a);
					}
					return i;
				}, T = (A, t) => A ? O(w, A, t) : "", j = (A, t) => {
					for (var e = 0, i = A.length - 1; 0 <= i; i--) {
						var a = A[i];
						"." === a ? A.splice(i, 1) : ".." === a ? (A.splice(i, 1), e++) : e && (A.splice(i, 1), e--);
					}
					if (t) for (; e; e--) A.unshift("..");
					return A;
				}, z = (A) => {
					var t = "/" === A.charAt(0), e = "/" === A.slice(-1);
					return (A = j(A.split("/").filter((A) => !!A), !t).join("/")) || t || (A = "."), A && e && (A += "/"), (t ? "/" : "") + A;
				}, Z = (A) => {
					var t = /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/.exec(A).slice(1);
					return A = t[0], t = t[1], A || t ? (t && (t = t.slice(0, -1)), A + t) : ".";
				}, W = (A) => A && A.match(/([^\/]+|\/)\/*$/)[1], V = (A) => {
					(V = (() => {
						if (r) {
							var A = Hg();
							return (t) => A.randomFillSync(t);
						}
						return (A) => crypto.getRandomValues(A);
					})())(A);
				}, X = [], $ = (A) => {
					for (var t = 0, e = 0; e < A.length; ++e) {
						var i = A.charCodeAt(e);
						127 >= i ? t++ : 2047 >= i ? t += 2 : 55296 <= i && 57343 >= i ? (t += 4, ++e) : t += 3;
					}
					return t;
				}, AA = (A, t, e, i) => {
					if (!(0 < i)) return 0;
					var a = e;
					i = e + i - 1;
					for (var g = 0; g < A.length; ++g) {
						var s = A.charCodeAt(g);
						if (55296 <= s && 57343 >= s && (s = 65536 + ((1023 & s) << 10) | 1023 & A.charCodeAt(++g)), 127 >= s) {
							if (e >= i) break;
							t[e++] = s;
						} else {
							if (2047 >= s) {
								if (e + 1 >= i) break;
								t[e++] = 192 | s >> 6;
							} else {
								if (65535 >= s) {
									if (e + 2 >= i) break;
									t[e++] = 224 | s >> 12;
								} else {
									if (e + 3 >= i) break;
									t[e++] = 240 | s >> 18, t[e++] = 128 | s >> 12 & 63;
								}
								t[e++] = 128 | s >> 6 & 63;
							}
							t[e++] = 128 | 63 & s;
						}
					}
					return t[e] = 0, e - a;
				}, tA = (A, t) => {
					var e = Array($(A) + 1);
					return A = AA(A, e, 0, e.length), t && (e.length = A), e;
				}, eA = [];
				function iA(A, t) {
					eA[A] = {
						input: [],
						output: [],
						cb: t
					}, UA(A, aA);
				}
				var aA = {
					open(A) {
						var t = eA[A.node.rdev];
						if (!t) throw new cA(43);
						A.tty = t, A.seekable = !1;
					},
					close(A) {
						A.tty.cb.fsync(A.tty);
					},
					fsync(A) {
						A.tty.cb.fsync(A.tty);
					},
					read(A, t, e, i) {
						if (!A.tty || !A.tty.cb.xb) throw new cA(60);
						for (var a = 0, g = 0; g < i; g++) {
							try {
								var s = A.tty.cb.xb(A.tty);
							} catch (I) {
								throw new cA(29);
							}
							if (void 0 === s && 0 === a) throw new cA(6);
							if (null == s) break;
							a++, t[e + g] = s;
						}
						return a && (A.node.atime = Date.now()), a;
					},
					write(A, t, e, i) {
						if (!A.tty || !A.tty.cb.qb) throw new cA(60);
						try {
							for (var a = 0; a < i; a++) A.tty.cb.qb(A.tty, t[e + a]);
						} catch (g) {
							throw new cA(29);
						}
						return i && (A.node.mtime = A.node.ctime = Date.now()), a;
					}
				}, gA = {
					xb() {
						A: {
							if (!X.length) {
								var A = null;
								if (r) {
									var t = Buffer.alloc(256), e = 0, i = process.stdin.fd;
									try {
										e = Q.readSync(i, t, 0, 256);
									} catch (a) {
										if (!a.toString().includes("EOF")) throw a;
										e = 0;
									}
									0 < e && (A = t.slice(0, e).toString("utf-8"));
								} else "undefined" != typeof window && "function" == typeof window.prompt && null !== (A = window.prompt("Input: ")) && (A += "\n");
								if (!A) {
									A = null;
									break A;
								}
								X = tA(A, !0);
							}
							A = X.shift();
						}
						return A;
					},
					qb(A, t) {
						null === t || 10 === t ? (l(O(A.output)), A.output = []) : 0 != t && A.output.push(t);
					},
					fsync(A) {
						0 < A.output?.length && (l(O(A.output)), A.output = []);
					},
					Tb: () => ({
						Ob: 25856,
						Qb: 5,
						Nb: 191,
						Pb: 35387,
						Mb: [
							3,
							28,
							127,
							21,
							4,
							0,
							1,
							0,
							17,
							19,
							26,
							0,
							18,
							15,
							23,
							22,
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
							0
						]
					}),
					Ub: () => 0,
					Vb: () => [24, 80]
				}, sA = {
					qb(A, t) {
						null === t || 10 === t ? (c(O(A.output)), A.output = []) : 0 != t && A.output.push(t);
					},
					fsync(A) {
						0 < A.output?.length && (c(O(A.output)), A.output = []);
					}
				}, IA = {
					Wa: null,
					Xa: () => IA.createNode(null, "/", 16895, 0),
					createNode(A, t, e, i) {
						if (24576 == (61440 & e) || 4096 == (61440 & e)) throw new cA(63);
						return IA.Wa || (IA.Wa = {
							dir: {
								node: {
									Ta: IA.La.Ta,
									Ua: IA.La.Ua,
									lookup: IA.La.lookup,
									hb: IA.La.hb,
									rename: IA.La.rename,
									unlink: IA.La.unlink,
									rmdir: IA.La.rmdir,
									readdir: IA.La.readdir,
									symlink: IA.La.symlink
								},
								stream: { Va: IA.Ma.Va }
							},
							file: {
								node: {
									Ta: IA.La.Ta,
									Ua: IA.La.Ua
								},
								stream: {
									Va: IA.Ma.Va,
									read: IA.Ma.read,
									write: IA.Ma.write,
									ib: IA.Ma.ib,
									jb: IA.Ma.jb
								}
							},
							link: {
								node: {
									Ta: IA.La.Ta,
									Ua: IA.La.Ua,
									readlink: IA.La.readlink
								},
								stream: {}
							},
							ub: {
								node: {
									Ta: IA.La.Ta,
									Ua: IA.La.Ua
								},
								stream: LA
							}
						}), pA((e = SA(A, t, e, i)).mode) ? (e.La = IA.Wa.dir.node, e.Ma = IA.Wa.dir.stream, e.Na = {}) : 32768 == (61440 & e.mode) ? (e.La = IA.Wa.file.node, e.Ma = IA.Wa.file.stream, e.Ra = 0, e.Na = null) : 40960 == (61440 & e.mode) ? (e.La = IA.Wa.link.node, e.Ma = IA.Wa.link.stream) : 8192 == (61440 & e.mode) && (e.La = IA.Wa.ub.node, e.Ma = IA.Wa.ub.stream), e.atime = e.mtime = e.ctime = Date.now(), A && (A.Na[t] = e, A.atime = A.mtime = A.ctime = e.atime), e;
					},
					Sb: (A) => A.Na ? A.Na.subarray ? A.Na.subarray(0, A.Ra) : new Uint8Array(A.Na) : /* @__PURE__ */ new Uint8Array(0),
					La: {
						Ta(A) {
							var t = {};
							return t.dev = 8192 == (61440 & A.mode) ? A.id : 1, t.ino = A.id, t.mode = A.mode, t.nlink = 1, t.uid = 0, t.gid = 0, t.rdev = A.rdev, pA(A.mode) ? t.size = 4096 : 32768 == (61440 & A.mode) ? t.size = A.Ra : 40960 == (61440 & A.mode) ? t.size = A.link.length : t.size = 0, t.atime = new Date(A.atime), t.mtime = new Date(A.mtime), t.ctime = new Date(A.ctime), t.blksize = 4096, t.blocks = Math.ceil(t.size / t.blksize), t;
						},
						Ua(A, t) {
							for (var e of [
								"mode",
								"atime",
								"mtime",
								"ctime"
							]) null != t[e] && (A[e] = t[e]);
							void 0 !== t.size && (t = t.size, A.Ra != t && (0 == t ? (A.Na = null, A.Ra = 0) : (e = A.Na, A.Na = new Uint8Array(t), e && A.Na.set(e.subarray(0, Math.min(t, A.Ra))), A.Ra = t)));
						},
						lookup() {
							throw IA.vb;
						},
						hb: (A, t, e, i) => IA.createNode(A, t, e, i),
						rename(A, t, e) {
							try {
								var i = mA(t, e);
							} catch (g) {}
							if (i) {
								if (pA(A.mode)) for (var a in i.Na) throw new cA(55);
								DA(i);
							}
							delete A.parent.Na[A.name], t.Na[e] = A, A.name = e, t.ctime = t.mtime = A.parent.ctime = A.parent.mtime = Date.now();
						},
						unlink(A, t) {
							delete A.Na[t], A.ctime = A.mtime = Date.now();
						},
						rmdir(A, t) {
							var e;
							for (e in mA(A, t).Na) throw new cA(55);
							delete A.Na[t], A.ctime = A.mtime = Date.now();
						},
						readdir: (A) => [
							".",
							"..",
							...Object.keys(A.Na)
						],
						symlink: (A, t, e) => ((A = IA.createNode(A, t, 41471, 0)).link = e, A),
						readlink(A) {
							if (40960 != (61440 & A.mode)) throw new cA(28);
							return A.link;
						}
					},
					Ma: {
						read(A, t, e, i, a) {
							var g = A.node.Na;
							if (a >= A.node.Ra) return 0;
							if (8 < (A = Math.min(A.node.Ra - a, i)) && g.subarray) t.set(g.subarray(a, a + A), e);
							else for (i = 0; i < A; i++) t[e + i] = g[a + i];
							return A;
						},
						write(A, t, e, i, a, g) {
							if (t.buffer === d.buffer && (g = !1), !i) return 0;
							if ((A = A.node).mtime = A.ctime = Date.now(), t.subarray && (!A.Na || A.Na.subarray)) {
								if (g) return A.Na = t.subarray(e, e + i), A.Ra = i;
								if (0 === A.Ra && 0 === a) return A.Na = t.slice(e, e + i), A.Ra = i;
								if (a + i <= A.Ra) return A.Na.set(t.subarray(e, e + i), a), i;
							}
							g = a + i;
							var s = A.Na ? A.Na.length : 0;
							if (s >= g || (g = Math.max(g, s * (1048576 > s ? 2 : 1.125) >>> 0), 0 != s && (g = Math.max(g, 256)), s = A.Na, A.Na = new Uint8Array(g), 0 < A.Ra && A.Na.set(s.subarray(0, A.Ra), 0)), A.Na.subarray && t.subarray) A.Na.set(t.subarray(e, e + i), a);
							else for (g = 0; g < i; g++) A.Na[a + g] = t[e + g];
							return A.Ra = Math.max(A.Ra, a + i), i;
						},
						Va(A, t, e) {
							if (1 === e ? t += A.position : 2 === e && 32768 == (61440 & A.node.mode) && (t += A.node.Ra), 0 > t) throw new cA(28);
							return t;
						},
						ib(A, t, e, i, a) {
							if (32768 != (61440 & A.node.mode)) throw new cA(43);
							if (A = A.node.Na, 2 & a || !A || A.buffer !== d.buffer) {
								a = !0, i = 65536 * Math.ceil(t / 65536);
								var g = mt(65536, i);
								if (g && w.fill(0, g, g + i), !(i = g)) throw new cA(48);
								A && ((0 < e || e + t < A.length) && (A = A.subarray ? A.subarray(e, e + t) : Array.prototype.slice.call(A, e, e + t)), d.set(A, i));
							} else a = !1, i = A.byteOffset;
							return {
								Kb: i,
								Ab: a
							};
						},
						jb: (A, t, e, i) => (IA.Ma.write(A, t, 0, i, e, !1), 0)
					}
				}, rA = (A, t) => {
					var e = 0;
					return A && (e |= 365), t && (e |= 146), e;
				}, oA = null, nA = {}, BA = [], CA = 1, EA = null, hA = !1, QA = !0, lA = {}, cA = class {
					constructor(A) {
						uB(this, "name", "ErrnoError"), this.Pa = A;
					}
				}, uA = class {
					constructor() {
						uB(this, "gb", {}), uB(this, "node", null);
					}
					get flags() {
						return this.gb.flags;
					}
					set flags(A) {
						this.gb.flags = A;
					}
					get position() {
						return this.gb.position;
					}
					set position(A) {
						this.gb.position = A;
					}
				}, fA = class {
					constructor(A, t, e, i) {
						uB(this, "La", {}), uB(this, "Ma", {}), uB(this, "ab", null), A || (A = this), this.parent = A, this.Xa = A.Xa, this.id = CA++, this.name = t, this.mode = e, this.rdev = i, this.atime = this.mtime = this.ctime = Date.now();
					}
					get read() {
						return !(365 & ~this.mode);
					}
					set read(A) {
						A ? this.mode |= 365 : this.mode &= -366;
					}
					get write() {
						return !(146 & ~this.mode);
					}
					set write(A) {
						A ? this.mode |= 146 : this.mode &= -147;
					}
				};
				function dA(A, t = {}) {
					if (!A) throw new cA(44);
					t.nb ?? (t.nb = !0), "/" === A.charAt(0) || (A = "//" + A);
					var e = 0;
					A: for (; 40 > e; e++) {
						A = A.split("/").filter((A) => !!A);
						for (var i = oA, a = "/", g = 0; g < A.length; g++) {
							var s = g === A.length - 1;
							if (s && t.parent) break;
							if ("." !== A[g]) if (".." === A[g]) a = Z(a), i = i.parent;
							else {
								a = z(a + "/" + A[g]);
								try {
									i = mA(i, A[g]);
								} catch (I) {
									if (44 === I?.Pa && s && t.Jb) return { path: a };
									throw I;
								}
								if (!i.ab || s && !t.nb || (i = i.ab.root), 40960 == (61440 & i.mode) && (!s || t.$a)) {
									if (!i.La.readlink) throw new cA(52);
									"/" === (i = i.La.readlink(i)).charAt(0) || (i = Z(a) + "/" + i), A = i + "/" + A.slice(g + 1).join("/");
									continue A;
								}
							}
						}
						return {
							path: a,
							node: i
						};
					}
					throw new cA(32);
				}
				function wA(A) {
					for (var t;;) {
						if (A === A.parent) return A = A.Xa.zb, t ? "/" !== A[A.length - 1] ? `${A}/${t}` : A + t : A;
						t = t ? `${A.name}/${t}` : A.name, A = A.parent;
					}
				}
				function yA(A, t) {
					for (var e = 0, i = 0; i < t.length; i++) e = (e << 5) - e + t.charCodeAt(i) | 0;
					return (A + e >>> 0) % EA.length;
				}
				function DA(A) {
					var t = yA(A.parent.id, A.name);
					if (EA[t] === A) EA[t] = A.bb;
					else for (t = EA[t]; t;) {
						if (t.bb === A) {
							t.bb = A.bb;
							break;
						}
						t = t.bb;
					}
				}
				function mA(A, t) {
					var e = pA(A.mode) ? (e = MA(A, "x")) ? e : A.La.lookup ? 0 : 2 : 54;
					if (e) throw new cA(e);
					for (e = EA[yA(A.id, t)]; e; e = e.bb) {
						var i = e.name;
						if (e.parent.id === A.id && i === t) return e;
					}
					return A.La.lookup(A, t);
				}
				function SA(A, t, e, i) {
					return t = yA((A = new fA(A, t, e, i)).parent.id, A.name), A.bb = EA[t], EA[t] = A;
				}
				function pA(A) {
					return 16384 == (61440 & A);
				}
				function GA(A) {
					var t = [
						"r",
						"w",
						"rw"
					][3 & A];
					return 512 & A && (t += "w"), t;
				}
				function MA(A, t) {
					return QA ? 0 : !t.includes("r") || 292 & A.mode ? t.includes("w") && !(146 & A.mode) || t.includes("x") && !(73 & A.mode) ? 2 : 0 : 2;
				}
				function NA(A, t) {
					if (!pA(A.mode)) return 54;
					try {
						return mA(A, t), 20;
					} catch (e) {}
					return MA(A, "wx");
				}
				function _A(A, t, e) {
					try {
						var i = mA(A, t);
					} catch (a) {
						return a.Pa;
					}
					if (A = MA(A, "wx")) return A;
					if (e) {
						if (!pA(i.mode)) return 54;
						if (i === i.parent || "/" === wA(i)) return 10;
					} else if (pA(i.mode)) return 31;
					return 0;
				}
				function kA(A) {
					if (!A) throw new cA(63);
					return A;
				}
				function bA(A) {
					if (!(A = BA[A])) throw new cA(8);
					return A;
				}
				function FA(A, t = -1) {
					if (A = Object.assign(new uA(), A), -1 == t) A: {
						for (t = 0; 4096 >= t; t++) if (!BA[t]) break A;
						throw new cA(33);
					}
					return A.fd = t, BA[t] = A;
				}
				function RA(A, t, e) {
					var i = A?.Ma.Ua;
					A = i ? A : t, i ?? (i = t.La.Ua), kA(i), i(A, e);
				}
				var LA = {
					open(A) {
						A.Ma = nA[A.node.rdev].Ma, A.Ma.open?.(A);
					},
					Va() {
						throw new cA(70);
					}
				};
				function UA(A, t) {
					nA[A] = { Ma: t };
				}
				function vA(A, t) {
					var e = "/" === t;
					if (e && oA) throw new cA(10);
					if (!e && t) {
						var i = dA(t, { nb: !1 });
						if (t = i.path, (i = i.node).ab) throw new cA(10);
						if (!pA(i.mode)) throw new cA(54);
					}
					t = {
						type: A,
						Wb: {},
						zb: t,
						Ib: []
					}, (A = A.Xa(t)).Xa = t, t.root = A, e ? oA = A : i && (i.ab = t, i.Xa && i.Xa.Ib.push(t));
				}
				function xA(A, t, e) {
					var i = dA(A, { parent: !0 }).node;
					if (!(A = W(A))) throw new cA(28);
					if ("." === A || ".." === A) throw new cA(20);
					var a = NA(i, A);
					if (a) throw new cA(a);
					if (!i.La.hb) throw new cA(63);
					return i.La.hb(i, A, t, e);
				}
				function YA(A, t = 511) {
					return xA(A, 1023 & t | 16384, 0);
				}
				function KA(A, t, e) {
					void 0 === e && (e = t, t = 438), xA(A, 8192 | t, e);
				}
				function qA(A, t) {
					if (!((...A) => {
						for (var t = "", e = !1, i = A.length - 1; -1 <= i && !e; i--) {
							if ("string" != typeof (e = 0 <= i ? A[i] : "/")) throw new TypeError("Arguments to path.resolve must be strings");
							if (!e) return "";
							t = e + "/" + t, e = "/" === e.charAt(0);
						}
						return (e ? "/" : "") + (t = j(t.split("/").filter((A) => !!A), !e).join("/")) || ".";
					})(A)) throw new cA(44);
					var e = dA(t, { parent: !0 }).node;
					if (!e) throw new cA(44);
					var i = NA(e, t = W(t));
					if (i) throw new cA(i);
					if (!e.La.symlink) throw new cA(63);
					e.La.symlink(e, t, A);
				}
				function HA(A) {
					var t = dA(A, { parent: !0 }).node, e = mA(t, A = W(A)), i = _A(t, A, !0);
					if (i) throw new cA(i);
					if (!t.La.rmdir) throw new cA(63);
					if (e.ab) throw new cA(10);
					t.La.rmdir(t, A), DA(e);
				}
				function JA(A) {
					var t = dA(A, { parent: !0 }).node;
					if (!t) throw new cA(44);
					var e = mA(t, A = W(A)), i = _A(t, A, !1);
					if (i) throw new cA(i);
					if (!t.La.unlink) throw new cA(63);
					if (e.ab) throw new cA(10);
					t.La.unlink(t, A), DA(e);
				}
				function PA(A, t) {
					return kA((A = dA(A, { $a: !t }).node).La.Ta)(A);
				}
				function OA(A, t, e, i) {
					RA(A, t, {
						mode: 4095 & e | -4096 & t.mode,
						ctime: Date.now(),
						Fb: i
					});
				}
				function TA(A, t) {
					OA(null, A = "string" == typeof A ? dA(A, { $a: !0 }).node : A, t);
				}
				function jA(A, t, e) {
					if (pA(t.mode)) throw new cA(31);
					if (32768 != (61440 & t.mode)) throw new cA(28);
					var i = MA(t, "w");
					if (i) throw new cA(i);
					RA(A, t, {
						size: e,
						timestamp: Date.now()
					});
				}
				function zA(A, t, e = 438) {
					if ("" === A) throw new cA(44);
					if ("string" == typeof t) {
						var a = {
							r: 0,
							"r+": 2,
							w: 577,
							"w+": 578,
							a: 1089,
							"a+": 1090
						}[t];
						if (void 0 === a) throw Error(`Unknown file open mode: ${t}`);
						t = a;
					}
					if (e = 64 & t ? 4095 & e | 32768 : 0, "object" == typeof A) a = A;
					else {
						var g = A.endsWith("/");
						a = (A = dA(A, {
							$a: !(131072 & t),
							Jb: !0
						})).node, A = A.path;
					}
					var s = !1;
					if (64 & t) if (a) {
						if (128 & t) throw new cA(20);
					} else {
						if (g) throw new cA(31);
						a = xA(A, 511 | e, 0), s = !0;
					}
					if (!a) throw new cA(44);
					if (8192 == (61440 & a.mode) && (t &= -513), 65536 & t && !pA(a.mode)) throw new cA(54);
					if (!s && (g = a ? 40960 == (61440 & a.mode) ? 32 : pA(a.mode) && ("r" !== GA(t) || 576 & t) ? 31 : MA(a, GA(t)) : 44)) throw new cA(g);
					return 512 & t && !s && jA(null, g = "string" == typeof (g = a) ? dA(g, { $a: !0 }).node : g, 0), t &= -131713, (g = FA({
						node: a,
						path: wA(a),
						flags: t,
						seekable: !0,
						position: 0,
						Ma: a.Ma,
						Lb: [],
						error: !1
					})).Ma.open && g.Ma.open(g), s && TA(a, 511 & e), !i.logReadFiles || 1 & t || A in lA || (lA[A] = 1), g;
				}
				function ZA(A) {
					if (null === A.fd) throw new cA(8);
					A.ob && (A.ob = null);
					try {
						A.Ma.close && A.Ma.close(A);
					} catch (t) {
						throw t;
					} finally {
						BA[A.fd] = null;
					}
					A.fd = null;
				}
				function WA(A, t, e) {
					if (null === A.fd) throw new cA(8);
					if (!A.seekable || !A.Ma.Va) throw new cA(70);
					if (0 != e && 1 != e && 2 != e) throw new cA(28);
					A.position = A.Ma.Va(A, t, e), A.Lb = [];
				}
				function VA(A, t, e, i, a) {
					if (0 > i || 0 > a) throw new cA(28);
					if (null === A.fd) throw new cA(8);
					if (1 == (2097155 & A.flags)) throw new cA(8);
					if (pA(A.node.mode)) throw new cA(31);
					if (!A.Ma.read) throw new cA(28);
					var g = void 0 !== a;
					if (g) {
						if (!A.seekable) throw new cA(70);
					} else a = A.position;
					return t = A.Ma.read(A, t, e, i, a), g || (A.position += t), t;
				}
				function XA(A, t, e, i, a) {
					if (0 > i || 0 > a) throw new cA(28);
					if (null === A.fd) throw new cA(8);
					if (!(2097155 & A.flags)) throw new cA(8);
					if (pA(A.node.mode)) throw new cA(31);
					if (!A.Ma.write) throw new cA(28);
					A.seekable && 1024 & A.flags && WA(A, 0, 2);
					var g = void 0 !== a;
					if (g) {
						if (!A.seekable) throw new cA(70);
					} else a = A.position;
					return t = A.Ma.write(A, t, e, i, a, void 0), g || (A.position += t), t;
				}
				function $A(A, t, e) {
					A = z("/dev/" + A);
					var i = rA(!!t, !!e);
					$A.yb ?? ($A.yb = 64);
					var a = $A.yb++ << 8;
					UA(a, {
						open(A) {
							A.seekable = !1;
						},
						close() {
							e?.buffer?.length && e(10);
						},
						read(A, e, i, a) {
							for (var g = 0, s = 0; s < a; s++) {
								try {
									var I = t();
								} catch (r) {
									throw new cA(29);
								}
								if (void 0 === I && 0 === g) throw new cA(6);
								if (null == I) break;
								g++, e[i + s] = I;
							}
							return g && (A.node.atime = Date.now()), g;
						},
						write(A, t, i, a) {
							for (var g = 0; g < a; g++) try {
								e(t[i + g]);
							} catch (s) {
								throw new cA(29);
							}
							return a && (A.node.mtime = A.node.ctime = Date.now()), g;
						}
					}), KA(A, i, a);
				}
				function At(A, t, e) {
					if ("/" === t.charAt(0)) return t;
					if (A = -100 === A ? "/" : bA(A).path, 0 == t.length) {
						if (!e) throw new cA(44);
						return A;
					}
					return A + "/" + t;
				}
				function tt(A, t) {
					D[A >> 2] = t.dev, D[A + 4 >> 2] = t.mode, m[A + 8 >> 2] = t.nlink, D[A + 12 >> 2] = t.uid, D[A + 16 >> 2] = t.gid, D[A + 20 >> 2] = t.rdev, p[A + 24 >> 3] = BigInt(t.size), D[A + 32 >> 2] = 4096, D[A + 36 >> 2] = t.blocks;
					var e = t.atime.getTime(), i = t.mtime.getTime(), a = t.ctime.getTime();
					return p[A + 40 >> 3] = BigInt(Math.floor(e / 1e3)), m[A + 48 >> 2] = e % 1e3 * 1e6, p[A + 56 >> 3] = BigInt(Math.floor(i / 1e3)), m[A + 64 >> 2] = i % 1e3 * 1e6, p[A + 72 >> 3] = BigInt(Math.floor(a / 1e3)), m[A + 80 >> 2] = a % 1e3 * 1e6, p[A + 88 >> 3] = BigInt(t.ino), 0;
				}
				var et, it, at, gt = void 0, st = () => {
					var A = D[+gt >> 2];
					return gt += 4, A;
				}, It = 0, rt = [
					0,
					31,
					60,
					91,
					121,
					152,
					182,
					213,
					244,
					274,
					305,
					335
				], ot = [
					0,
					31,
					59,
					90,
					120,
					151,
					181,
					212,
					243,
					273,
					304,
					334
				], nt = {}, Bt = (A) => {
					f = A, H || 0 < It || (i.onExit?.(A), N = !0), E(A, new U(A));
				}, Ct = {}, Et = () => {
					if (!et) {
						var A, t = {
							USER: "web_user",
							LOGNAME: "web_user",
							PATH: "/",
							PWD: "/",
							HOME: "/home/web_user",
							LANG: ("object" == typeof navigator && navigator.languages && navigator.languages[0] || "C").replace("-", "_") + ".UTF-8",
							_: C || "./this.program"
						};
						for (A in Ct) void 0 === Ct[A] ? delete t[A] : t[A] = Ct[A];
						var e = [];
						for (A in t) e.push(`${A}=${t[A]}`);
						et = e;
					}
					return et;
				}, ht = (A) => {
					var t = $(A) + 1, e = Gt(t);
					return AA(A, w, e, t), e;
				}, Qt = 0, lt = (A, t) => (t = 1 == t ? Gt(A.length) : yt(A.length), A.subarray || A.slice || (A = new Uint8Array(A)), w.set(A, t), t), ct = [], ut = (A) => {
					it.delete(at.get(A)), at.set(A, null), ct.push(A);
				}, ft = (A, t) => {
					if (!it) {
						it = /* @__PURE__ */ new WeakMap();
						var e = at.length;
						if (it) for (var i = 0; i < 0 + e; i++) {
							var a = at.get(i);
							a && it.set(a, i);
						}
					}
					if (e = it.get(A) || 0) return e;
					if (ct.length) e = ct.pop();
					else {
						try {
							at.grow(1);
						} catch (r) {
							if (!(r instanceof RangeError)) throw r;
							throw "Unable to grow wasm table. Set ALLOW_TABLE_GROWTH.";
						}
						e = at.length - 1;
					}
					try {
						at.set(e, A);
					} catch (r) {
						if (!(r instanceof TypeError)) throw r;
						if ("function" == typeof WebAssembly.Function) {
							var g = WebAssembly.Function;
							i = {
								i: "i32",
								j: "i64",
								f: "f32",
								d: "f64",
								e: "externref",
								p: "i32"
							}, a = {
								parameters: [],
								results: "v" == t[0] ? [] : [i[t[0]]]
							};
							for (var s = 1; s < t.length; ++s) a.parameters.push(i[t[s]]);
							t = new g(a, A);
						} else {
							i = [1], a = t.slice(0, 1), t = t.slice(1), s = {
								i: 127,
								p: 127,
								j: 126,
								f: 125,
								d: 124,
								e: 111
							}, i.push(96);
							var I = t.length;
							for (g of (128 > I ? i.push(I) : i.push(I % 128 | 128, I >> 7), t)) i.push(s[g]);
							"v" == a ? i.push(0) : i.push(1, s[a]), t = [
								0,
								97,
								115,
								109,
								1,
								0,
								0,
								0,
								1
							], 128 > (g = i.length) ? t.push(g) : t.push(g % 128 | 128, g >> 7), t.push(...i), t.push(2, 7, 1, 1, 101, 1, 102, 0, 0, 7, 5, 1, 1, 102, 0, 0), t = new WebAssembly.Module(new Uint8Array(t)), t = new WebAssembly.Instance(t, { e: { f: A } }).exports.f;
						}
						at.set(e, t);
					}
					return it.set(A, e), e;
				};
				EA = Array(4096), vA(IA, "/"), YA("/tmp"), YA("/home"), YA("/home/web_user"), function() {
					YA("/dev"), UA(259, {
						read: () => 0,
						write: (A, t, e, i) => i,
						Va: () => 0
					}), KA("/dev/null", 259), iA(1280, gA), iA(1536, sA), KA("/dev/tty", 1280), KA("/dev/tty1", 1536);
					var A = /* @__PURE__ */ new Uint8Array(1024), t = 0, e = () => (0 === t && (V(A), t = A.byteLength), A[--t]);
					$A("random", e), $A("urandom", e), YA("/dev/shm"), YA("/dev/shm/tmp");
				}(), function() {
					YA("/proc");
					var A = YA("/proc/self");
					YA("/proc/self/fd"), vA({ Xa() {
						var t = SA(A, "fd", 16895, 73);
						return t.Ma = { Va: IA.Ma.Va }, t.La = {
							lookup(A, t) {
								var e = bA(A = +t);
								return (A = {
									parent: null,
									Xa: { zb: "fake" },
									La: { readlink: () => e.path },
									id: A + 1
								}).parent = A;
							},
							readdir: () => Array.from(BA.entries()).filter(([, A]) => A).map(([A]) => A.toString())
						}, t;
					} }, "/proc/self/fd");
				}(), IA.vb = new cA(44), IA.vb.stack = "<generic error, no stack>";
				var dt, wt = {
					a: (A, t, e, i) => L(`Assertion failed: ${A ? O(w, A) : ""}, at: ` + [
						t ? t ? O(w, t) : "" : "unknown filename",
						e,
						i ? i ? O(w, i) : "" : "unknown function"
					]),
					i: function(A, t) {
						try {
							return TA(A = A ? O(w, A) : "", t), 0;
						} catch (e) {
							if ("ErrnoError" !== e.name) throw e;
							return -e.Pa;
						}
					},
					L: function(A, t, e) {
						try {
							if (t = At(A, t = t ? O(w, t) : ""), -8 & e) return -28;
							var i = dA(t, { $a: !0 }).node;
							return i ? (A = "", 4 & e && (A += "r"), 2 & e && (A += "w"), 1 & e && (A += "x"), A && MA(i, A) ? -2 : 0) : -44;
						} catch (a) {
							if ("ErrnoError" !== a.name) throw a;
							return -a.Pa;
						}
					},
					j: function(A, t) {
						try {
							var e = bA(A);
							return OA(e, e.node, t, !1), 0;
						} catch (i) {
							if ("ErrnoError" !== i.name) throw i;
							return -i.Pa;
						}
					},
					h: function(A) {
						try {
							var t = bA(A);
							return RA(t, t.node, {
								timestamp: Date.now(),
								Fb: !1
							}), 0;
						} catch (e) {
							if ("ErrnoError" !== e.name) throw e;
							return -e.Pa;
						}
					},
					b: function(A, t, e) {
						gt = e;
						try {
							var i = bA(A);
							switch (t) {
								case 0:
									var a = st();
									if (0 > a) break;
									for (; BA[a];) a++;
									return function(A, t = -1) {
										return A = FA(A, t), A.Ma?.Rb?.(A), A;
									}(i, a).fd;
								case 1:
								case 2:
								case 13:
								case 14: return 0;
								case 3: return i.flags;
								case 4: return a = st(), i.flags |= a, 0;
								case 12: return a = st(), y[a + 0 >> 1] = 2, 0;
							}
							return -28;
						} catch (g) {
							if ("ErrnoError" !== g.name) throw g;
							return -g.Pa;
						}
					},
					g: function(A, t) {
						try {
							var e = bA(A), i = e.node, a = e.Ma.Ta;
							return A = a ? e : i, a ?? (a = i.La.Ta), kA(a), tt(t, a(A));
						} catch (g) {
							if ("ErrnoError" !== g.name) throw g;
							return -g.Pa;
						}
					},
					H: function(A, t) {
						t = -9007199254740992 > t || 9007199254740992 < t ? NaN : Number(t);
						try {
							if (isNaN(t)) return 61;
							var e = bA(A);
							if (0 > t || !(2097155 & e.flags)) throw new cA(28);
							return jA(e, e.node, t), 0;
						} catch (i) {
							if ("ErrnoError" !== i.name) throw i;
							return -i.Pa;
						}
					},
					G: function(A, t) {
						try {
							if (0 === t) return -28;
							var e = $("/") + 1;
							return t < e ? -68 : (AA("/", w, A, t), e);
						} catch (i) {
							if ("ErrnoError" !== i.name) throw i;
							return -i.Pa;
						}
					},
					K: function(A, t) {
						try {
							return tt(t, PA(A = A ? O(w, A) : "", !0));
						} catch (e) {
							if ("ErrnoError" !== e.name) throw e;
							return -e.Pa;
						}
					},
					C: function(A, t, e) {
						try {
							return YA(t = At(A, t = t ? O(w, t) : ""), e), 0;
						} catch (i) {
							if ("ErrnoError" !== i.name) throw i;
							return -i.Pa;
						}
					},
					J: function(A, t, e, i) {
						try {
							t = t ? O(w, t) : "";
							var a = 256 & i;
							return t = At(A, t, 4096 & i), tt(e, a ? PA(t, !0) : PA(t));
						} catch (g) {
							if ("ErrnoError" !== g.name) throw g;
							return -g.Pa;
						}
					},
					x: function(A, t, e, i) {
						gt = i;
						try {
							return zA(t = At(A, t = t ? O(w, t) : ""), e, i ? st() : 0).fd;
						} catch (a) {
							if ("ErrnoError" !== a.name) throw a;
							return -a.Pa;
						}
					},
					v: function(A, t, e, i) {
						try {
							if (t = At(A, t = t ? O(w, t) : ""), 0 >= i) return -28;
							var a = dA(t).node;
							if (!a) throw new cA(44);
							if (!a.La.readlink) throw new cA(28);
							var g = a.La.readlink(a), s = Math.min(i, $(g)), I = d[e + s];
							return AA(g, w, e, i + 1), d[e + s] = I, s;
						} catch (r) {
							if ("ErrnoError" !== r.name) throw r;
							return -r.Pa;
						}
					},
					u: function(A) {
						try {
							return HA(A = A ? O(w, A) : ""), 0;
						} catch (t) {
							if ("ErrnoError" !== t.name) throw t;
							return -t.Pa;
						}
					},
					f: function(A, t) {
						try {
							return tt(t, PA(A = A ? O(w, A) : ""));
						} catch (e) {
							if ("ErrnoError" !== e.name) throw e;
							return -e.Pa;
						}
					},
					r: function(A, t, e) {
						try {
							return t = At(A, t = t ? O(w, t) : ""), 0 === e ? JA(t) : 512 === e ? HA(t) : L("Invalid flags passed to unlinkat"), 0;
						} catch (i) {
							if ("ErrnoError" !== i.name) throw i;
							return -i.Pa;
						}
					},
					q: function(A, t, e) {
						try {
							t = At(A, t = t ? O(w, t) : "", !0);
							var i, a, g = Date.now();
							if (e) {
								var s = m[e >> 2] + 4294967296 * D[e + 4 >> 2], I = D[e + 8 >> 2];
								i = 1073741823 == I ? g : 1073741822 == I ? null : 1e3 * s + I / 1e6, s = m[(e += 16) >> 2] + 4294967296 * D[e + 4 >> 2], a = 1073741823 == (I = D[e + 8 >> 2]) ? g : 1073741822 == I ? null : 1e3 * s + I / 1e6;
							} else a = i = g;
							if (null !== (a ?? i)) {
								A = i;
								var r = dA(t, { $a: !0 }).node;
								kA(r.La.Ua)(r, {
									atime: A,
									mtime: a
								});
							}
							return 0;
						} catch (o) {
							if ("ErrnoError" !== o.name) throw o;
							return -o.Pa;
						}
					},
					m: () => L(""),
					l: () => {
						H = !1, It = 0;
					},
					A: function(A, t) {
						A = -9007199254740992 > A || 9007199254740992 < A ? NaN : Number(A), A = /* @__PURE__ */ new Date(1e3 * A), D[t >> 2] = A.getSeconds(), D[t + 4 >> 2] = A.getMinutes(), D[t + 8 >> 2] = A.getHours(), D[t + 12 >> 2] = A.getDate(), D[t + 16 >> 2] = A.getMonth(), D[t + 20 >> 2] = A.getFullYear() - 1900, D[t + 24 >> 2] = A.getDay();
						var e = A.getFullYear();
						D[t + 28 >> 2] = (0 != e % 4 || 0 == e % 100 && 0 != e % 400 ? ot : rt)[A.getMonth()] + A.getDate() - 1 | 0, D[t + 36 >> 2] = -60 * A.getTimezoneOffset(), e = new Date(A.getFullYear(), 6, 1).getTimezoneOffset();
						var i = new Date(A.getFullYear(), 0, 1).getTimezoneOffset();
						D[t + 32 >> 2] = 0 | (e != i && A.getTimezoneOffset() == Math.min(i, e));
					},
					y: function(A, t, e, i, a, g, s) {
						a = -9007199254740992 > a || 9007199254740992 < a ? NaN : Number(a);
						try {
							if (isNaN(a)) return 61;
							var I = bA(i);
							if (2 & t && !(2 & e) && 2 != (2097155 & I.flags)) throw new cA(2);
							if (1 == (2097155 & I.flags)) throw new cA(2);
							if (!I.Ma.ib) throw new cA(43);
							if (!A) throw new cA(28);
							var r = I.Ma.ib(I, A, a, t, e), o = r.Kb;
							return D[g >> 2] = r.Ab, m[s >> 2] = o, 0;
						} catch (n) {
							if ("ErrnoError" !== n.name) throw n;
							return -n.Pa;
						}
					},
					z: function(A, t, e, i, a, g) {
						g = -9007199254740992 > g || 9007199254740992 < g ? NaN : Number(g);
						try {
							var s = bA(a);
							if (2 & e) {
								if (e = g, 32768 != (61440 & s.node.mode)) throw new cA(43);
								if (!(2 & i)) {
									var I = w.slice(A, A + t);
									s.Ma.jb && s.Ma.jb(s, I, e, t, i);
								}
							}
						} catch (r) {
							if ("ErrnoError" !== r.name) throw r;
							return -r.Pa;
						}
					},
					n: (A, t) => (nt[A] && (clearTimeout(nt[A].id), delete nt[A]), t ? (nt[A] = {
						id: setTimeout(() => {
							delete nt[A], ((A) => {
								if (!N) try {
									if (A(), !(H || 0 < It)) try {
										f = A = f, Bt(A);
									} catch (t) {
										t instanceof U || "unwind" == t || E(1, t);
									}
								} catch (t) {
									t instanceof U || "unwind" == t || E(1, t);
								}
							})(() => St(A, performance.now()));
						}, t),
						Xb: t
					}, 0) : 0),
					B: (A, t, e, i) => {
						var a = (/* @__PURE__ */ new Date()).getFullYear(), g = new Date(a, 0, 1).getTimezoneOffset();
						a = new Date(a, 6, 1).getTimezoneOffset(), m[A >> 2] = 60 * Math.max(g, a), D[t >> 2] = Number(g != a), A = (t = (A) => {
							var t = Math.abs(A);
							return `UTC${0 <= A ? "-" : "+"}${String(Math.floor(t / 60)).padStart(2, "0")}${String(t % 60).padStart(2, "0")}`;
						})(g), t = t(a), a < g ? (AA(A, w, e, 17), AA(t, w, i, 17)) : (AA(A, w, i, 17), AA(t, w, e, 17));
					},
					d: () => Date.now(),
					s: () => 2147483648,
					c: () => performance.now(),
					o: (A) => {
						var t = w.length;
						if (2147483648 < (A >>>= 0)) return !1;
						for (var e = 1; 4 >= e; e *= 2) {
							var i = t * (1 + .2 / e);
							i = Math.min(i, A + 100663296);
							A: {
								i = (Math.min(2147483648, 65536 * Math.ceil(Math.max(A, i) / 65536)) - u.buffer.byteLength + 65535) / 65536 | 0;
								try {
									u.grow(i), k();
									var a = 1;
									break A;
								} catch (g) {}
								a = void 0;
							}
							if (a) return !0;
						}
						return !1;
					},
					E: (A, t) => {
						var e = 0;
						return Et().forEach((i, a) => {
							var g = t + e;
							for (a = m[A + 4 * a >> 2] = g, g = 0; g < i.length; ++g) d[a++] = i.charCodeAt(g);
							d[a] = 0, e += i.length + 1;
						}), 0;
					},
					F: (A, t) => {
						var e = Et();
						m[A >> 2] = e.length;
						var i = 0;
						return e.forEach((A) => i += A.length + 1), m[t >> 2] = i, 0;
					},
					e: function(A) {
						try {
							return ZA(bA(A)), 0;
						} catch (t) {
							if ("ErrnoError" !== t.name) throw t;
							return t.Pa;
						}
					},
					p: function(A, t) {
						try {
							var e = bA(A);
							return d[t] = e.tty ? 2 : pA(e.mode) ? 3 : 40960 == (61440 & e.mode) ? 7 : 4, y[t + 2 >> 1] = 0, p[t + 8 >> 3] = BigInt(0), p[t + 16 >> 3] = BigInt(0), 0;
						} catch (i) {
							if ("ErrnoError" !== i.name) throw i;
							return i.Pa;
						}
					},
					w: function(A, t, e, i) {
						try {
							A: {
								var a = bA(A);
								A = t;
								for (var g, s = t = 0; s < e; s++) {
									var I = m[A >> 2], r = m[A + 4 >> 2];
									A += 8;
									var o = VA(a, d, I, r, g);
									if (0 > o) {
										var n = -1;
										break A;
									}
									if (t += o, o < r) break;
									void 0 !== g && (g += o);
								}
								n = t;
							}
							return m[i >> 2] = n, 0;
						} catch (B) {
							if ("ErrnoError" !== B.name) throw B;
							return B.Pa;
						}
					},
					D: function(A, t, e, i) {
						t = -9007199254740992 > t || 9007199254740992 < t ? NaN : Number(t);
						try {
							if (isNaN(t)) return 61;
							var a = bA(A);
							return WA(a, t, e), p[i >> 3] = BigInt(a.position), a.ob && 0 === t && 0 === e && (a.ob = null), 0;
						} catch (g) {
							if ("ErrnoError" !== g.name) throw g;
							return g.Pa;
						}
					},
					I: function(A) {
						try {
							var t = bA(A);
							return t.Ma?.fsync ? t.Ma.fsync(t) : 0;
						} catch (e) {
							if ("ErrnoError" !== e.name) throw e;
							return e.Pa;
						}
					},
					t: function(A, t, e, i) {
						try {
							A: {
								var a = bA(A);
								A = t;
								for (var g, s = t = 0; s < e; s++) {
									var I = m[A >> 2], r = m[A + 4 >> 2];
									A += 8;
									var o = XA(a, d, I, r, g);
									if (0 > o) {
										var n = -1;
										break A;
									}
									if (t += o, o < r) break;
									void 0 !== g && (g += o);
								}
								n = t;
							}
							return m[i >> 2] = n, 0;
						} catch (B) {
							if ("ErrnoError" !== B.name) throw B;
							return B.Pa;
						}
					},
					k: Bt
				};
				(async function() {
					function A(A) {
						return dt = A.exports, u = dt.M, k(), at = dt.O, F--, i.monitorRunDependencies?.(F), 0 == F && R && (A = R, R = null, A()), dt;
					}
					F++, i.monitorRunDependencies?.(F);
					var t = { a: wt };
					i.instantiateWasm ? new Promise((e) => {
						i.instantiateWasm(t, (t, i) => {
							A(t), e(t.exports);
						});
					}) : (b ?? (b = i.locateFile ? i.locateFile("sql-wasm.wasm", h) : h + "sql-wasm.wasm"), A((await async function(A) {
						var t = b;
						if (!M && "function" == typeof WebAssembly.instantiateStreaming && !_(t) && !r) try {
							var e = fetch(t, { credentials: "same-origin" });
							return await WebAssembly.instantiateStreaming(e, A);
						} catch (i) {
							c(`wasm streaming compile failed: ${i}`), c("falling back to ArrayBuffer instantiation");
						}
						return async function(A, t) {
							try {
								var e = await async function(A) {
									if (!M) try {
										var t = await o(A);
										return new Uint8Array(t);
									} catch {}
									if (A == b && M) A = new Uint8Array(M);
									else {
										if (!n) throw "both async and sync fetching of the wasm failed";
										A = n(A);
									}
									return A;
								}(A);
								return await WebAssembly.instantiate(e, t);
							} catch (i) {
								c(`failed to asynchronously prepare wasm: ${i}`), L(i);
							}
						}(t, A);
					}(t)).instance));
				})(), i._sqlite3_free = (A) => (i._sqlite3_free = dt.P)(A), i._sqlite3_value_text = (A) => (i._sqlite3_value_text = dt.Q)(A), i._sqlite3_prepare_v2 = (A, t, e, a, g) => (i._sqlite3_prepare_v2 = dt.R)(A, t, e, a, g), i._sqlite3_step = (A) => (i._sqlite3_step = dt.S)(A), i._sqlite3_reset = (A) => (i._sqlite3_reset = dt.T)(A), i._sqlite3_exec = (A, t, e, a, g) => (i._sqlite3_exec = dt.U)(A, t, e, a, g), i._sqlite3_finalize = (A) => (i._sqlite3_finalize = dt.V)(A), i._sqlite3_column_name = (A, t) => (i._sqlite3_column_name = dt.W)(A, t), i._sqlite3_column_text = (A, t) => (i._sqlite3_column_text = dt.X)(A, t), i._sqlite3_column_type = (A, t) => (i._sqlite3_column_type = dt.Y)(A, t), i._sqlite3_errmsg = (A) => (i._sqlite3_errmsg = dt.Z)(A), i._sqlite3_clear_bindings = (A) => (i._sqlite3_clear_bindings = dt._)(A), i._sqlite3_value_blob = (A) => (i._sqlite3_value_blob = dt.$)(A), i._sqlite3_value_bytes = (A) => (i._sqlite3_value_bytes = dt.aa)(A), i._sqlite3_value_double = (A) => (i._sqlite3_value_double = dt.ba)(A), i._sqlite3_value_int = (A) => (i._sqlite3_value_int = dt.ca)(A), i._sqlite3_value_type = (A) => (i._sqlite3_value_type = dt.da)(A), i._sqlite3_result_blob = (A, t, e, a) => (i._sqlite3_result_blob = dt.ea)(A, t, e, a), i._sqlite3_result_double = (A, t) => (i._sqlite3_result_double = dt.fa)(A, t), i._sqlite3_result_error = (A, t, e) => (i._sqlite3_result_error = dt.ga)(A, t, e), i._sqlite3_result_int = (A, t) => (i._sqlite3_result_int = dt.ha)(A, t), i._sqlite3_result_int64 = (A, t) => (i._sqlite3_result_int64 = dt.ia)(A, t), i._sqlite3_result_null = (A) => (i._sqlite3_result_null = dt.ja)(A), i._sqlite3_result_text = (A, t, e, a) => (i._sqlite3_result_text = dt.ka)(A, t, e, a), i._sqlite3_aggregate_context = (A, t) => (i._sqlite3_aggregate_context = dt.la)(A, t), i._sqlite3_column_count = (A) => (i._sqlite3_column_count = dt.ma)(A), i._sqlite3_data_count = (A) => (i._sqlite3_data_count = dt.na)(A), i._sqlite3_column_blob = (A, t) => (i._sqlite3_column_blob = dt.oa)(A, t), i._sqlite3_column_bytes = (A, t) => (i._sqlite3_column_bytes = dt.pa)(A, t), i._sqlite3_column_double = (A, t) => (i._sqlite3_column_double = dt.qa)(A, t), i._sqlite3_bind_blob = (A, t, e, a, g) => (i._sqlite3_bind_blob = dt.ra)(A, t, e, a, g), i._sqlite3_bind_double = (A, t, e) => (i._sqlite3_bind_double = dt.sa)(A, t, e), i._sqlite3_bind_int = (A, t, e) => (i._sqlite3_bind_int = dt.ta)(A, t, e), i._sqlite3_bind_text = (A, t, e, a, g) => (i._sqlite3_bind_text = dt.ua)(A, t, e, a, g), i._sqlite3_bind_parameter_index = (A, t) => (i._sqlite3_bind_parameter_index = dt.va)(A, t), i._sqlite3_sql = (A) => (i._sqlite3_sql = dt.wa)(A), i._sqlite3_normalized_sql = (A) => (i._sqlite3_normalized_sql = dt.xa)(A), i._sqlite3_changes = (A) => (i._sqlite3_changes = dt.ya)(A), i._sqlite3_close_v2 = (A) => (i._sqlite3_close_v2 = dt.za)(A), i._sqlite3_create_function_v2 = (A, t, e, a, g, s, I, r, o) => (i._sqlite3_create_function_v2 = dt.Aa)(A, t, e, a, g, s, I, r, o), i._sqlite3_update_hook = (A, t, e) => (i._sqlite3_update_hook = dt.Ba)(A, t, e), i._sqlite3_open = (A, t) => (i._sqlite3_open = dt.Ca)(A, t);
				var yt = i._malloc = (A) => (yt = i._malloc = dt.Da)(A), Dt = i._free = (A) => (Dt = i._free = dt.Ea)(A);
				i._RegisterExtensionFunctions = (A) => (i._RegisterExtensionFunctions = dt.Fa)(A);
				var mt = (A, t) => (mt = dt.Ga)(A, t), St = (A, t) => (St = dt.Ha)(A, t), pt = (A) => (pt = dt.Ia)(A), Gt = (A) => (Gt = dt.Ja)(A), Mt = () => (Mt = dt.Ka)();
				if (i.stackSave = () => Mt(), i.stackRestore = (A) => pt(A), i.stackAlloc = (A) => Gt(A), i.cwrap = (A, t, e, a) => {
					var g = !e || e.every((A) => "number" === A || "boolean" === A);
					return "string" !== t && g && !a ? i["_" + A] : (...a) => ((A, t, e, a) => {
						var g = {
							string: (A) => {
								var t = 0;
								return null != A && 0 !== A && (t = ht(A)), t;
							},
							array: (A) => {
								var t = Gt(A.length);
								return d.set(A, t), t;
							}
						};
						A = i["_" + A];
						var s, I = [], r = 0;
						if (a) for (var o = 0; o < a.length; o++) {
							var n = g[e[o]];
							n ? (0 === r && (r = Mt()), I[o] = n(a[o])) : I[o] = a[o];
						}
						return s = e = A(...I), 0 !== r && pt(r), "string" === t ? s ? O(w, s) : "" : "boolean" === t ? !!s : s;
					})(A, t, e, a);
				}, i.addFunction = ft, i.removeFunction = ut, i.UTF8ToString = T, i.ALLOC_NORMAL = Qt, i.allocate = lt, i.allocateUTF8OnStack = ht, i.preInit) for ("function" == typeof i.preInit && (i.preInit = [i.preInit]); 0 < i.preInit.length;) i.preInit.pop()();
				return function A() {
					function t() {
						if (i.calledRun = !0, !N) {
							var A, t;
							if (i.noFSInit || hA || (hA = !0, e ?? (e = i.stdin), A ?? (A = i.stdout), t ?? (t = i.stderr), e ? $A("stdin", e) : qA("/dev/tty", "/dev/stdin"), A ? $A("stdout", null, A) : qA("/dev/tty", "/dev/stdout"), t ? $A("stderr", null, t) : qA("/dev/tty1", "/dev/stderr"), zA("/dev/stdin", 0), zA("/dev/stdout", 1), zA("/dev/stderr", 1)), dt.N(), QA = !1, i.onRuntimeInitialized?.(), i.postRun) for ("function" == typeof i.postRun && (i.postRun = [i.postRun]); i.postRun.length;) {
								var e = i.postRun.shift();
								x.unshift(e);
							}
							v(x);
						}
					}
					if (0 < F) R = A;
					else {
						if (i.preRun) for ("function" == typeof i.preRun && (i.preRun = [i.preRun]); i.preRun.length;) K();
						v(Y), 0 < F ? R = A : i.setStatus ? (i.setStatus("Running..."), setTimeout(() => {
							setTimeout(() => i.setStatus(""), 1), t();
						}, 1)) : t();
					}
				}(), a;
			}), e);
		};
		"function" == typeof define && define.amd ? define([], function() {
			return i;
		}) : "object" == typeof A && (A.Module = i);
	})(), 1);
	let yB = null;
	function DB(A) {
		return "QuotaExceededError" === (A?.name || A?.inner?.name || "") || /quota/i.test(String(A?.message || ""));
	}
	Object.freeze({
		titulo: "Este arquivo tem posição no mapa",
		corpo: "Ele pode entrar como imagem georreferenciada, no lugar certo do mapa, ou como figura, onde você clicar.",
		corpoSemFigura: "Ele entra como imagem georreferenciada, no lugar certo do mapa. Um TIFF não entra como figura.",
		abrir: "Abrir como imagem georreferenciada",
		figura: "Colocar como figura"
	}), Object.freeze({
		frase: "Confira no mapa onde ela cai antes de converter.",
		botao: "Conferir e corrigir no mapa"
	}), Object.freeze({
		titulo: "Esta imagem não diz onde fica no mapa",
		corpo: "Marque na imagem e no mapa alguns lugares que você reconhece, e ela vai para o lugar certo. Ou coloque-a como figura, para posicionar à mão.",
		figura: "Colocar como figura",
		pontos: "Georreferenciar por pontos"
	}), Object.freeze({
		texto: "Escolha um GeoTIFF, um GeoPDF, ou um PNG ou JPG com o arquivo de posição ao lado (.wld, .pgw, .jgw). A imagem entra no mapa no lugar certo.",
		semPosicao: "Imagem sem posição (carta escaneada, croqui, foto)? Escolha-a assim mesmo: você marca alguns lugares na imagem e no mapa."
	}), Object.freeze({
		titulo: "Esta imagem não diz onde fica no mapa",
		corpo: "Marque na imagem e no mapa alguns lugares que você reconhece, e ela vai para o lugar certo. Se você tem o arquivo de posição dela (.tfw ou .wld), escolha-o junto com a imagem.",
		corpoSemMapa: "Escolha junto com a imagem o arquivo de posição dela (.tfw ou .wld), ou abra-a pela ferramenta Imagem georreferenciada, num mapa, e marque nela e no mapa alguns lugares que você reconhece."
	}), Object.freeze({
		conta: "Ela vai para o seu Meu Acervo e gasta a cota pelo tamanho final.",
		local: "Sem conta, ela fica guardada neste navegador, neste computador. Quando você entrar na conta, pode enviá-la ao Meu Acervo sem converter de novo.",
		acervoSemMapa: "Ela vai para o seu Meu Acervo e aparece em Meus quando terminar. Para vê-la no mapa, adicione-a pelo Catálogo."
	}), Object.freeze({
		publicada: (A) => `"${A}" está no seu Meu Acervo e no mapa.`,
		publicadaSemMapa: (A) => `"${A}" está no seu Meu Acervo.`,
		guardada: (A) => `"${A}" está guardada neste computador e no mapa.`,
		enviada: (A) => `"${A}" foi enviada ao seu Meu Acervo.`,
		cancelada: "Conversão cancelada. Nada foi guardado.",
		envioCancelado: "Envio cancelado. Nada ficou no seu Meu Acervo. A imagem ficou guardada neste computador: para removê-la, abra a ferramenta Imagem georreferenciada e use \"Apagar deste computador\" em \"Guardadas neste computador\".",
		canceladaDepoisDePublicar: "Envio cancelado. A imagem chegou ao servidor antes do cancelamento e foi para a lixeira do Meu Acervo, que não gasta a cota, e nada ficou neste computador. Ela volta pela Lixeira da página Meu Acervo, em até 30 dias.",
		canceladaDepoisDePublicarGuardada: "Envio cancelado. A imagem chegou ao servidor antes do cancelamento e foi para a lixeira do Meu Acervo, que não gasta a cota, e continua guardada neste computador. A do Meu Acervo volta pela Lixeira da página Meu Acervo, em até 30 dias.",
		canceladaTardeDemais: "Envio cancelado tarde demais. A imagem já tinha chegado ao servidor e continua no seu Meu Acervo, contando na cota, porque não foi possível mandá-la para a lixeira. Para tirá-la, apague-a na página Meu Acervo.",
		enderecoCanceladoTardeDemais: "Cancelado tarde demais. O endereço já tinha chegado ao servidor e continua no seu Meu Acervo, porque não foi possível mandá-lo para a lixeira. Para tirá-lo, apague-o na página Meu Acervo.",
		limpeza: (A) => `Uma conversão interrompida deixou ${function(A) {
			if (!Number.isFinite(A) || A < 0) return "?";
			const t = A / 1048576;
			return t >= 1024 ? `${(t / 1024).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} GB` : t < 10 ? `${t.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} MB` : `${Math.round(t).toLocaleString("pt-BR")} MB`;
		}(A)} neste computador, e eles foram liberados.`,
		envioInterrompido: "Envio interrompido. A imagem continua guardada neste computador: envie de novo pela ferramenta Imagem georreferenciada, e o envio continua de onde parou."
	}), Object.freeze({
		sem_posicao: "Não foi possível converter a imagem",
		world_file: "O world file não se lê",
		pixels: "Imagem grande demais para PNG ou JPG",
		vazia: "A imagem não tem dado",
		fora_do_mundo: "As coordenadas não cabem no sistema",
		sistema: "Sistema de referência não suportado",
		sem_espaco: "Sem espaço neste computador",
		compressao: "Compressão que o navegador não lê",
		truncado: "Arquivo incompleto",
		vazio: "Arquivo vazio",
		formato: "Formato que a ferramenta não lê",
		pdf_tempo: "A conversão do PDF demorou demais",
		pdf_grande: "PDF grande demais para o navegador",
		pdf_pesado: "PDF grande demais para o navegador",
		pdf_paginas: "PDF grande demais para o navegador",
		pdf_recorte: "Recorte sem área",
		pdf_sem_georreferencia: "Este PDF não tem posição no mapa",
		pdf_ilegivel: "O PDF não pôde ser lido",
		sessao: "A sessão terminou",
		rede: "A camada não respondeu",
		recorte_invalido: "O recorte da moldura não serve"
	}), Object.freeze({
		titulo: "Esta imagem não entra num atlas do servidor",
		corpo: "Sua conta ainda não tem Meu Acervo (falta a lotação), e uma imagem guardada só neste computador não entra num atlas do servidor. Abra um atlas local para guardá-la aqui, ou peça a lotação ao administrador."
	}), Object.freeze({
		titulo: "Formato que a ferramenta não lê",
		corpo: "JPEG 2000, ECW e MrSID não são lidos pela ferramenta. Converta a imagem para GeoTIFF num SIG e tente de novo."
	});
	const mB = {
		fonte: null,
		sistema: null,
		paraPixel: null,
		caixa: null,
		plano: null,
		recorte: null
	}, SB = () => performance.now();
	function pB(A) {
		const t = new OffscreenCanvas(256, 256), e = t.getContext("2d"), i = new OffscreenCanvas(256, 256);
		return {
			bloco(A, t, e) {
				i.width === t && i.height === e || (i.width = t, i.height = e), i.getContext("2d").putImageData(new ImageData(A, t, e), 0, 0);
			},
			async tile(a, g) {
				e.clearRect(0, 0, 256, 256), e.drawImage(i, 256 * a, 256 * g, 256, 256, 0, 0, 256, 256);
				const s = await t.convertToBlob({
					type: "image/webp",
					quality: A ?? .85
				});
				return new Uint8Array(await s.arrayBuffer());
			}
		};
	}
	async function GB(A, t, e = null) {
		const { fonte: i, plano: a } = mB;
		if (!a) throw new Error("converter antes de planejar");
		const g = SB(), s = await async function(A) {
			const { bandasCor: t, esticar: e } = rB(A);
			if (!e) return null;
			const i = A.niveis.length - 1, { largura: a, altura: g } = A.niveis[i], s = a * g <= 4e6, I = s ? 1 : Math.max(1, Math.ceil(32 * a * Math.max(1, Math.floor(g / 256)) / 1e6)), r = s ? [[0, g]] : Array.from({ length: 32 }, (A, t) => {
				const e = Math.floor(t * g / 32);
				return [e, Math.min(g, e + Math.max(1, Math.floor(g / 256)))];
			}), o = [];
			let n = 1;
			for (const [E, h] of r) {
				const { dados: e, nb: g, mascara: s } = await A.lerJanela(i, [
					0,
					E,
					a,
					h
				]);
				n = g;
				const r = t.map((A) => Math.min(A, g - 1)), B = a * (h - E);
				for (let t = 0; t < B; t += I) if (aB(e, t, g, r, A.nodata, s)) for (let A = 0; A < g; A += 1) o.push(e[t * g + A]);
			}
			const B = Math.floor(o.length / n), C = [...new Set(t.map((A) => Math.min(A, n - 1)))];
			return function(A, t, e, i, a) {
				const g = new Array(e).fill(null);
				for (const s of i) {
					const i = [];
					for (let g = 0; g < t; g += 1) a() && i.push(A[g * e + s]);
					if (!i.length) {
						g[s] = [0, 1];
						continue;
					}
					const I = Float64Array.from(i).sort(), r = I[Math.floor(.02 * (I.length - 1))], o = I[Math.floor(.98 * (I.length - 1))];
					g[s] = [r, o > r ? o : r + 1];
				}
				return g;
			}(o, B, n, C, () => !0);
		}(i), I = await async function(A) {
			const t = await Ws();
			let e = [];
			const i = async () => {
				if (!e.length) return;
				const A = t.transaction(Ts, "readwrite"), i = A.objectStore(Ts);
				for (const [t, a] of e) i.put(a, t);
				e = [], await Vs(A);
			};
			return {
				async gravar(t, a, g, s) {
					e.push([[
						A,
						t,
						a,
						g
					], s]), e.length >= 256 && await i();
				},
				async fechar(e) {
					await i();
					const a = t.transaction(js, "readwrite"), g = a.objectStore(js), s = await Xs(g.get(A));
					s && g.put({
						...s,
						...e,
						estado: zs.PRONTA,
						convertidaEm: (/* @__PURE__ */ new Date()).toISOString()
					}), await Vs(a);
				},
				abandonar() {
					e = [];
				}
			};
		}(A);
		let r = 0;
		try {
			const A = await async function({ fonte: A, plano: t, paraPixel: e, faixas: i, codificador: a, gravar: g, aoProgredir: s, recorte: I = null, fundoClaro: r = null }) {
				const { bandasCor: o } = rB(A), n = {}, B = {
					xMin: 1 / 0,
					xMax: -1 / 0,
					yMin: 1 / 0,
					yMax: -1 / 0
				};
				let C = 0, E = 0, h = 0, Q = null;
				for (const l of [...t.niveis].reverse()) {
					const c = CI(l.z), u = c / 256;
					n[l.z] = 0;
					for (let f = l.y0; f <= l.y1; f += 8) for (let d = l.x0; d <= l.x1; d += 8) {
						const w = Math.min(8, l.x1 - d + 1), y = Math.min(8, l.y1 - f + 1), D = 256 * w, m = 256 * y;
						C += w * y;
						const S = () => s?.({
							z: l.z,
							feitos: C,
							gravados: E,
							bytes: h
						}), p = BB({
							fonte: A,
							paraPixel: e,
							recorte: I,
							m: c,
							px: u,
							bx: d,
							by: f,
							w: D,
							h: m
						});
						if (!p) {
							S();
							continue;
						}
						const { malha: G, iNivel: M, s: N, wx0: _, wy0: k, wx1: b, wy1: F } = p, { dados: R, nb: L, mascara: U } = await A.lerJanela(M, [
							_,
							k,
							b,
							F
						]);
						Q && Q.length === D * m * 4 || (Q = new Uint8ClampedArray(D * m * 4));
						const { rgba: v, algum: x } = sB({
							w: D,
							h: m,
							gx: G.gx,
							gy: G.gy,
							gw: G.gw,
							cols: A.colunas,
							rows: A.linhas,
							s: N,
							wx0: _,
							wy0: k,
							ww: b - _,
							wh: F - k,
							dados: R,
							nb: L,
							bandasCor: o.map((A) => Math.min(A, L - 1)),
							nodata: A.nodata,
							mascara: U,
							faixas: i,
							float: "float" === A.formato,
							saida: Q,
							dentro: I?.dentro ?? null
						});
						if (x && (null == r || IB(v, r))) {
							await a.bloco(v, D, m);
							for (let A = 0; A < y; A += 1) for (let e = 0; e < w; e += 1) {
								if (!oB(v, D, e, A)) continue;
								const i = await a.tile(e, A), s = d + e, I = f + A;
								await g(l.z, s, I, i), E += 1, n[l.z] += 1, h += i.length, l.z === t.zMax && (B.xMin = Math.min(B.xMin, s), B.xMax = Math.max(B.xMax, s), B.yMin = Math.min(B.yMin, I), B.yMax = Math.max(B.yMax, I));
							}
							S();
						} else S();
					}
					if (!n[l.z]) throw new qs("vazia", null != r ? "Com o fundo claro removido, a imagem ficou sem nenhum pixel. Suba o limiar ou desligue a opção e tente de novo." : "A imagem não tem nenhum pixel com dado: confira o valor sem dado (nodata) e a máscara do arquivo.");
				}
				return {
					porZoom: n,
					gravados: E,
					bytes: h,
					gravadosNoMaximo: B
				};
			}({
				fonte: i,
				plano: a,
				paraPixel: mB.paraPixel,
				faixas: s,
				recorte: mB.recorte,
				fundoClaro: e,
				codificador: pB(t),
				gravar: (A, t, e, i) => I.gravar(A, t, e, i),
				aoProgredir: ({ z: A, feitos: t, gravados: e, bytes: i }) => {
					const g = SB();
					g - r < 250 || (r = g, self.postMessage({
						tipo: "progresso",
						fase: "converter",
						z: A,
						feitos: t,
						total: a.totalTiles,
						gravados: e,
						bytes: i
					}));
				}
			}), o = {
				...CB(a, mB.caixa, A),
				sistema: mB.sistema.nome
			};
			return await I.fechar(o), {
				...o,
				ms: Math.round(SB() - g),
				leitor: i.leitor,
				esticamento: s
			};
		} catch (o) {
			if (I.abandonar?.(), DB(o)) throw new qs("sem_espaco", "O navegador ficou sem espaço para guardar a imagem neste computador. Libere espaço no disco, ou apague imagens guardadas pela ferramenta, e tente de novo.");
			throw o;
		}
	}
	async function MB(A, t) {
		const e = SB(), { bytes: a, tiles: g } = await async function(t, e, i, a) {
			const g = new t.Database();
			try {
				g.run("PRAGMA journal_mode=DELETE; PRAGMA page_size=4096;CREATE TABLE metadata (name text, value text);CREATE TABLE tiles (zoom_level integer, tile_column integer, tile_row integer, tile_data blob);CREATE UNIQUE INDEX tile_index on tiles (zoom_level, tile_column, tile_row);");
				const t = g.prepare("INSERT INTO tiles VALUES (?,?,?,?)");
				g.run("BEGIN");
				let e = 0;
				a?.(0);
				const I = await (s = (A, i, g, s) => {
					t.run([
						A,
						i,
						EB(A, g),
						s
					]), e += 1, e % 500 == 0 && a?.(e);
				}, async function(A, t) {
					const e = await Ws(), i = await Xs(e.transaction(js).objectStore(js).get(A));
					if (!i || i.estado !== zs.PRONTA) throw new Error("imagem local ausente ou incompleta");
					return await new Promise((i, a) => {
						const g = e.transaction(Ts).objectStore(Ts).openCursor(((A) => IDBKeyRange.bound([A], [A, []]))(A));
						g.onsuccess = () => {
							const A = g.result;
							if (!A) return void i();
							const [, e, a, s] = A.key;
							t(e, a, s, A.value instanceof Uint8Array ? A.value : new Uint8Array(A.value)), A.continue();
						}, g.onerror = () => a(g.error);
					}), i;
				}(A, s));
				g.run("COMMIT"), t.free();
				const r = g.prepare("INSERT INTO metadata VALUES (?,?)");
				for (const [A, a] of Object.entries({
					name: i,
					type: "overlay",
					version: "1.3",
					description: "",
					format: "webp",
					bounds: I.bounds.join(","),
					minzoom: String(I.minzoom),
					maxzoom: String(I.maxzoom)
				})) r.run([A, a]);
				return r.free(), {
					bytes: g.export(),
					tiles: e
				};
			} finally {
				g.close();
			}
			var s;
		}(await (yB || (yB = function(A) {
			const t = [
				A,
				A?.default,
				A?.default?.default,
				A?.Module,
				A?.default?.Module
			].find((A) => "function" == typeof A);
			if (!t) throw new Error("sql.js: o inicializador não está no módulo carregado");
			return t;
		}(wB)({ locateFile: () => new URL("/ebgeo/assets/sql-wasm-C1U8OeUW.wasm", self.location.href).href }).catch((A) => {
			throw yB = null, A;
		})), yB), 0, t, (A) => self.postMessage({
			tipo: "progresso",
			fase: "empacotar",
			feitos: A
		}));
		try {
			return {
				arquivo: await AI(A, a),
				bytes: a.length,
				tiles: g,
				ms: Math.round(SB() - e)
			};
		} catch (s) {
			if (DB(s)) throw new qs("sem_espaco", "O navegador ficou sem espaço para preparar o envio. Libere espaço no disco e tente de novo.");
			throw s;
		}
	}
	self.onmessage = async (A) => {
		const t = A.data || {};
		try {
			let A;
			if ("inspecionar" === t.op) {
				mB.fonte = await oI(t.arquivos);
				const { lerJanela: e, ...i } = mB.fonte;
				A = {
					...i,
					avaliacao: vs(mB.fonte.sistemaDeclarado)
				};
			} else if ("planejar" === t.op) A = function(A, t = null) {
				const e = function(A) {
					if (A?.definicao) return {
						definicao: A.definicao,
						nome: A.nome || "sistema do arquivo"
					};
					const t = is(A?.epsg);
					return t ? {
						definicao: t,
						nome: ss(A.epsg)
					} : null;
				}(A);
				if (!e) throw new qs("sistema", "O sistema escolhido não é um dos que a ferramenta converte.");
				const i = nB(mB.fonte, e, t);
				Object.assign(mB, {
					sistema: e,
					paraPixel: i.paraPixel,
					caixa: i.caixa,
					plano: i.plano,
					recorte: i.recorte
				});
				const { niveis: a, ...g } = i.plano;
				return {
					...g,
					niveis: a.map(({ z: A, n: t }) => ({
						z: A,
						n: t
					})),
					limites: i.limites,
					sistema: e.nome
				};
			}(t.sistema, t.pontos ?? null);
			else if ("converter" === t.op) A = await GB(t.id, t.qualidade, t.fundoClaro ?? null);
			else {
				if ("empacotar" !== t.op) throw String(t.op).startsWith("pdf") ? /* @__PURE__ */ new Error("este conversor não abre PDF") : /* @__PURE__ */ new Error(`operação desconhecida: ${t.op}`);
				A = await MB(t.id, t.nome);
			}
			self.postMessage({
				tipo: "resultado",
				op: t.op,
				resultado: A
			});
		} catch (e) {
			self.postMessage({
				tipo: "erro",
				op: t.op,
				codigo: e instanceof qs ? e.codigo : DB(e) ? "sem_espaco" : "interno",
				mensagem: e instanceof qs ? e.message : String(e?.message || e)
			});
		}
	};
})();
