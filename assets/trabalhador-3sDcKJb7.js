(function() {
	var A = Object.create, g = Object.defineProperty, I = Object.getOwnPropertyDescriptor, t = Object.getOwnPropertyNames, i = Object.getPrototypeOf, B = Object.prototype.hasOwnProperty, C = (A, g, I) => () => {
		if (I) throw I[0];
		try {
			return A && (g = A(A = 0)), g;
		} catch (t) {
			throw I = [t], t;
		}
	}, e = (A, g) => () => (g || (A((g = { exports: {} }).exports, g, g.exports), A = null), g.exports), Q = (A, I) => {
		let t = {};
		for (var i in A) g(t, i, {
			get: A[i],
			enumerable: !0
		});
		return I || g(t, Symbol.toStringTag, { value: "Module" }), t;
	}, a = (C, e, Q) => (Q = null != C ? A(i(C)) : {}, ((A, i, C, e) => {
		if (i && "object" == typeof i || "function" == typeof i) for (var Q, a = t(i), s = 0, E = a.length; s < E; s++) Q = a[s], B.call(A, Q) || void 0 === Q || g(A, Q, {
			get: ((A) => i[A]).bind(null, Q),
			enumerable: !(e = I(i, Q)) || e.enumerable
		});
		return A;
	})(!e && C && C.__esModule && B.call(C, "default") ? Q : g(Q, "default", {
		value: C,
		enumerable: !0
	}), C));
	function s(A) {
		return (g, ...I) => o(A, g, I);
	}
	function E(A, g) {
		return s(l(A, g).get);
	}
	const { apply: o, construct: r, defineProperty: n, get: h, getOwnPropertyDescriptor: l, getPrototypeOf: c, has: w, ownKeys: D, set: d, setPrototypeOf: y } = Reflect, { EPSILON: f, MAX_SAFE_INTEGER: S, isFinite: u, isNaN: G } = Number, { iterator: N, species: k, toStringTag: F, for: M } = Symbol, R = Object, { create: U, defineProperty: L, freeze: p, is: m } = R, Y = R.prototype, K = (Y.__lookupGetter__ && Y.__lookupGetter__, R.hasOwn || Y.hasOwnProperty, Array), b = (K.isArray, K.prototype), _ = (b.join, b.push, b.toLocaleString, b[N]), J = s(_), { abs: H, trunc: x } = Math, q = ArrayBuffer, v = (q.isView, q.prototype), O = (v.slice, E(v, "byteLength"), "undefined" != typeof SharedArrayBuffer ? SharedArrayBuffer : null), T = (O && E(O.prototype, "byteLength"), c(Uint8Array)), P = (T.from, T.prototype), j = (P[N], P.keys, P.values, P.entries, P.set, P.reverse, P.fill, P.copyWithin, P.sort, P.slice, P.subarray, E(P, "buffer"), E(P, "byteOffset"), E(P, "length"), E(P, F), Uint8Array), Z = Uint16Array, z = Uint32Array, V = Float32Array, W = c([][N]()), X = s(W.next), $ = s(function* () {}().next), AA = c(W), gA = DataView.prototype, IA = s(gA.getUint16), tA = (gA.setUint16, WeakSet.prototype), iA = (tA.add, tA.has, WeakMap), BA = iA.prototype, CA = s(BA.get), eA = (BA.has, s(BA.set)), QA = new iA(), aA = U(null, {
		next: { value: function() {
			const A = CA(QA, this);
			return X(A);
		} },
		[N]: { value: function() {
			return this;
		} }
	}), sA = new iA(), EA = U(AA, { next: {
		value: function() {
			const A = CA(sA, this);
			return $(A);
		},
		writable: !0,
		configurable: !0
	} });
	for (const Ws of D(W)) "next" !== Ws && L(EA, Ws, l(W, Ws));
	const oA = new q(4), rA = new V(oA), nA = new z(oA), hA = new Z(512), lA = new j(512);
	for (let Ws = 0; Ws < 256; ++Ws) {
		const A = Ws - 127;
		A < -24 ? (hA[Ws] = 0, hA[256 | Ws] = 32768, lA[Ws] = 24, lA[256 | Ws] = 24) : A < -14 ? (hA[Ws] = 1024 >> -A - 14, hA[256 | Ws] = 1024 >> -A - 14 | 32768, lA[Ws] = -A - 1, lA[256 | Ws] = -A - 1) : A <= 15 ? (hA[Ws] = A + 15 << 10, hA[256 | Ws] = A + 15 << 10 | 32768, lA[Ws] = 13, lA[256 | Ws] = 13) : A < 128 ? (hA[Ws] = 31744, hA[256 | Ws] = 64512, lA[Ws] = 24, lA[256 | Ws] = 24) : (hA[Ws] = 31744, hA[256 | Ws] = 64512, lA[Ws] = 13, lA[256 | Ws] = 13);
	}
	const cA = new z(2048);
	for (let Ws = 1; Ws < 1024; ++Ws) {
		let A = Ws << 13, g = 0;
		for (; !(8388608 & A);) A <<= 1, g -= 8388608;
		A &= -8388609, g += 947912704, cA[Ws] = A | g;
	}
	for (let Ws = 1024; Ws < 2048; ++Ws) cA[Ws] = 939524096 + (Ws - 1024 << 13);
	const wA = new z(64);
	for (let Ws = 1; Ws < 31; ++Ws) wA[Ws] = Ws << 23;
	wA[31] = 1199570944, wA[32] = 2147483648;
	for (let Ws = 33; Ws < 63; ++Ws) wA[Ws] = 2147483648 + (Ws - 32 << 23);
	wA[63] = 3347054592;
	const DA = new Z(64);
	for (let Ws = 1; Ws < 64; ++Ws) 32 !== Ws && (DA[Ws] = 1024);
	function dA(A, g, ...I) {
		return function(A) {
			const g = A >> 10;
			return nA[0] = cA[DA[g] + (1023 & A)] + wA[g], rA[0];
		}(IA(A, g, ...function(A) {
			if (A[N] === _ && W.next === X) return A;
			const g = U(aA);
			return eA(QA, g, J(A)), g;
		}(I)));
	}
	function yA(A, g, I) {
		const t = I && I.debug || !1;
		t && console.log("[xml-utils] getting " + g + " in " + A);
		const i = "object" == typeof A ? A.outer : A, B = i.slice(0, i.indexOf(">") + 1), C = ["\"", "'"];
		for (let e = 0; e < C.length; e++) {
			const A = C[e], I = g + "\\=" + A + "([^" + A + "]*)" + A;
			t && console.log("[xml-utils] pattern:", I);
			const i = new RegExp(I).exec(B);
			if (t && console.log("[xml-utils] match:", i), i) return i[1];
		}
	}
	function fA(A, g, I) {
		const t = new RegExp(g).exec(A.slice(I));
		return t ? I + t.index + t[0].length - 1 : -1;
	}
	function SA(A, g) {
		const I = new RegExp(g, "g"), t = A.match(I);
		return t ? t.length : 0;
	}
	function uA(A, g, I) {
		const t = I && I.debug || !1, i = !(I && !1 === typeof I.nested), B = I && I.startIndex || 0;
		t && console.log("[xml-utils] starting findTagByName with", g, " and ", I);
		const C = function(A, g, I) {
			const t = new RegExp(g).exec(A.slice(I));
			return t ? I + t.index : -1;
		}(A, `<${g}[ \n>/]`, B);
		if (t && console.log("[xml-utils] start:", C), -1 === C) return;
		const e = A.slice(C + g.length);
		let Q = fA(e, "^[^<]*[ /]>", 0);
		const a = -1 !== Q && "/" === e[Q - 1];
		if (t && console.log("[xml-utils] selfClosing:", a), !1 === a) if (i) {
			let A = 0, I = 1, t = 0;
			for (; -1 !== (Q = fA(e, "[ /]" + g + ">", A));) {
				const i = e.substring(A, Q + 1);
				if (I += SA(i, "<" + g + "[ \n	>]"), t += SA(i, "</" + g + ">"), t >= I) break;
				A = Q;
			}
		} else Q = fA(e, "[ /]" + g + ">", 0);
		const s = C + g.length + Q + 1;
		if (t && console.log("[xml-utils] end:", s), -1 === s) return;
		const E = A.slice(C, s);
		let o;
		return o = a ? null : E.slice(E.indexOf(">") + 1, E.lastIndexOf("<")), {
			inner: o,
			outer: E,
			start: C,
			end: s
		};
	}
	function GA(A) {
		const g = MA[A];
		if (void 0 === g) throw new RangeError(`Invalid field type: ${A}`);
		return g;
	}
	function NA(A, g, I, t = !1, i = !1) {
		UA[g] = A, LA[A] = {
			tag: A,
			name: g,
			type: "string" == typeof I ? FA[I] : I,
			isArray: t,
			eager: i
		};
	}
	function kA(A) {
		return "number" == typeof A ? A : UA[A];
	}
	var FA, MA, RA, UA, LA, pA, mA, YA, KA, bA, _A, JA = C(() => {
		FA = {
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
		}, MA = {
			[FA.BYTE]: 1,
			[FA.ASCII]: 1,
			[FA.SBYTE]: 1,
			[FA.UNDEFINED]: 1,
			[FA.SHORT]: 2,
			[FA.SSHORT]: 2,
			[FA.LONG]: 4,
			[FA.SLONG]: 4,
			[FA.FLOAT]: 4,
			[FA.IFD]: 4,
			[FA.RATIONAL]: 8,
			[FA.SRATIONAL]: 8,
			[FA.DOUBLE]: 8,
			[FA.LONG8]: 8,
			[FA.SLONG8]: 8,
			[FA.IFD8]: 8
		}, RA = {
			NewSubfileType: {
				tag: 254,
				type: FA.LONG,
				eager: !0
			},
			SubfileType: {
				tag: 255,
				type: FA.SHORT,
				eager: !0
			},
			ImageWidth: {
				tag: 256,
				type: FA.SHORT,
				eager: !0
			},
			ImageLength: {
				tag: 257,
				type: FA.SHORT,
				eager: !0
			},
			BitsPerSample: {
				tag: 258,
				type: FA.SHORT,
				isArray: !0,
				eager: !0
			},
			Compression: {
				tag: 259,
				type: FA.SHORT,
				eager: !0
			},
			PhotometricInterpretation: {
				tag: 262,
				type: FA.SHORT,
				eager: !0
			},
			Threshholding: {
				tag: 263,
				type: FA.SHORT
			},
			CellWidth: {
				tag: 264,
				type: FA.SHORT
			},
			CellLength: {
				tag: 265,
				type: FA.SHORT
			},
			FillOrder: {
				tag: 266,
				type: FA.SHORT
			},
			DocumentName: {
				tag: 269,
				type: FA.ASCII
			},
			ImageDescription: {
				tag: 270,
				type: FA.ASCII
			},
			Make: {
				tag: 271,
				type: FA.ASCII
			},
			Model: {
				tag: 272,
				type: FA.ASCII
			},
			StripOffsets: {
				tag: 273,
				type: FA.SHORT,
				isArray: !0
			},
			Orientation: {
				tag: 274,
				type: FA.SHORT
			},
			SamplesPerPixel: {
				tag: 277,
				type: FA.SHORT,
				eager: !0
			},
			RowsPerStrip: {
				tag: 278,
				type: FA.SHORT,
				eager: !0
			},
			StripByteCounts: {
				tag: 279,
				type: FA.LONG,
				isArray: !0
			},
			MinSampleValue: {
				tag: 280,
				type: FA.SHORT,
				isArray: !0
			},
			MaxSampleValue: {
				tag: 281,
				type: FA.SHORT,
				isArray: !0
			},
			XResolution: {
				tag: 282,
				type: FA.RATIONAL
			},
			YResolution: {
				tag: 283,
				type: FA.RATIONAL
			},
			PlanarConfiguration: {
				tag: 284,
				type: FA.SHORT,
				eager: !0
			},
			PageName: {
				tag: 285,
				type: FA.ASCII
			},
			XPosition: {
				tag: 286,
				type: FA.RATIONAL
			},
			YPosition: {
				tag: 287,
				type: FA.RATIONAL
			},
			FreeOffsets: {
				tag: 288,
				type: FA.LONG
			},
			FreeByteCounts: {
				tag: 289,
				type: FA.LONG
			},
			GrayResponseUnit: {
				tag: 290,
				type: FA.SHORT
			},
			GrayResponseCurve: {
				tag: 291,
				type: FA.SHORT,
				isArray: !0
			},
			T4Options: {
				tag: 292,
				type: FA.LONG
			},
			T6Options: {
				tag: 293,
				type: FA.LONG
			},
			ResolutionUnit: {
				tag: 296,
				type: FA.SHORT
			},
			PageNumber: {
				tag: 297,
				type: FA.SHORT,
				isArray: !0
			},
			TransferFunction: {
				tag: 301,
				type: FA.SHORT,
				isArray: !0
			},
			Software: {
				tag: 305,
				type: FA.ASCII
			},
			DateTime: {
				tag: 306,
				type: FA.ASCII
			},
			Artist: {
				tag: 315,
				type: FA.ASCII
			},
			HostComputer: {
				tag: 316,
				type: FA.ASCII
			},
			Predictor: {
				tag: 317,
				type: FA.SHORT
			},
			WhitePoint: {
				tag: 318,
				type: FA.RATIONAL,
				isArray: !0
			},
			PrimaryChromaticities: {
				tag: 319,
				type: FA.RATIONAL,
				isArray: !0
			},
			ColorMap: {
				tag: 320,
				type: FA.SHORT,
				isArray: !0
			},
			HalftoneHints: {
				tag: 321,
				type: FA.SHORT,
				isArray: !0
			},
			TileWidth: {
				tag: 322,
				type: FA.SHORT,
				eager: !0
			},
			TileLength: {
				tag: 323,
				type: FA.SHORT,
				eager: !0
			},
			TileOffsets: {
				tag: 324,
				type: FA.LONG,
				isArray: !0
			},
			TileByteCounts: {
				tag: 325,
				type: FA.SHORT,
				isArray: !0
			},
			InkSet: {
				tag: 332,
				type: FA.SHORT
			},
			InkNames: {
				tag: 333,
				type: FA.ASCII
			},
			NumberOfInks: {
				tag: 334,
				type: FA.SHORT
			},
			DotRange: {
				tag: 336,
				type: FA.BYTE,
				isArray: !0
			},
			TargetPrinter: {
				tag: 337,
				type: FA.ASCII
			},
			ExtraSamples: {
				tag: 338,
				type: FA.BYTE,
				isArray: !0,
				eager: !0
			},
			SampleFormat: {
				tag: 339,
				type: FA.SHORT,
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
				type: FA.SHORT,
				isArray: !0
			},
			JPEGProc: {
				tag: 512,
				type: FA.SHORT
			},
			JPEGInterchangeFormat: {
				tag: 513,
				type: FA.LONG
			},
			JPEGInterchangeFormatLngth: {
				tag: 514,
				type: FA.LONG
			},
			JPEGRestartInterval: {
				tag: 515,
				type: FA.SHORT
			},
			JPEGLosslessPredictors: {
				tag: 517,
				type: FA.SHORT,
				isArray: !0
			},
			JPEGPointTransforms: {
				tag: 518,
				type: FA.SHORT,
				isArray: !0
			},
			JPEGQTables: {
				tag: 519,
				type: FA.LONG,
				isArray: !0
			},
			JPEGDCTables: {
				tag: 520,
				type: FA.LONG,
				isArray: !0
			},
			JPEGACTables: {
				tag: 521,
				type: FA.LONG,
				isArray: !0
			},
			YCbCrCoefficients: {
				tag: 529,
				type: FA.RATIONAL,
				isArray: !0
			},
			YCbCrSubSampling: {
				tag: 530,
				type: FA.SHORT,
				isArray: !0
			},
			YCbCrPositioning: {
				tag: 531,
				type: FA.SHORT
			},
			ReferenceBlackWhite: {
				tag: 532,
				type: FA.LONG,
				isArray: !0
			},
			Copyright: {
				tag: 33432,
				type: FA.ASCII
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
				type: FA.LONG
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
				type: FA.ASCII,
				eager: !0
			},
			Photoshop: { tag: 34377 },
			ModelPixelScale: {
				tag: 33550,
				type: FA.DOUBLE,
				isArray: !0,
				eager: !0
			},
			ModelTiepoint: {
				tag: 33922,
				type: FA.DOUBLE,
				isArray: !0,
				eager: !0
			},
			ModelTransformation: {
				tag: 34264,
				type: FA.DOUBLE,
				isArray: !0,
				eager: !0
			},
			GeoKeyDirectory: {
				tag: 34735,
				type: FA.SHORT,
				isArray: !0,
				eager: !0
			},
			GeoDoubleParams: {
				tag: 34736,
				type: FA.DOUBLE,
				isArray: !0,
				eager: !0
			},
			GeoAsciiParams: {
				tag: 34737,
				type: FA.ASCII,
				eager: !0
			},
			LercParameters: {
				tag: 50674,
				eager: !0
			}
		}, UA = {}, LA = {};
		for (const [A, g] of Object.entries(RA)) {
			const I = g;
			NA(I.tag, I.name || A, I.type, I.isArray, I.eager);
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
		}, mA = {
			Unspecified: 0,
			Assocalpha: 1,
			Unassalpha: 2
		}, YA = {
			Version: 0,
			AddCompression: 1
		}, KA = {
			None: 0,
			Deflate: 1,
			Zstandard: 2
		}, bA = {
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
		}, _A = {};
		for (const [A, g] of Object.entries(bA)) _A[g] = parseInt(A, 10);
	});
	function HA(A, g) {
		let I = A.length - g, t = 0;
		do {
			for (let I = g; I > 0; I--) A[t + g] += A[t], t++;
			I -= g;
		} while (I > 0);
	}
	function xA(A, g, I) {
		let t = 0, i = A.length;
		const B = i / I;
		for (; i > g;) {
			for (let I = g; I > 0; --I) A[t + g] += A[t], ++t;
			i -= g;
		}
		const C = A.slice();
		for (let e = 0; e < B; ++e) for (let g = 0; g < I; ++g) A[I * e + g] = C[(I - g - 1) * B + e];
	}
	var qA, vA, OA, TA, PA, jA, ZA, zA = C(() => {}), VA = C(() => {
		zA(), qA = class {
			constructor(A) {
				this.parameters = A;
			}
			decodeBlock(A) {
				throw new Error("decodeBlock not implemented");
			}
			async decode(A) {
				const g = await this.decodeBlock(A), { tileWidth: I, tileHeight: t, predictor: i, bitsPerSample: B, planarConfiguration: C } = this.parameters;
				return 1 !== i ? function(A, g, I, t, i, B) {
					if (!g || 1 === g) return A;
					for (let Q = 0; Q < i.length; ++Q) {
						if (i[Q] % 8 != 0) throw new Error("When decoding with predictor, only multiple of 8 bits are supported.");
						if (i[Q] !== i[0]) throw new Error("When decoding with predictor, all samples must have the same size.");
					}
					const C = i[0] / 8, e = 2 === B ? 1 : i.length;
					for (let Q = 0; Q < t && !(Q * e * I * C >= A.byteLength); ++Q) {
						let t;
						if (2 === g) {
							switch (i[0]) {
								case 8:
									t = new Uint8Array(A, Q * e * I * C, e * I * C);
									break;
								case 16:
									t = new Uint16Array(A, Q * e * I * C, e * I * C / 2);
									break;
								case 32:
									t = new Uint32Array(A, Q * e * I * C, e * I * C / 4);
									break;
								default: throw new Error(`Predictor 2 not allowed with ${i[0]} bits per sample.`);
							}
							HA(t, e);
						} else 3 === g && (t = new Uint8Array(A, Q * e * I * C, e * I * C), xA(t, e, C));
					}
					return A;
				}(g, i, I, t, Array.isArray(B) || ArrayBuffer.isView(B) ? Array.from(B) : [B], C) : g;
			}
		};
	}), WA = Q({ default: () => vA }), XA = C(() => {
		VA(), vA = class extends qA {
			decodeBlock(A) {
				return A;
			}
		};
	}), $A = Q({ default: () => ZA });
	function Ag(A, g) {
		for (let I = g.length - 1; I >= 0; I--) A.push(g[I]);
		return A;
	}
	var gg, Ig, tg, ig, Bg, Cg, eg, Qg, ag, sg, Eg, og = C(() => {
		VA(), OA = 9, TA = 256, PA = 257, jA = 12, ZA = class extends qA {
			decodeBlock(A) {
				return function(A) {
					const g = /* @__PURE__ */ new Uint16Array(4093), I = /* @__PURE__ */ new Uint8Array(4093);
					for (let n = 0; n <= 257; n++) g[n] = 4096, I[n] = n;
					let t = 258, i = OA, B = 0;
					function C() {
						t = 258, i = OA;
					}
					function e(A) {
						const g = function(A, g, I) {
							const t = g % 8, i = Math.floor(g / 8), B = 8 - t, C = g + I - 8 * (i + 1);
							let e = 8 * (i + 2) - (g + I);
							const Q = 8 * (i + 2) - g;
							if (e = Math.max(0, e), i >= A.length) return console.warn("ran off the end of the buffer before finding EOI_CODE (end on input code)"), PA;
							let a = A[i] & 2 ** (8 - t) - 1;
							a <<= I - B;
							let s = a;
							if (i + 1 < A.length) {
								let g = A[i + 1] >>> e;
								g <<= Math.max(0, I - Q), s += g;
							}
							if (C > 8 && i + 2 < A.length) {
								const t = 8 * (i + 3) - (g + I);
								s += A[i + 2] >>> t;
							}
							return s;
						}(A, B, i);
						return B += i, g;
					}
					function Q(A, i) {
						return I[t] = i, g[t] = A, t++, t - 1;
					}
					function a(A) {
						const t = [];
						for (let i = A; 4096 !== i; i = g[i]) t.push(I[i]);
						return t;
					}
					const s = [];
					C();
					const E = new Uint8Array(A);
					let o, r = e(E);
					for (; r !== PA;) {
						if (r === TA) {
							for (C(), r = e(E); r === TA;) r = e(E);
							if (r === PA) break;
							if (r > TA) throw new Error(`corrupted code at scanline ${r}`);
							Ag(s, a(r)), o = r;
						} else if (r < t) {
							const A = a(r);
							Ag(s, A), void 0 !== o && Q(o, A[A.length - 1]), o = r;
						} else {
							if (void 0 === o) throw new Error(`Invalid LZW code: ${r} with no previous code`);
							const A = a(o);
							if (!A) throw new Error(`Bogus entry. Not in dictionary, ${o} / ${t}, position: ${B}`);
							Ag(s, A), s.push(A[A.length - 1]), Q(o, A[A.length - 1]), o = r;
						}
						t + 1 >= 2 ** i && (i === jA ? o = void 0 : i++), r = e(E);
					}
					return new Uint8Array(s);
				}(A).buffer;
			}
		};
	}), rg = Q({ default: () => Eg });
	function ng(A, g) {
		let I = 0;
		const t = [];
		let i = 16;
		for (; i > 0 && !A[i - 1];) --i;
		t.push({
			children: [],
			index: 0
		});
		let B, C = t[0];
		for (let e = 0; e < i; e++) {
			for (let i = 0; i < A[e]; i++) {
				if (C = t.pop(), !C) throw new Error("buildHuffmanTable: codeLength mismatch");
				for (C.children[C.index] = g[I]; C.index > 0;) if (C = t.pop(), !C) throw new Error("buildHuffmanTable: codeLength mismatch");
				for (C.index++, t.push(C); t.length <= e;) t.push(B = {
					children: [],
					index: 0
				}), C.children[C.index] = B.children, C = B;
				I++;
			}
			e + 1 < i && (t.push(B = {
				children: [],
				index: 0
			}), C.children[C.index] = B.children, C = B);
		}
		return t[0].children;
	}
	function hg(A, g, I, t, i, B, C, e, Q) {
		const { mcusPerLine: a, progressive: s } = I;
		if (t.length > 1 && (void 0 === a || void 0 === I.mcusPerColumn)) throw new Error("Missing MCU dimensions");
		if (1 === t.length && (void 0 === t[0].blocksPerLine || void 0 === t[0].blocksPerColumn)) throw new Error("Missing block dimensions");
		const E = g;
		let o = g, r = 0, n = 0;
		function h() {
			if (n > 0) return n--, r >> n & 1;
			if (r = A[o++], 255 === r) {
				const g = A[o++];
				if (g) throw new Error(`unexpected marker: ${(r << 8 | g).toString(16)}`);
			}
			return n = 7, r >>> 7;
		}
		function l(A) {
			if (!A) throw new Error("Huffman table not found");
			let g, I = A;
			for (; null !== (g = h());) {
				const A = I[g];
				if ("number" == typeof A) return A;
				if ("object" != typeof A) throw new Error("invalid huffman sequence");
				I = A;
			}
			return null;
		}
		function c(A) {
			let g = A, I = 0;
			for (; g > 0;) {
				const A = h();
				if (null === A) return;
				I = I << 1 | A, --g;
			}
			return I;
		}
		function w(A) {
			const g = c(A);
			if (void 0 !== g) return g >= 1 << A - 1 ? g : g + (-1 << A) + 1;
		}
		let D, d = 0, y = 0;
		function f(A, g, I, t, i) {
			const B = I % a, C = (I / a | 0) * A.v + t, e = B * A.h + i;
			if (!A.blocks) throw new Error("Missing blocks");
			g(A, A.blocks[C][e]);
		}
		function S(A, g, I) {
			const t = I / A.blocksPerLine | 0, i = I % A.blocksPerLine;
			if (!A.blocks) throw new Error("Missing blocks");
			g(A, A.blocks[t][i]);
		}
		const u = t.length;
		let G, N, k, F, M, R;
		R = s ? 0 === B ? 0 === e ? function(A, g) {
			const I = l(A.huffmanTableDC);
			if (null === I) throw new Error("Huffman error");
			const t = w(I);
			if (void 0 === t) throw new Error("Unexpected end of data in DC coefficient decoding");
			const i = 0 === I ? 0 : t << Q;
			void 0 === A.pred && (A.pred = 0), A.pred += i, g[0] = A.pred;
		} : function(A, g) {
			const I = h();
			if (null === I) throw new Error("Unexpected end of data in DC coefficient decoding");
			g[0] |= I << Q;
		} : 0 === e ? function(A, g) {
			if (d > 0) return void d--;
			let I = B;
			const t = C;
			for (; I <= t;) {
				const t = l(A.huffmanTableAC);
				if (null === t) throw new Error("Unexpected end of data in AC coefficient decoding");
				const i = 15 & t, B = t >> 4;
				if (0 === i) {
					if (B < 15) {
						const A = c(B);
						if (void 0 === A) throw new Error("Unexpected end of data in AC coefficient decoding");
						d = A + (1 << B) - 1;
						break;
					}
					I += 16;
				} else {
					I += B;
					const A = gg[I], t = w(i);
					if (void 0 === t) throw new Error("Unexpected end of data in AC coefficient decoding");
					g[A] = t * (1 << Q), I++;
				}
			}
		} : function(A, g) {
			let I = B;
			const t = C;
			let i = 0;
			for (; I <= t;) {
				const t = gg[I], B = g[t] < 0 ? -1 : 1;
				switch (y) {
					case 0: {
						const g = l(A.huffmanTableAC);
						if (null === g) throw new Error("Unexpected end of data in AC coefficient decoding");
						const I = 15 & g;
						if (i = g >> 4, 0 === I) if (i < 15) {
							const A = c(i);
							if (void 0 === A) throw new Error("Unexpected end of data in AC coefficient decoding");
							d = A + (1 << i), y = 4;
						} else i = 16, y = 1;
						else {
							if (1 !== I) throw new Error("invalid ACn encoding");
							const A = w(I);
							if (void 0 === A) throw new Error("Unexpected end of data in AC coefficient decoding");
							D = A, y = i ? 2 : 3;
						}
						continue;
					}
					case 1:
					case 2:
						if (g[t]) {
							const A = h();
							if (null === A) throw new Error("Unexpected end of data in AC coefficient decoding");
							g[t] += (A << Q) * B;
						} else i--, 0 === i && (y = 2 === y ? 3 : 0);
						break;
					case 3:
						if (g[t]) {
							const A = h();
							if (null === A) throw new Error("Unexpected end of data in AC coefficient decoding");
							g[t] += (A << Q) * B;
						} else g[t] = D << Q, y = 0;
						break;
					case 4: if (g[t]) {
						const A = h();
						if (null === A) throw new Error("Unexpected end of data in AC coefficient decoding");
						g[t] += (A << Q) * B;
					}
				}
				I++;
			}
			4 === y && (d--, 0 === d && (y = 0));
		} : function(A, g) {
			const I = l(A.huffmanTableDC);
			if (null === I) throw new Error("Huffman error");
			const t = 0 === I ? 0 : w(I);
			if (void 0 === t) throw new Error("Unexpected end of stream");
			void 0 === A.pred && (A.pred = 0), A.pred += t, g[0] = A.pred;
			let i = 1;
			for (; i < 64;) {
				const I = l(A.huffmanTableAC);
				if (null === I) throw new Error("Unexpected end of data in AC coefficient decoding");
				const t = 15 & I, B = I >> 4;
				if (0 === t) {
					if (B < 15) break;
					i += 16;
				} else {
					i += B;
					const A = gg[i], I = w(t);
					if (void 0 === I) throw new Error("Unexpected end of stream");
					g[A] = I, i++;
				}
			}
		};
		let U, L, p = 0;
		L = 1 === u ? t[0].blocksPerLine * t[0].blocksPerColumn : a * I.mcusPerColumn;
		const m = i || L;
		for (; p < L;) {
			for (N = 0; N < u; N++) t[N].pred = 0;
			if (d = 0, 1 === u) for (G = t[0], M = 0; M < m; M++) S(G, R, p), p++;
			else for (M = 0; M < m; M++) {
				for (N = 0; N < u; N++) {
					G = t[N];
					const { h: A, v: g } = G;
					for (k = 0; k < g; k++) for (F = 0; F < A; F++) f(G, R, p, k, F);
				}
				if (p++, p === L) break;
			}
			if (n = 0, U = A[o] << 8 | A[o + 1], U < 65280) throw new Error("marker was not found");
			if (!(U >= 65488 && U <= 65495)) break;
			o += 2;
		}
		return o - E;
	}
	function lg(A) {
		const g = [], { blocksPerLine: I, blocksPerColumn: t } = A;
		if (!I || !t || !A.blocks) throw new Error("Missing component data");
		const i = I << 3, B = /* @__PURE__ */ new Int32Array(64), C = /* @__PURE__ */ new Uint8Array(64);
		function e(g, I, t) {
			const i = A.quantizationTable;
			if (!i) throw new Error("No quantization table found");
			let B, C, e, Q, a, s, E, o, r;
			const n = t;
			let h = 0;
			for (; h < 64; h++) n[h] = g[h] * i[h];
			for (h = 0; h < 8; ++h) {
				const A = 8 * h;
				0 !== n[1 + A] || 0 !== n[2 + A] || 0 !== n[3 + A] || 0 !== n[4 + A] || 0 !== n[5 + A] || 0 !== n[6 + A] || 0 !== n[7 + A] ? (B = Qg * n[0 + A] + 128 >> 8, C = Qg * n[4 + A] + 128 >> 8, e = n[2 + A], Q = n[6 + A], a = ag * (n[1 + A] - n[7 + A]) + 128 >> 8, o = ag * (n[1 + A] + n[7 + A]) + 128 >> 8, s = n[3 + A] << 4, E = n[5 + A] << 4, r = B - C + 1 >> 1, B = B + C + 1 >> 1, C = r, r = e * eg + Q * Cg + 128 >> 8, e = e * Cg - Q * eg + 128 >> 8, Q = r, r = a - E + 1 >> 1, a = a + E + 1 >> 1, E = r, r = o + s + 1 >> 1, s = o - s + 1 >> 1, o = r, r = B - Q + 1 >> 1, B = B + Q + 1 >> 1, Q = r, r = C - e + 1 >> 1, C = C + e + 1 >> 1, e = r, r = a * Bg + o * ig + 2048 >> 12, a = a * ig - o * Bg + 2048 >> 12, o = r, r = s * tg + E * Ig + 2048 >> 12, s = s * Ig - E * tg + 2048 >> 12, E = r, n[0 + A] = B + o, n[7 + A] = B - o, n[1 + A] = C + E, n[6 + A] = C - E, n[2 + A] = e + s, n[5 + A] = e - s, n[3 + A] = Q + a, n[4 + A] = Q - a) : (r = Qg * n[0 + A] + 512 >> 10, n[0 + A] = r, n[1 + A] = r, n[2 + A] = r, n[3 + A] = r, n[4 + A] = r, n[5 + A] = r, n[6 + A] = r, n[7 + A] = r);
			}
			for (h = 0; h < 8; ++h) {
				const A = h;
				0 !== n[8 + A] || 0 !== n[16 + A] || 0 !== n[24 + A] || 0 !== n[32 + A] || 0 !== n[40 + A] || 0 !== n[48 + A] || 0 !== n[56 + A] ? (B = Qg * n[0 + A] + 2048 >> 12, C = Qg * n[32 + A] + 2048 >> 12, e = n[16 + A], Q = n[48 + A], a = ag * (n[8 + A] - n[56 + A]) + 2048 >> 12, o = ag * (n[8 + A] + n[56 + A]) + 2048 >> 12, s = n[24 + A], E = n[40 + A], r = B - C + 1 >> 1, B = B + C + 1 >> 1, C = r, r = e * eg + Q * Cg + 2048 >> 12, e = e * Cg - Q * eg + 2048 >> 12, Q = r, r = a - E + 1 >> 1, a = a + E + 1 >> 1, E = r, r = o + s + 1 >> 1, s = o - s + 1 >> 1, o = r, r = B - Q + 1 >> 1, B = B + Q + 1 >> 1, Q = r, r = C - e + 1 >> 1, C = C + e + 1 >> 1, e = r, r = a * Bg + o * ig + 2048 >> 12, a = a * ig - o * Bg + 2048 >> 12, o = r, r = s * tg + E * Ig + 2048 >> 12, s = s * Ig - E * tg + 2048 >> 12, E = r, n[0 + A] = B + o, n[56 + A] = B - o, n[8 + A] = C + E, n[48 + A] = C - E, n[16 + A] = e + s, n[40 + A] = e - s, n[24 + A] = Q + a, n[32 + A] = Q - a) : (r = Qg * t[h + 0] + 8192 >> 14, n[0 + A] = r, n[8 + A] = r, n[16 + A] = r, n[24 + A] = r, n[32 + A] = r, n[40 + A] = r, n[48 + A] = r, n[56 + A] = r);
			}
			for (h = 0; h < 64; ++h) {
				const A = 128 + (n[h] + 8 >> 4);
				I[h] = A < 0 ? 0 : A > 255 ? 255 : A;
			}
		}
		for (let Q = 0; Q < t; Q++) {
			const t = Q << 3;
			for (let A = 0; A < 8; A++) g.push(new Uint8Array(i));
			for (let i = 0; i < I; i++) {
				e(A.blocks[Q][i], C, B);
				let I = 0;
				const a = i << 3;
				for (let A = 0; A < 8; A++) {
					const i = g[t + A];
					for (let A = 0; A < 8; A++) i[a + A] = C[I++];
				}
			}
		}
		return g;
	}
	var cg, wg, Dg, dg, yg, fg, Sg, ug, Gg, Ng, kg, Fg, Mg, Rg, Ug, Lg, pg, mg, Yg, Kg, bg, _g, Jg, Hg, xg, qg, vg, Og, Tg, Pg, jg, Zg, zg, Vg, Wg, Xg, $g, AI, gI, II, tI, iI, BI, CI, eI, QI, aI, sI, EI, oI, rI, nI, hI, lI, cI, wI, DI, dI, yI, fI, SI, uI, GI, NI, kI, FI, MI, RI, UI, LI, pI, mI, YI, KI, bI, _I, JI, HI, xI, qI, vI, OI, TI, PI, jI, ZI, zI, VI, WI, XI, $I, At, gt, It, tt, it, Bt, Ct, et, Qt, at, st, Et, ot, rt, nt, ht, lt, ct, wt, Dt, dt, yt, ft, St, ut, Gt, Nt, kt, Ft, Mt, Rt, Ut, Lt, pt, mt, Yt, Kt, bt, _t, Jt, Ht, xt, qt, vt, Ot, Tt, Pt, jt, Zt, zt, Vt, Wt, Xt, $t, Ai, gi, Ii, ti, ii, Bi, Ci, ei, Qi, ai, si, Ei, oi, ri, ni, hi, li, ci, wi, Di, di, yi, fi, Si, ui, Gi, Ni, ki, Fi, Mi, Ri, Ui, Li, pi = C(() => {
		VA(), gg = new Int32Array([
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
		]), Ig = 4017, tg = 799, ig = 3406, Bg = 2276, Cg = 1567, eg = 3784, Qg = 5793, ag = 2896, sg = class {
			constructor() {
				this.jfif = null, this.adobe = null, this.resetInterval = 0, this.quantizationTables = [], this.huffmanTablesAC = [], this.huffmanTablesDC = [], this.frames = [];
			}
			resetFrames() {
				this.frames = [];
			}
			parse(A) {
				let g = 0;
				function I() {
					const I = A[g] << 8 | A[g + 1];
					return g += 2, I;
				}
				function t() {
					const t = I(), i = A.subarray(g, g + t - 2);
					return g += i.length, i;
				}
				function i(A) {
					let g, I, t = 0, i = 0;
					for (I in A.components) A.components.hasOwnProperty(I) && (g = A.components[I], t < g.h && (t = g.h), i < g.v && (i = g.v));
					const B = Math.ceil(A.samplesPerLine / 8 / t), C = Math.ceil(A.scanLines / 8 / i);
					for (I in A.components) if (A.components.hasOwnProperty(I)) {
						g = A.components[I];
						const e = Math.ceil(Math.ceil(A.samplesPerLine / 8) * g.h / t), Q = Math.ceil(Math.ceil(A.scanLines / 8) * g.v / i), a = B * g.h, s = C * g.v, E = [];
						for (let A = 0; A < s; A++) {
							const A = [];
							for (let g = 0; g < a; g++) A.push(/* @__PURE__ */ new Int32Array(64));
							E.push(A);
						}
						g.blocksPerLine = e, g.blocksPerColumn = Q, g.blocks = E;
					}
					A.maxH = t, A.maxV = i, A.mcusPerLine = B, A.mcusPerColumn = C;
				}
				let B = I();
				if (65496 !== B) throw new Error("SOI not found");
				for (B = I(); 65497 !== B;) {
					switch (B) {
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
							const A = t();
							65504 === B && 74 === A[0] && 70 === A[1] && 73 === A[2] && 70 === A[3] && 0 === A[4] && (this.jfif = {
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
							}), 65518 === B && 65 === A[0] && 100 === A[1] && 111 === A[2] && 98 === A[3] && 101 === A[4] && 0 === A[5] && (this.adobe = {
								version: A[6],
								flags0: A[7] << 8 | A[8],
								flags1: A[9] << 8 | A[10],
								transformCode: A[11]
							});
							break;
						}
						case 65499: {
							const t = I() + g - 2;
							for (; g < t;) {
								const t = A[g++], i = /* @__PURE__ */ new Int32Array(64);
								if (t >> 4) {
									if (t >> 4 != 1) throw new Error("DQT: invalid table spec");
									for (let A = 0; A < 64; A++) i[gg[A]] = I();
								} else for (let I = 0; I < 64; I++) i[gg[I]] = A[g++];
								this.quantizationTables[15 & t] = i;
							}
							break;
						}
						case 65472:
						case 65473:
						case 65474: {
							I();
							const t = {
								extended: 65473 === B,
								progressive: 65474 === B,
								precision: A[g++],
								scanLines: I(),
								samplesPerLine: I(),
								components: {},
								componentsOrder: [],
								maxH: 0,
								maxV: 0,
								mcusPerLine: 0,
								mcusPerColumn: 0
							}, C = A[g++];
							let e;
							for (let I = 0; I < C; I++) {
								e = A[g];
								const I = A[g + 1] >> 4, i = 15 & A[g + 1], B = A[g + 2];
								t.componentsOrder.push(e), t.components[e] = {
									h: I,
									v: i,
									quantizationIdx: B,
									blocksPerLine: 0,
									blocksPerColumn: 0,
									blocks: []
								}, g += 3;
							}
							i(t), this.frames.push(t);
							break;
						}
						case 65476: {
							const t = I();
							for (let I = 2; I < t;) {
								const t = A[g++], i = /* @__PURE__ */ new Uint8Array(16);
								let B = 0;
								for (let I = 0; I < 16; I++, g++) i[I] = A[g], B += i[I];
								const C = new Uint8Array(B);
								for (let I = 0; I < B; I++, g++) C[I] = A[g];
								I += 17 + B, t >> 4 ? this.huffmanTablesAC[15 & t] = ng(i, C) : this.huffmanTablesDC[15 & t] = ng(i, C);
							}
							break;
						}
						case 65501:
							I(), this.resetInterval = I();
							break;
						case 65498: {
							I();
							const t = A[g++], i = [], B = this.frames[0];
							for (let I = 0; I < t; I++) {
								const I = B.components[A[g++]], t = A[g++];
								I.huffmanTableDC = this.huffmanTablesDC[t >> 4], I.huffmanTableAC = this.huffmanTablesAC[15 & t], i.push(I);
							}
							const C = A[g++], e = A[g++], Q = A[g++], a = hg(A, g, B, i, this.resetInterval, C, e, Q >> 4, 15 & Q);
							g += a;
							break;
						}
						case 65535:
							255 !== A[g] && g--;
							break;
						default:
							if (255 === A[g - 3] && A[g - 2] >= 192 && A[g - 2] <= 254) {
								g -= 3;
								break;
							}
							throw new Error(`unknown JPEG marker ${B.toString(16)}`);
					}
					B = I();
				}
			}
			getResult() {
				const { frames: A } = this;
				if (0 === this.frames.length) throw new Error("no frames were decoded");
				this.frames.length > 1 && console.warn("more than one frame is not supported");
				for (let a = 0; a < this.frames.length; a++) {
					const A = this.frames[a].components;
					for (const g of Object.keys(A)) {
						const I = A[g].quantizationIdx;
						"number" == typeof I && (A[g].quantizationTable = this.quantizationTables[I], delete A[g].quantizationIdx);
					}
				}
				const g = A[0];
				if (!g.maxH || !g.maxV) throw new Error("Invalid frame dimensions");
				const { components: I, componentsOrder: t } = g, i = [], B = g.samplesPerLine, C = g.scanLines;
				for (let a = 0; a < t.length; a++) {
					const A = I[t[a]];
					i.push({
						lines: lg(A),
						scaleX: A.h / g.maxH,
						scaleY: A.v / g.maxV
					});
				}
				const e = new Uint8Array(B * C * i.length);
				let Q = 0;
				for (let a = 0; a < C; ++a) for (let A = 0; A < B; ++A) for (let g = 0; g < i.length; ++g) {
					const I = i[g];
					e[Q] = I.lines[0 | a * I.scaleY][0 | A * I.scaleX], ++Q;
				}
				return e;
			}
		}, Eg = class extends qA {
			constructor(A) {
				super(A), this.reader = new sg(), A.JPEGTables && this.reader.parse(A.JPEGTables);
			}
			decodeBlock(A) {
				return this.reader.resetFrames(), this.reader.parse(new Uint8Array(A)), this.reader.getResult().buffer;
			}
		};
	});
	function mi(A) {
		let g = A.length;
		for (; --g >= 0;) A[g] = 0;
	}
	function Yi(A, g, I, t, i) {
		this.static_tree = A, this.extra_bits = g, this.extra_base = I, this.elems = t, this.max_length = i, this.has_stree = A && A.length;
	}
	function Ki(A, g) {
		this.dyn_tree = A, this.max_code = 0, this.stat_desc = g;
	}
	function bi(A, g, I, t, i) {
		this.good_length = A, this.max_lazy = g, this.nice_length = I, this.max_chain = t, this.func = i;
	}
	function _i() {
		this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = kI, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, this.window = null, this.window_size = 0, this.prev = null, this.head = null, this.ins_h = 0, this.legacy_hash = 0, this.hash_size = 0, this.hash_bits = 0, this.hash_mask = 0, this.hash_shift = 0, this.block_start = 0, this.match_length = 0, this.prev_match = 0, this.match_available = 0, this.strstart = 0, this.match_start = 0, this.lookahead = 0, this.prev_length = 0, this.max_chain_length = 0, this.max_lazy_match = 0, this.level = 0, this.strategy = 0, this.good_match = 0, this.nice_match = 0, this.dyn_ltree = new Uint16Array(2 * FI), this.dyn_dtree = /* @__PURE__ */ new Uint16Array(122), this.bl_tree = /* @__PURE__ */ new Uint16Array(78), KI(this.dyn_ltree), KI(this.dyn_dtree), KI(this.bl_tree), this.l_desc = null, this.d_desc = null, this.bl_desc = null, this.bl_count = /* @__PURE__ */ new Uint16Array(16), this.heap = /* @__PURE__ */ new Uint16Array(573), KI(this.heap), this.heap_len = 0, this.heap_max = 0, this.depth = /* @__PURE__ */ new Uint16Array(573), KI(this.depth), this.sym_buf = 0, this.lit_bufsize = 0, this.sym_next = 0, this.sym_end = 0, this.opt_len = 0, this.static_len = 0, this.matches = 0, this.insert = 0, this.bi_buf = 0, this.bi_valid = 0;
	}
	function Ji() {
		this.input = null, this.next_in = 0, this.avail_in = 0, this.total_in = 0, this.output = null, this.next_out = 0, this.avail_out = 0, this.total_out = 0, this.msg = "", this.state = null, this.data_type = 2, this.adler = 0;
	}
	function Hi(A) {
		this.options = et.assign({}, St, A || {});
		let g = this.options;
		g.raw && g.windowBits > 0 ? g.windowBits = -g.windowBits : g.gzip && g.windowBits > 0 && g.windowBits < 16 && (g.windowBits += 16), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new ot(), this.strm.avail_out = 0;
		let I = it.deflateInit2(this.strm, g.level, g.method, g.windowBits, g.memLevel, g.strategy, g.legacyHash);
		if (I !== wt) throw new Error(tI[I]);
		if (g.header && it.deflateSetHeader(this.strm, g.header), g.dictionary) {
			let A;
			if (A = "string" == typeof g.dictionary ? Et.string2buf(g.dictionary) : "[object ArrayBuffer]" === rt.call(g.dictionary) ? new Uint8Array(g.dictionary) : g.dictionary, I = it.deflateSetDictionary(this.strm, A), I !== wt) throw new Error(tI[I]);
			this._dict_set = !0;
		}
	}
	function xi(A, g) {
		const I = new Hi(g);
		if (I.push(A, !0), I.err) throw I.msg || tI[I.err];
		return I.result;
	}
	function qi(A, g) {
		return (g = g || {}).raw = !0, xi(A, g);
	}
	function vi(A, g) {
		return (g = g || {}).gzip = !0, xi(A, g);
	}
	function Oi() {
		this.strm = null, this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = 0, this.offset = 0, this.extra = 0, this.lencode = null, this.distcode = null, this.lenbits = 0, this.distbits = 0, this.ncode = 0, this.nlen = 0, this.ndist = 0, this.have = 0, this.next = null, this.lens = /* @__PURE__ */ new Uint16Array(320), this.work = /* @__PURE__ */ new Uint16Array(288), this.lendyn = null, this.distdyn = null, this.sane = 0, this.back = 0, this.was = 0;
	}
	function Ti() {
		this.text = 0, this.time = 0, this.xflags = 0, this.os = 0, this.extra = null, this.extra_len = 0, this.name = "", this.comment = "", this.hcrc = 0, this.done = !1;
	}
	function Pi(A) {
		this.options = et.assign({}, fi, A || {});
		const g = this.options;
		g.raw && g.windowBits >= 0 && g.windowBits < 16 && (g.windowBits = -g.windowBits, 0 === g.windowBits && (g.windowBits = -15)), !(g.windowBits >= 0 && g.windowBits < 16) || A && A.windowBits || (g.windowBits += 32), g.windowBits > 15 && g.windowBits < 48 && (15 & g.windowBits || (g.windowBits |= 15)), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new ot(), this.strm.avail_out = 0;
		let I = si.inflateInit2(this.strm, g.windowBits);
		if (I !== hi) throw new Error(tI[I]);
		if (this.header = new Ei(), si.inflateGetHeader(this.strm, this.header), g.dictionary && ("string" == typeof g.dictionary ? g.dictionary = Et.string2buf(g.dictionary) : "[object ArrayBuffer]" === oi.call(g.dictionary) && (g.dictionary = new Uint8Array(g.dictionary)), g.raw && (I = si.inflateSetDictionary(this.strm, g.dictionary), I !== hi))) throw new Error(tI[I]);
	}
	function ji(A, g) {
		const I = new Pi(g);
		if (I.push(A, !0), I.err) throw I.msg || tI[I.err];
		return I.result;
	}
	function Zi(A, g) {
		return (g = g || {}).raw = !0, ji(A, g);
	}
	var zi, Vi, Wi, Xi, $i, AB, gB, IB, tB, iB, BB, CB, eB, QB, aB, sB, EB, oB, rB, nB, hB, lB = C(() => {
		cg = new Uint8Array([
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
		]), wg = new Uint8Array([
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
		]), Dg = new Uint8Array([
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
		]), dg = new Uint8Array([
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
		]), mi(yg = new Array(576)), mi(fg = new Array(60)), mi(Sg = new Array(512)), mi(ug = new Array(256)), mi(Gg = new Array(29)), mi(Ng = new Array(30)), Rg = (A) => A < 256 ? Sg[A] : Sg[256 + (A >>> 7)], Ug = (A, g) => {
			A.pending_buf[A.pending++] = 255 & g, A.pending_buf[A.pending++] = g >>> 8 & 255;
		}, Lg = (A, g, I) => {
			A.bi_valid > 16 - I ? (A.bi_buf |= g << A.bi_valid & 65535, Ug(A, A.bi_buf), A.bi_buf = g >> 16 - A.bi_valid, A.bi_valid += I - 16) : (A.bi_buf |= g << A.bi_valid & 65535, A.bi_valid += I);
		}, pg = (A, g, I) => {
			Lg(A, I[2 * g], I[2 * g + 1]);
		}, mg = (A, g) => {
			let I = 0;
			do
				I |= 1 & A, A >>>= 1, I <<= 1;
			while (--g > 0);
			return I >>> 1;
		}, Yg = (A) => {
			16 === A.bi_valid ? (Ug(A, A.bi_buf), A.bi_buf = 0, A.bi_valid = 0) : A.bi_valid >= 8 && (A.pending_buf[A.pending++] = 255 & A.bi_buf, A.bi_buf >>= 8, A.bi_valid -= 8);
		}, Kg = (A, g) => {
			const I = g.dyn_tree, t = g.max_code, i = g.stat_desc.static_tree, B = g.stat_desc.has_stree, C = g.stat_desc.extra_bits, e = g.stat_desc.extra_base, Q = g.stat_desc.max_length;
			let a, s, E, o, r, n, h = 0;
			for (o = 0; o <= 15; o++) A.bl_count[o] = 0;
			for (I[2 * A.heap[A.heap_max] + 1] = 0, a = A.heap_max + 1; a < 573; a++) s = A.heap[a], o = I[2 * I[2 * s + 1] + 1] + 1, o > Q && (o = Q, h++), I[2 * s + 1] = o, s > t || (A.bl_count[o]++, r = 0, s >= e && (r = C[s - e]), n = I[2 * s], A.opt_len += n * (o + r), B && (A.static_len += n * (i[2 * s + 1] + r)));
			if (0 !== h) {
				do {
					for (o = Q - 1; 0 === A.bl_count[o];) o--;
					A.bl_count[o]--, A.bl_count[o + 1] += 2, A.bl_count[Q]--, h -= 2;
				} while (h > 0);
				for (o = Q; 0 !== o; o--) for (s = A.bl_count[o]; 0 !== s;) E = A.heap[--a], E > t || (I[2 * E + 1] !== o && (A.opt_len += (o - I[2 * E + 1]) * I[2 * E], I[2 * E + 1] = o), s--);
			}
		}, bg = (A, g, I) => {
			const t = new Array(16);
			let i, B, C = 0;
			for (i = 1; i <= 15; i++) C = C + I[i - 1] << 1, t[i] = C;
			for (B = 0; B <= g; B++) {
				let g = A[2 * B + 1];
				0 !== g && (A[2 * B] = mg(t[g]++, g));
			}
		}, _g = () => {
			let A, g, I, t, i;
			const B = new Array(16);
			for (I = 0, t = 0; t < 28; t++) for (Gg[t] = I, A = 0; A < 1 << cg[t]; A++) ug[I++] = t;
			for (ug[I - 1] = t, i = 0, t = 0; t < 16; t++) for (Ng[t] = i, A = 0; A < 1 << wg[t]; A++) Sg[i++] = t;
			for (i >>= 7; t < 30; t++) for (Ng[t] = i << 7, A = 0; A < 1 << wg[t] - 7; A++) Sg[256 + i++] = t;
			for (g = 0; g <= 15; g++) B[g] = 0;
			for (A = 0; A <= 143;) yg[2 * A + 1] = 8, A++, B[8]++;
			for (; A <= 255;) yg[2 * A + 1] = 9, A++, B[9]++;
			for (; A <= 279;) yg[2 * A + 1] = 7, A++, B[7]++;
			for (; A <= 287;) yg[2 * A + 1] = 8, A++, B[8]++;
			for (bg(yg, 287, B), A = 0; A < 30; A++) fg[2 * A + 1] = 5, fg[2 * A] = mg(A, 5);
			kg = new Yi(yg, cg, 257, 286, 15), Fg = new Yi(fg, wg, 0, 30, 15), Mg = new Yi(new Array(0), Dg, 0, 19, 7);
		}, Jg = (A) => {
			let g = 0;
			for (; g < 286; g++) A.dyn_ltree[2 * g] = 0;
			for (g = 0; g < 30; g++) A.dyn_dtree[2 * g] = 0;
			for (g = 0; g < 19; g++) A.bl_tree[2 * g] = 0;
			A.dyn_ltree[512] = 1, A.opt_len = A.static_len = 0, A.sym_next = A.matches = 0;
		}, Hg = (A) => {
			A.bi_valid > 8 ? Ug(A, A.bi_buf) : A.bi_valid > 0 && (A.pending_buf[A.pending++] = A.bi_buf), A.bi_buf = 0, A.bi_valid = 0;
		}, xg = (A, g, I, t) => {
			const i = 2 * g, B = 2 * I;
			return A[i] < A[B] || A[i] === A[B] && t[g] <= t[I];
		}, qg = (A, g, I) => {
			const t = A.heap[I];
			let i = I << 1;
			for (; i <= A.heap_len && (i < A.heap_len && xg(g, A.heap[i + 1], A.heap[i], A.depth) && i++, !xg(g, t, A.heap[i], A.depth));) A.heap[I] = A.heap[i], I = i, i <<= 1;
			A.heap[I] = t;
		}, vg = (A, g, I) => {
			let t, i, B, C, e = 0;
			if (0 !== A.sym_next) do
				t = 255 & A.pending_buf[A.sym_buf + e++], t += (255 & A.pending_buf[A.sym_buf + e++]) << 8, i = A.pending_buf[A.sym_buf + e++], 0 === t ? pg(A, i, g) : (B = ug[i], pg(A, B + 256 + 1, g), C = cg[B], 0 !== C && (i -= Gg[B], Lg(A, i, C)), t--, B = Rg(t), pg(A, B, I), C = wg[B], 0 !== C && (t -= Ng[B], Lg(A, t, C)));
			while (e < A.sym_next);
			pg(A, 256, g);
		}, Og = (A, g) => {
			const I = g.dyn_tree, t = g.stat_desc.static_tree, i = g.stat_desc.has_stree, B = g.stat_desc.elems;
			let C, e, Q, a = -1;
			for (A.heap_len = 0, A.heap_max = 573, C = 0; C < B; C++) 0 !== I[2 * C] ? (A.heap[++A.heap_len] = a = C, A.depth[C] = 0) : I[2 * C + 1] = 0;
			for (; A.heap_len < 2;) Q = A.heap[++A.heap_len] = a < 2 ? ++a : 0, I[2 * Q] = 1, A.depth[Q] = 0, A.opt_len--, i && (A.static_len -= t[2 * Q + 1]);
			for (g.max_code = a, C = A.heap_len >> 1; C >= 1; C--) qg(A, I, C);
			Q = B;
			do
				C = A.heap[1], A.heap[1] = A.heap[A.heap_len--], qg(A, I, 1), e = A.heap[1], A.heap[--A.heap_max] = C, A.heap[--A.heap_max] = e, I[2 * Q] = I[2 * C] + I[2 * e], A.depth[Q] = (A.depth[C] >= A.depth[e] ? A.depth[C] : A.depth[e]) + 1, I[2 * C + 1] = I[2 * e + 1] = Q, A.heap[1] = Q++, qg(A, I, 1);
			while (A.heap_len >= 2);
			A.heap[--A.heap_max] = A.heap[1], Kg(A, g), bg(I, a, A.bl_count);
		}, Tg = (A, g, I) => {
			let t, i, B = -1, C = g[1], e = 0, Q = 7, a = 4;
			for (0 === C && (Q = 138, a = 3), g[2 * (I + 1) + 1] = 65535, t = 0; t <= I; t++) i = C, C = g[2 * (t + 1) + 1], ++e < Q && i === C || (e < a ? A.bl_tree[2 * i] += e : 0 !== i ? (i !== B && A.bl_tree[2 * i]++, A.bl_tree[32]++) : e <= 10 ? A.bl_tree[34]++ : A.bl_tree[36]++, e = 0, B = i, 0 === C ? (Q = 138, a = 3) : i === C ? (Q = 6, a = 3) : (Q = 7, a = 4));
		}, Pg = (A, g, I) => {
			let t, i, B = -1, C = g[1], e = 0, Q = 7, a = 4;
			for (0 === C && (Q = 138, a = 3), t = 0; t <= I; t++) if (i = C, C = g[2 * (t + 1) + 1], !(++e < Q && i === C)) {
				if (e < a) do
					pg(A, i, A.bl_tree);
				while (0 !== --e);
				else 0 !== i ? (i !== B && (pg(A, i, A.bl_tree), e--), pg(A, 16, A.bl_tree), Lg(A, e - 3, 2)) : e <= 10 ? (pg(A, 17, A.bl_tree), Lg(A, e - 3, 3)) : (pg(A, 18, A.bl_tree), Lg(A, e - 11, 7));
				e = 0, B = i, 0 === C ? (Q = 138, a = 3) : i === C ? (Q = 6, a = 3) : (Q = 7, a = 4);
			}
		}, jg = (A) => {
			let g;
			for (Tg(A, A.dyn_ltree, A.l_desc.max_code), Tg(A, A.dyn_dtree, A.d_desc.max_code), Og(A, A.bl_desc), g = 18; g >= 3 && 0 === A.bl_tree[2 * dg[g] + 1]; g--);
			return A.opt_len += 3 * (g + 1) + 5 + 5 + 4, g;
		}, Zg = (A, g, I, t) => {
			let i;
			for (Lg(A, g - 257, 5), Lg(A, I - 1, 5), Lg(A, t - 4, 4), i = 0; i < t; i++) Lg(A, A.bl_tree[2 * dg[i] + 1], 3);
			Pg(A, A.dyn_ltree, g - 1), Pg(A, A.dyn_dtree, I - 1);
		}, zg = (A) => {
			let g = 4093624447, I = 0;
			for (; I <= 31; I++, g >>>= 1) if (1 & g && 0 !== A.dyn_ltree[2 * I]) return 0;
			if (0 !== A.dyn_ltree[18] || 0 !== A.dyn_ltree[20] || 0 !== A.dyn_ltree[26]) return 1;
			for (I = 32; I < 256; I++) if (0 !== A.dyn_ltree[2 * I]) return 1;
			return 0;
		}, Vg = !1, Xg = (A, g, I, t) => {
			let i, B, C = 0;
			A.level > 0 ? (2 === A.strm.data_type && (A.strm.data_type = zg(A)), Og(A, A.l_desc), Og(A, A.d_desc), C = jg(A), i = A.opt_len + 3 + 7 >>> 3, B = A.static_len + 3 + 7 >>> 3, B <= i && (i = B)) : i = B = I + 5, I + 4 <= i && -1 !== g ? Wg(A, g, I, t) : 4 === A.strategy || B === i ? (Lg(A, 2 + (t ? 1 : 0), 3), vg(A, yg, fg)) : (Lg(A, 4 + (t ? 1 : 0), 3), Zg(A, A.l_desc.max_code + 1, A.d_desc.max_code + 1, C + 1), vg(A, A.dyn_ltree, A.dyn_dtree)), Jg(A), t && Hg(A);
		}, $g = {
			_tr_init: (A) => {
				Vg || (_g(), Vg = !0), A.l_desc = new Ki(A.dyn_ltree, kg), A.d_desc = new Ki(A.dyn_dtree, Fg), A.bl_desc = new Ki(A.bl_tree, Mg), A.bi_buf = 0, A.bi_valid = 0, Jg(A);
			},
			_tr_stored_block: Wg = (A, g, I, t) => {
				Lg(A, 0 + (t ? 1 : 0), 3), Hg(A), Ug(A, I), Ug(A, ~I), I && A.pending_buf.set(A.window.subarray(g, g + I), A.pending), A.pending += I;
			},
			_tr_flush_block: Xg,
			_tr_tally: (A, g, I) => (A.pending_buf[A.sym_buf + A.sym_next++] = g, A.pending_buf[A.sym_buf + A.sym_next++] = g >> 8, A.pending_buf[A.sym_buf + A.sym_next++] = I, 0 === g ? A.dyn_ltree[2 * I]++ : (A.matches++, g--, A.dyn_ltree[2 * (ug[I] + 256 + 1)]++, A.dyn_dtree[2 * Rg(g)]++), A.sym_next === A.sym_end),
			_tr_align: (A) => {
				Lg(A, 2, 3), pg(A, 256, yg), Yg(A);
			}
		}, AI = (A, g, I, t) => {
			let i = 65535 & A, B = A >>> 16 & 65535, C = 0;
			for (; 0 !== I;) {
				C = I > 2e3 ? 2e3 : I, I -= C;
				do
					i = i + g[t++] | 0, B = B + i | 0;
				while (--C);
				i %= 65521, B %= 65521;
			}
			return i | B << 16;
		}, gI = new Uint32Array((() => {
			let A, g = [];
			for (var I = 0; I < 256; I++) {
				A = I;
				for (var t = 0; t < 8; t++) A = 1 & A ? 3988292384 ^ A >>> 1 : A >>> 1;
				g[I] = A;
			}
			return g;
		})()), II = (A, g, I, t) => {
			const i = gI, B = t + I;
			A ^= -1;
			for (let C = t; C < B; C++) A = A >>> 8 ^ i[255 & (A ^ g[C])];
			return -1 ^ A;
		}, tI = {
			2: "need dictionary",
			1: "stream end",
			0: "",
			"-1": "file error",
			"-2": "stream error",
			"-3": "data error",
			"-4": "insufficient memory",
			"-5": "buffer error",
			"-6": "incompatible version"
		}, iI = {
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
		}, {_tr_init: BI, _tr_stored_block: CI, _tr_flush_block: eI, _tr_tally: QI, _tr_align: aI} = $g, {Z_NO_FLUSH: sI, Z_PARTIAL_FLUSH: EI, Z_FULL_FLUSH: oI, Z_FINISH: rI, Z_BLOCK: nI, Z_OK: hI, Z_STREAM_END: lI, Z_STREAM_ERROR: cI, Z_DATA_ERROR: wI, Z_BUF_ERROR: DI, Z_DEFAULT_COMPRESSION: dI, Z_FILTERED: yI, Z_HUFFMAN_ONLY: fI, Z_RLE: SI, Z_FIXED: uI, Z_DEFAULT_STRATEGY: GI, Z_UNKNOWN: NI, Z_DEFLATED: kI} = iI, FI = 573, MI = 258, RI = 262, UI = 42, LI = 113, pI = 666, mI = (A, g) => (A.msg = tI[g], g), YI = (A) => 2 * A - (A > 4 ? 9 : 0), KI = (A) => {
			let g = A.length;
			for (; --g >= 0;) A[g] = 0;
		}, bI = (A) => {
			let g, I, t, i = A.w_size;
			g = A.hash_size, t = g;
			do
				I = A.head[--t], A.head[t] = I >= i ? I - i : 0;
			while (--g);
			g = i, t = g;
			do
				I = A.prev[--t], A.prev[t] = I >= i ? I - i : 0;
			while (--g);
		}, _I = (A, g, I) => (g << A.hash_shift ^ I) & A.hash_mask, JI = (A, g) => {
			let I;
			if (A.legacy_hash) I = A.ins_h = _I(A, A.ins_h, A.window[g + 3 - 1]);
			else {
				const t = A.window, i = t[g] | t[g + 1] << 8 | t[g + 2] << 16 | t[g + 3] << 24;
				I = A.ins_h = Math.imul(i, 66521) + 66521 >>> 16 & A.hash_mask;
			}
			const t = A.prev[g & A.w_mask] = A.head[I];
			return A.head[I] = g, t;
		}, HI = (A) => {
			const g = A.state;
			let I = g.pending;
			I > A.avail_out && (I = A.avail_out), 0 !== I && (A.output.set(g.pending_buf.subarray(g.pending_out, g.pending_out + I), A.next_out), A.next_out += I, g.pending_out += I, A.total_out += I, A.avail_out -= I, g.pending -= I, 0 === g.pending && (g.pending_out = 0));
		}, xI = (A, g) => {
			eI(A, A.block_start >= 0 ? A.block_start : -1, A.strstart - A.block_start, g), A.block_start = A.strstart, HI(A.strm);
		}, qI = (A, g) => {
			A.pending_buf[A.pending++] = g;
		}, vI = (A, g) => {
			A.pending_buf[A.pending++] = g >>> 8 & 255, A.pending_buf[A.pending++] = 255 & g;
		}, OI = (A, g, I, t) => {
			let i = A.avail_in;
			return i > t && (i = t), 0 === i ? 0 : (A.avail_in -= i, g.set(A.input.subarray(A.next_in, A.next_in + i), I), 1 === A.state.wrap ? A.adler = AI(A.adler, g, i, I) : 2 === A.state.wrap && (A.adler = II(A.adler, g, i, I)), A.next_in += i, A.total_in += i, i);
		}, TI = (A, g) => {
			let I, t, i = A.max_chain_length, B = A.strstart, C = A.prev_length, e = A.nice_match;
			const Q = A.strstart > A.w_size - RI ? A.strstart - (A.w_size - RI) : 0, a = A.window, s = A.w_mask, E = A.prev, o = A.strstart + MI;
			let r = a[B + C - 1], n = a[B + C];
			A.prev_length >= A.good_match && (i >>= 2), e > A.lookahead && (e = A.lookahead);
			do
				if (I = g, a[I + C] === n && a[I + C - 1] === r && a[I] === a[B] && a[++I] === a[B + 1]) {
					B += 2, I++;
					do;
					while (a[++B] === a[++I] && a[++B] === a[++I] && a[++B] === a[++I] && a[++B] === a[++I] && a[++B] === a[++I] && a[++B] === a[++I] && a[++B] === a[++I] && a[++B] === a[++I] && B < o);
					if (t = MI - (o - B), B = o - MI, t > C) {
						if (A.match_start = g, C = t, t >= e) break;
						r = a[B + C - 1], n = a[B + C];
					}
				}
			while ((g = E[g & s]) > Q && 0 !== --i);
			return C <= A.lookahead ? C : A.lookahead;
		}, PI = (A) => {
			const g = A.w_size;
			let I, t, i;
			do {
				if (t = A.window_size - A.lookahead - A.strstart, A.strstart >= g + (g - RI) && (A.window.set(A.window.subarray(g, g + g - t), 0), A.match_start -= g, A.strstart -= g, A.block_start -= g, A.insert > A.strstart && (A.insert = A.strstart), bI(A), t += g), 0 === A.strm.avail_in) break;
				if (I = OI(A.strm, A.window, A.strstart + A.lookahead, t), A.lookahead += I, A.legacy_hash) {
					if (A.lookahead + A.insert >= 3) for (i = A.strstart - A.insert, A.ins_h = A.window[i], A.ins_h = _I(A, A.ins_h, A.window[i + 1]); A.insert && (JI(A, i), i++, A.insert--, !(A.lookahead + A.insert < 3)););
				} else if (A.lookahead + A.insert > 3) for (i = A.strstart - A.insert; A.insert && (JI(A, i), i++, A.insert--, !(A.lookahead + A.insert <= 3)););
			} while (A.lookahead < RI && 0 !== A.strm.avail_in);
		}, ZI = (A, g) => {
			let I, t;
			for (;;) {
				if (A.lookahead < RI) {
					if (PI(A), A.lookahead < RI && g === sI) return 1;
					if (0 === A.lookahead) break;
				}
				if (I = 0, A.lookahead >= 3 && (I = JI(A, A.strstart)), 0 !== I && A.strstart - I <= A.w_size - RI && (A.match_length = TI(A, I)), A.match_length >= 3) if (t = QI(A, A.strstart - A.match_start, A.match_length - 3), A.lookahead -= A.match_length, A.match_length <= A.max_lazy_match && A.lookahead >= 3) {
					A.match_length--;
					do
						A.strstart++, I = JI(A, A.strstart);
					while (0 !== --A.match_length);
					A.strstart++;
				} else A.strstart += A.match_length, A.match_length = 0, A.legacy_hash && (A.ins_h = A.window[A.strstart], A.ins_h = _I(A, A.ins_h, A.window[A.strstart + 1]));
				else t = QI(A, 0, A.window[A.strstart]), A.lookahead--, A.strstart++;
				if (t && (xI(A, !1), 0 === A.strm.avail_out)) return 1;
			}
			return A.insert = A.strstart < 2 ? A.strstart : 2, g === rI ? (xI(A, !0), 0 === A.strm.avail_out ? 3 : 4) : A.sym_next && (xI(A, !1), 0 === A.strm.avail_out) ? 1 : 2;
		}, zI = (A, g) => {
			let I, t, i;
			for (;;) {
				if (A.lookahead < RI) {
					if (PI(A), A.lookahead < RI && g === sI) return 1;
					if (0 === A.lookahead) break;
				}
				if (I = 0, A.lookahead >= 3 && (I = JI(A, A.strstart)), A.prev_length = A.match_length, A.prev_match = A.match_start, A.match_length = 2, 0 !== I && A.prev_length < A.max_lazy_match && A.strstart - I <= A.w_size - RI && (A.match_length = TI(A, I), A.match_length <= 5 && (A.strategy === yI || 3 === A.match_length && A.strstart - A.match_start > 4096) && (A.match_length = 2)), A.prev_length >= 3 && A.match_length <= A.prev_length) {
					i = A.strstart + A.lookahead - 3, t = QI(A, A.strstart - 1 - A.prev_match, A.prev_length - 3), A.lookahead -= A.prev_length - 1, A.prev_length -= 2;
					do
						++A.strstart <= i && (I = JI(A, A.strstart));
					while (0 !== --A.prev_length);
					if (A.match_available = 0, A.match_length = 2, A.strstart++, t && (xI(A, !1), 0 === A.strm.avail_out)) return 1;
				} else if (A.match_available) {
					if (t = QI(A, 0, A.window[A.strstart - 1]), t && xI(A, !1), A.strstart++, A.lookahead--, 0 === A.strm.avail_out) return 1;
				} else A.match_available = 1, A.strstart++, A.lookahead--;
			}
			return A.match_available && (t = QI(A, 0, A.window[A.strstart - 1]), A.match_available = 0), A.insert = A.strstart < 2 ? A.strstart : 2, g === rI ? (xI(A, !0), 0 === A.strm.avail_out ? 3 : 4) : A.sym_next && (xI(A, !1), 0 === A.strm.avail_out) ? 1 : 2;
		}, VI = (A, g) => {
			let I, t, i, B;
			const C = A.window;
			for (;;) {
				if (A.lookahead <= MI) {
					if (PI(A), A.lookahead <= MI && g === sI) return 1;
					if (0 === A.lookahead) break;
				}
				if (A.match_length = 0, A.lookahead >= 3 && A.strstart > 0 && (i = A.strstart - 1, t = C[i], t === C[++i] && t === C[++i] && t === C[++i])) {
					B = A.strstart + MI;
					do;
					while (t === C[++i] && t === C[++i] && t === C[++i] && t === C[++i] && t === C[++i] && t === C[++i] && t === C[++i] && t === C[++i] && i < B);
					A.match_length = MI - (B - i), A.match_length > A.lookahead && (A.match_length = A.lookahead);
				}
				if (A.match_length >= 3 ? (I = QI(A, 1, A.match_length - 3), A.lookahead -= A.match_length, A.strstart += A.match_length, A.match_length = 0) : (I = QI(A, 0, A.window[A.strstart]), A.lookahead--, A.strstart++), I && (xI(A, !1), 0 === A.strm.avail_out)) return 1;
			}
			return A.insert = 0, g === rI ? (xI(A, !0), 0 === A.strm.avail_out ? 3 : 4) : A.sym_next && (xI(A, !1), 0 === A.strm.avail_out) ? 1 : 2;
		}, WI = (A, g) => {
			let I;
			for (;;) {
				if (0 === A.lookahead && (PI(A), 0 === A.lookahead)) {
					if (g === sI) return 1;
					break;
				}
				if (A.match_length = 0, I = QI(A, 0, A.window[A.strstart]), A.lookahead--, A.strstart++, I && (xI(A, !1), 0 === A.strm.avail_out)) return 1;
			}
			return A.insert = 0, g === rI ? (xI(A, !0), 0 === A.strm.avail_out ? 3 : 4) : A.sym_next && (xI(A, !1), 0 === A.strm.avail_out) ? 1 : 2;
		}, XI = [
			new bi(0, 0, 0, 0, jI = (A, g) => {
				let I, t, i, B = A.pending_buf_size - 5 > A.w_size ? A.w_size : A.pending_buf_size - 5, C = 0, e = A.strm.avail_in;
				do {
					if (I = 65535, i = A.bi_valid + 42 >> 3, A.strm.avail_out < i) break;
					if (i = A.strm.avail_out - i, t = A.strstart - A.block_start, I > t + A.strm.avail_in && (I = t + A.strm.avail_in), I > i && (I = i), I < B && (0 === I && g !== rI || g === sI || I !== t + A.strm.avail_in)) break;
					C = g === rI && I === t + A.strm.avail_in ? 1 : 0, CI(A, 0, 0, C), A.pending_buf[A.pending - 4] = I, A.pending_buf[A.pending - 3] = I >> 8, A.pending_buf[A.pending - 2] = ~I, A.pending_buf[A.pending - 1] = ~I >> 8, HI(A.strm), t && (t > I && (t = I), A.strm.output.set(A.window.subarray(A.block_start, A.block_start + t), A.strm.next_out), A.strm.next_out += t, A.strm.avail_out -= t, A.strm.total_out += t, A.block_start += t, I -= t), I && (OI(A.strm, A.strm.output, A.strm.next_out, I), A.strm.next_out += I, A.strm.avail_out -= I, A.strm.total_out += I);
				} while (0 === C);
				return e -= A.strm.avail_in, e && (e >= A.w_size ? (A.matches = 2, A.window.set(A.strm.input.subarray(A.strm.next_in - A.w_size, A.strm.next_in), 0), A.strstart = A.w_size, A.insert = A.strstart) : (A.window_size - A.strstart <= e && (A.strstart -= A.w_size, A.window.set(A.window.subarray(A.w_size, A.w_size + A.strstart), 0), A.matches < 2 && A.matches++, A.insert > A.strstart && (A.insert = A.strstart)), A.window.set(A.strm.input.subarray(A.strm.next_in - e, A.strm.next_in), A.strstart), A.strstart += e, A.insert += e > A.w_size - A.insert ? A.w_size - A.insert : e), A.block_start = A.strstart), A.high_water < A.strstart && (A.high_water = A.strstart), C ? 4 : g !== sI && g !== rI && 0 === A.strm.avail_in && A.strstart === A.block_start ? 2 : (i = A.window_size - A.strstart, A.strm.avail_in > i && A.block_start >= A.w_size && (A.block_start -= A.w_size, A.strstart -= A.w_size, A.window.set(A.window.subarray(A.w_size, A.w_size + A.strstart), 0), A.matches < 2 && A.matches++, i += A.w_size, A.insert > A.strstart && (A.insert = A.strstart)), i > A.strm.avail_in && (i = A.strm.avail_in), i && (OI(A.strm, A.window, A.strstart, i), A.strstart += i, A.insert += i > A.w_size - A.insert ? A.w_size - A.insert : i), A.high_water < A.strstart && (A.high_water = A.strstart), i = A.bi_valid + 42 >> 3, i = A.pending_buf_size - i > 65535 ? 65535 : A.pending_buf_size - i, B = i > A.w_size ? A.w_size : i, t = A.strstart - A.block_start, (t >= B || (t || g === rI) && g !== sI && 0 === A.strm.avail_in && t <= i) && (I = t > i ? i : t, C = g === rI && 0 === A.strm.avail_in && I === t ? 1 : 0, CI(A, A.block_start, I, C), A.block_start += I, HI(A.strm)), C ? 3 : 1);
			}),
			new bi(4, 4, 8, 4, ZI),
			new bi(4, 5, 16, 8, ZI),
			new bi(4, 6, 32, 32, ZI),
			new bi(4, 4, 16, 16, zI),
			new bi(8, 16, 32, 32, zI),
			new bi(8, 16, 128, 128, zI),
			new bi(8, 32, 128, 256, zI),
			new bi(32, 128, 258, 1024, zI),
			new bi(32, 258, 258, 4096, zI)
		], $I = (A) => {
			A.window_size = 2 * A.w_size, KI(A.head), A.max_lazy_match = XI[A.level].max_lazy, A.good_match = XI[A.level].good_length, A.nice_match = XI[A.level].nice_length, A.max_chain_length = XI[A.level].max_chain, A.strstart = 0, A.block_start = 0, A.lookahead = 0, A.insert = 0, A.match_length = A.prev_length = 2, A.match_available = 0, A.ins_h = 0;
		}, At = (A) => {
			if (!A) return 1;
			const g = A.state;
			return !g || g.strm !== A || g.status !== UI && 57 !== g.status && 69 !== g.status && 73 !== g.status && 91 !== g.status && 103 !== g.status && g.status !== LI && g.status !== pI ? 1 : 0;
		}, it = {
			deflateInit: (A, g) => tt(A, g, kI, 15, 8, GI),
			deflateInit2: tt = (A, g, I, t, i, B, C) => {
				if (!A) return cI;
				let e = 1;
				if (g === dI && (g = 6), t < 0 ? (e = 0, t = -t) : t > 15 && (e = 2, t -= 16), i < 1 || i > 9 || I !== kI || t < 8 || t > 15 || g < 0 || g > 9 || B < 0 || B > uI || 8 === t && 1 !== e) return mI(A, cI);
				8 === t && (t = 9);
				const Q = new _i();
				return A.state = Q, Q.strm = A, Q.status = UI, Q.wrap = e, Q.gzhead = null, Q.w_bits = t, Q.w_size = 1 << Q.w_bits, Q.w_mask = Q.w_size - 1, Q.legacy_hash = C ? 1 : 0, Q.hash_bits = i + 7, !Q.legacy_hash && Q.hash_bits < 15 && (Q.hash_bits = 15), Q.hash_size = 1 << Q.hash_bits, Q.hash_mask = Q.hash_size - 1, Q.hash_shift = ~~((Q.hash_bits + 3 - 1) / 3), Q.window = new Uint8Array(2 * Q.w_size), Q.head = new Uint16Array(Q.hash_size), Q.prev = new Uint16Array(Q.w_size), Q.lit_bufsize = 1 << i + 6, Q.pending_buf_size = 4 * Q.lit_bufsize, Q.pending_buf = new Uint8Array(Q.pending_buf_size), Q.sym_buf = Q.lit_bufsize, Q.sym_end = 3 * (Q.lit_bufsize - 1), Q.level = g, Q.strategy = B, Q.method = I, It(A);
			},
			deflateReset: It = (A) => {
				const g = gt(A);
				return g === hI && $I(A.state), g;
			},
			deflateResetKeep: gt = (A) => {
				if (At(A)) return mI(A, cI);
				A.total_in = A.total_out = 0, A.data_type = NI;
				const g = A.state;
				return g.pending = 0, g.pending_out = 0, g.wrap < 0 && (g.wrap = -g.wrap), g.status = 2 === g.wrap ? 57 : g.wrap ? UI : LI, A.adler = 2 === g.wrap ? 0 : 1, g.last_flush = -2, BI(g), hI;
			},
			deflateSetHeader: (A, g) => At(A) || 2 !== A.state.wrap ? cI : (A.state.gzhead = g, hI),
			deflate: (A, g) => {
				if (At(A) || g > nI || g < 0) return A ? mI(A, cI) : cI;
				const I = A.state;
				if (!A.output || 0 !== A.avail_in && !A.input || I.status === pI && g !== rI) return mI(A, 0 === A.avail_out ? DI : cI);
				const t = I.last_flush;
				if (I.last_flush = g, 0 !== I.pending) {
					if (HI(A), 0 === A.avail_out) return I.last_flush = -1, hI;
				} else if (0 === A.avail_in && YI(g) <= YI(t) && g !== rI) return mI(A, DI);
				if (I.status === pI && 0 !== A.avail_in) return mI(A, DI);
				if (I.status === UI && 0 === I.wrap && (I.status = LI), I.status === UI) {
					let g = kI + (I.w_bits - 8 << 4) << 8, t = -1;
					if (t = I.strategy >= fI || I.level < 2 ? 0 : I.level < 6 ? 1 : 6 === I.level ? 2 : 3, g |= t << 6, 0 !== I.strstart && (g |= 32), g += 31 - g % 31, vI(I, g), 0 !== I.strstart && (vI(I, A.adler >>> 16), vI(I, 65535 & A.adler)), A.adler = 1, I.status = LI, HI(A), 0 !== I.pending) return I.last_flush = -1, hI;
				}
				if (57 === I.status) {
					if (A.adler = 0, qI(I, 31), qI(I, 139), qI(I, 8), I.gzhead) qI(I, (I.gzhead.text ? 1 : 0) + (I.gzhead.hcrc ? 2 : 0) + (I.gzhead.extra ? 4 : 0) + (I.gzhead.name ? 8 : 0) + (I.gzhead.comment ? 16 : 0)), qI(I, 255 & I.gzhead.time), qI(I, I.gzhead.time >> 8 & 255), qI(I, I.gzhead.time >> 16 & 255), qI(I, I.gzhead.time >> 24 & 255), qI(I, 9 === I.level ? 2 : I.strategy >= fI || I.level < 2 ? 4 : 0), qI(I, 255 & I.gzhead.os), I.gzhead.extra && I.gzhead.extra.length && (qI(I, 255 & I.gzhead.extra.length), qI(I, I.gzhead.extra.length >> 8 & 255)), I.gzhead.hcrc && (A.adler = II(A.adler, I.pending_buf, I.pending, 0)), I.gzindex = 0, I.status = 69;
					else if (qI(I, 0), qI(I, 0), qI(I, 0), qI(I, 0), qI(I, 0), qI(I, 9 === I.level ? 2 : I.strategy >= fI || I.level < 2 ? 4 : 0), qI(I, 3), I.status = LI, HI(A), 0 !== I.pending) return I.last_flush = -1, hI;
				}
				if (69 === I.status) {
					if (I.gzhead.extra) {
						let g = I.pending, t = (65535 & I.gzhead.extra.length) - I.gzindex;
						for (; I.pending + t > I.pending_buf_size;) {
							let i = I.pending_buf_size - I.pending;
							if (I.pending_buf.set(I.gzhead.extra.subarray(I.gzindex, I.gzindex + i), I.pending), I.pending = I.pending_buf_size, I.gzhead.hcrc && I.pending > g && (A.adler = II(A.adler, I.pending_buf, I.pending - g, g)), I.gzindex += i, HI(A), 0 !== I.pending) return I.last_flush = -1, hI;
							g = 0, t -= i;
						}
						let i = new Uint8Array(I.gzhead.extra);
						I.pending_buf.set(i.subarray(I.gzindex, I.gzindex + t), I.pending), I.pending += t, I.gzhead.hcrc && I.pending > g && (A.adler = II(A.adler, I.pending_buf, I.pending - g, g)), I.gzindex = 0;
					}
					I.status = 73;
				}
				if (73 === I.status) {
					if (I.gzhead.name) {
						let g, t = I.pending;
						do {
							if (I.pending === I.pending_buf_size) {
								if (I.gzhead.hcrc && I.pending > t && (A.adler = II(A.adler, I.pending_buf, I.pending - t, t)), HI(A), 0 !== I.pending) return I.last_flush = -1, hI;
								t = 0;
							}
							g = I.gzindex < I.gzhead.name.length ? 255 & I.gzhead.name.charCodeAt(I.gzindex++) : 0, qI(I, g);
						} while (0 !== g);
						I.gzhead.hcrc && I.pending > t && (A.adler = II(A.adler, I.pending_buf, I.pending - t, t)), I.gzindex = 0;
					}
					I.status = 91;
				}
				if (91 === I.status) {
					if (I.gzhead.comment) {
						let g, t = I.pending;
						do {
							if (I.pending === I.pending_buf_size) {
								if (I.gzhead.hcrc && I.pending > t && (A.adler = II(A.adler, I.pending_buf, I.pending - t, t)), HI(A), 0 !== I.pending) return I.last_flush = -1, hI;
								t = 0;
							}
							g = I.gzindex < I.gzhead.comment.length ? 255 & I.gzhead.comment.charCodeAt(I.gzindex++) : 0, qI(I, g);
						} while (0 !== g);
						I.gzhead.hcrc && I.pending > t && (A.adler = II(A.adler, I.pending_buf, I.pending - t, t));
					}
					I.status = 103;
				}
				if (103 === I.status) {
					if (I.gzhead.hcrc) {
						if (I.pending + 2 > I.pending_buf_size && (HI(A), 0 !== I.pending)) return I.last_flush = -1, hI;
						qI(I, 255 & A.adler), qI(I, A.adler >> 8 & 255), A.adler = 0;
					}
					if (I.status = LI, HI(A), 0 !== I.pending) return I.last_flush = -1, hI;
				}
				if (0 !== A.avail_in || 0 !== I.lookahead || g !== sI && I.status !== pI) {
					let t = 0 === I.level ? jI(I, g) : I.strategy === fI ? WI(I, g) : I.strategy === SI ? VI(I, g) : XI[I.level].func(I, g);
					if (3 !== t && 4 !== t || (I.status = pI), 1 === t || 3 === t) return 0 === A.avail_out && (I.last_flush = -1), hI;
					if (2 === t && (g === EI ? aI(I) : g !== nI && (CI(I, 0, 0, !1), g === oI && (KI(I.head), 0 === I.lookahead && (I.strstart = 0, I.block_start = 0, I.insert = 0))), HI(A), 0 === A.avail_out)) return I.last_flush = -1, hI;
				}
				return g !== rI ? hI : I.wrap <= 0 ? lI : (2 === I.wrap ? (qI(I, 255 & A.adler), qI(I, A.adler >> 8 & 255), qI(I, A.adler >> 16 & 255), qI(I, A.adler >> 24 & 255), qI(I, 255 & A.total_in), qI(I, A.total_in >> 8 & 255), qI(I, A.total_in >> 16 & 255), qI(I, A.total_in >> 24 & 255)) : (vI(I, A.adler >>> 16), vI(I, 65535 & A.adler)), HI(A), I.wrap > 0 && (I.wrap = -I.wrap), 0 !== I.pending ? hI : lI);
			},
			deflateEnd: (A) => {
				if (At(A)) return cI;
				const g = A.state.status;
				return A.state = null, g === LI ? mI(A, wI) : hI;
			},
			deflateSetDictionary: (A, g) => {
				let I = g.length;
				if (At(A)) return cI;
				const t = A.state, i = t.wrap;
				if (2 === i || 1 === i && t.status !== UI || t.lookahead) return cI;
				if (1 === i && (A.adler = AI(A.adler, g, I, 0)), t.wrap = 0, I >= t.w_size) {
					0 === i && (KI(t.head), t.strstart = 0, t.block_start = 0, t.insert = 0);
					let A = new Uint8Array(t.w_size);
					A.set(g.subarray(I - t.w_size, I), 0), g = A, I = t.w_size;
				}
				const B = A.avail_in, C = A.next_in, e = A.input;
				for (A.avail_in = I, A.next_in = 0, A.input = g, PI(t); t.lookahead >= 3;) {
					let A = t.strstart, g = t.lookahead - 2;
					do
						JI(t, A), A++;
					while (--g);
					t.strstart = A, t.lookahead = 2, PI(t);
				}
				return t.strstart += t.lookahead, t.block_start = t.strstart, t.insert = t.lookahead, t.lookahead = 0, t.match_length = t.prev_length = 2, t.match_available = 0, A.next_in = C, A.input = e, A.avail_in = B, t.wrap = i, hI;
			},
			deflateInfo: "pako deflate (from Nodeca project)"
		}, Bt = (A, g) => Object.prototype.hasOwnProperty.call(A, g), Ct = function(A) {
			const g = Array.prototype.slice.call(arguments, 1);
			for (; g.length;) {
				const I = g.shift();
				if (I) {
					if ("object" != typeof I) throw new TypeError(I + "must be non-object");
					for (const g in I) Bt(I, g) && (A[g] = I[g]);
				}
			}
			return A;
		}, et = {
			assign: Ct,
			flattenChunks: (A) => {
				let g = 0;
				for (let t = 0, i = A.length; t < i; t++) g += A[t].length;
				const I = new Uint8Array(g);
				for (let t = 0, i = 0, B = A.length; t < B; t++) {
					let g = A[t];
					I.set(g, i), i += g.length;
				}
				return I;
			}
		}, Qt = !0;
		try {
			String.fromCharCode.apply(null, /* @__PURE__ */ new Uint8Array(1));
		} catch (A) {
			Qt = !1;
		}
		at = /* @__PURE__ */ new Uint8Array(256);
		for (let g = 0; g < 256; g++) at[g] = g >= 252 ? 6 : g >= 248 ? 5 : g >= 240 ? 4 : g >= 224 ? 3 : g >= 192 ? 2 : 1;
		at[254] = at[255] = 1, st = (A, g) => {
			if (g < 65534 && A.subarray && Qt) return String.fromCharCode.apply(null, A.length === g ? A : A.subarray(0, g));
			let I = "";
			for (let t = 0; t < g; t++) I += String.fromCharCode(A[t]);
			return I;
		}, Et = {
			string2buf: (A) => {
				if ("function" == typeof TextEncoder && TextEncoder.prototype.encode) return new TextEncoder().encode(A);
				let g, I, t, i, B, C = A.length, e = 0;
				for (i = 0; i < C; i++) I = A.charCodeAt(i), 55296 == (64512 & I) && i + 1 < C && (t = A.charCodeAt(i + 1), 56320 == (64512 & t) && (I = 65536 + (I - 55296 << 10) + (t - 56320), i++)), e += I < 128 ? 1 : I < 2048 ? 2 : I < 65536 ? 3 : 4;
				for (g = new Uint8Array(e), B = 0, i = 0; B < e; i++) I = A.charCodeAt(i), 55296 == (64512 & I) && i + 1 < C && (t = A.charCodeAt(i + 1), 56320 == (64512 & t) && (I = 65536 + (I - 55296 << 10) + (t - 56320), i++)), I < 128 ? g[B++] = I : I < 2048 ? (g[B++] = 192 | I >>> 6, g[B++] = 128 | 63 & I) : I < 65536 ? (g[B++] = 224 | I >>> 12, g[B++] = 128 | I >>> 6 & 63, g[B++] = 128 | 63 & I) : (g[B++] = 240 | I >>> 18, g[B++] = 128 | I >>> 12 & 63, g[B++] = 128 | I >>> 6 & 63, g[B++] = 128 | 63 & I);
				return g;
			},
			buf2string: (A, g) => {
				const I = g || A.length;
				if ("function" == typeof TextDecoder && TextDecoder.prototype.decode) return new TextDecoder().decode(A.subarray(0, g));
				let t, i;
				const B = new Array(2 * I);
				for (i = 0, t = 0; t < I;) {
					let g = A[t++];
					if (g < 128) {
						B[i++] = g;
						continue;
					}
					let C = at[g];
					if (C > 4) B[i++] = 65533, t += C - 1;
					else {
						for (g &= 2 === C ? 31 : 3 === C ? 15 : 7; C > 1 && t < I;) g = g << 6 | 63 & A[t++], C--;
						C > 1 ? B[i++] = 65533 : g < 65536 ? B[i++] = g : (g -= 65536, B[i++] = 55296 | g >> 10 & 1023, B[i++] = 56320 | 1023 & g);
					}
				}
				return st(B, i);
			},
			utf8border: (A, g) => {
				(g = g || A.length) > A.length && (g = A.length);
				let I = g - 1;
				for (; I >= 0 && 128 == (192 & A[I]);) I--;
				return I < 0 || 0 === I ? g : I + at[A[I]] > g ? I : g;
			}
		}, ot = Ji, rt = Object.prototype.toString, {Z_NO_FLUSH: nt, Z_SYNC_FLUSH: ht, Z_FULL_FLUSH: lt, Z_FINISH: ct, Z_OK: wt, Z_STREAM_END: Dt, Z_DEFAULT_COMPRESSION: dt, Z_DEFAULT_STRATEGY: yt, Z_DEFLATED: ft} = iI, St = {
			level: dt,
			method: ft,
			chunkSize: 16384,
			windowBits: 15,
			memLevel: 8,
			strategy: yt,
			legacyHash: !0
		}, Hi.prototype.push = function(A, g) {
			const I = this.strm, t = this.options.chunkSize;
			let i, B;
			if (this.ended) return !1;
			for (B = g === ~~g ? g : !0 === g ? ct : nt, "string" == typeof A ? I.input = Et.string2buf(A) : "[object ArrayBuffer]" === rt.call(A) ? I.input = new Uint8Array(A) : I.input = A, I.next_in = 0, I.avail_in = I.input.length;;) if (0 === I.avail_out && (I.output = new Uint8Array(t), I.next_out = 0, I.avail_out = t), (B === ht || B === lt) && I.avail_out <= 6) this.onData(I.output.subarray(0, I.next_out)), I.avail_out = 0;
			else {
				if (i = it.deflate(I, B), i === Dt) return I.next_out > 0 && this.onData(I.output.subarray(0, I.next_out)), i = it.deflateEnd(this.strm), this.onEnd(i), this.ended = !0, i === wt;
				if (0 !== I.avail_out) {
					if (B > 0 && I.next_out > 0) this.onData(I.output.subarray(0, I.next_out)), I.avail_out = 0;
					else if (0 === I.avail_in) break;
				} else this.onData(I.output);
			}
			return !0;
		}, Hi.prototype.onData = function(A) {
			this.chunks.push(A);
		}, Hi.prototype.onEnd = function(A) {
			A === wt && (this.result = et.flattenChunks(this.chunks)), this.chunks = [], this.err = A, this.msg = this.strm.msg;
		}, ut = {
			Deflate: Hi,
			deflate: xi,
			deflateRaw: qi,
			gzip: vi,
			constants: iI
		}, Gt = 16209, Nt = function(A, g) {
			let I, t, i, B, C, e, Q, a, s, E, o, r, n, h, l, c, w, D, d, y, f, S, u, G;
			const N = A.state;
			I = A.next_in, u = A.input, t = I + (A.avail_in - 5), i = A.next_out, G = A.output, B = i - (g - A.avail_out), C = i + (A.avail_out - 257), e = N.dmax, Q = N.wsize, a = N.whave, s = N.wnext, E = N.window, o = N.hold, r = N.bits, n = N.lencode, h = N.distcode, l = (1 << N.lenbits) - 1, c = (1 << N.distbits) - 1;
			A: do {
				r < 15 && (o += u[I++] << r, r += 8, o += u[I++] << r, r += 8), w = n[o & l];
				g: for (;;) {
					if (D = w >>> 24, o >>>= D, r -= D, D = w >>> 16 & 255, 0 === D) G[i++] = 65535 & w;
					else {
						if (!(16 & D)) {
							if (64 & D) {
								if (32 & D) {
									N.mode = 16191;
									break A;
								}
								A.msg = "invalid literal/length code", N.mode = Gt;
								break A;
							}
							w = n[(65535 & w) + (o & (1 << D) - 1)];
							continue g;
						}
						for (d = 65535 & w, D &= 15, D && (r < D && (o += u[I++] << r, r += 8), d += o & (1 << D) - 1, o >>>= D, r -= D), r < 15 && (o += u[I++] << r, r += 8, o += u[I++] << r, r += 8), w = h[o & c];;) {
							if (D = w >>> 24, o >>>= D, r -= D, D = w >>> 16 & 255, 16 & D) {
								if (y = 65535 & w, D &= 15, r < D && (o += u[I++] << r, r += 8, r < D && (o += u[I++] << r, r += 8)), y += o & (1 << D) - 1, y > e) {
									A.msg = "invalid distance too far back", N.mode = Gt;
									break A;
								}
								if (o >>>= D, r -= D, D = i - B, y > D) {
									if (D = y - D, D > a && N.sane) {
										A.msg = "invalid distance too far back", N.mode = Gt;
										break A;
									}
									if (f = 0, S = E, 0 === s) {
										if (f += Q - D, D < d) {
											d -= D;
											do
												G[i++] = E[f++];
											while (--D);
											f = i - y, S = G;
										}
									} else if (s < D) {
										if (f += Q + s - D, D -= s, D < d) {
											d -= D;
											do
												G[i++] = E[f++];
											while (--D);
											if (f = 0, s < d) {
												D = s, d -= D;
												do
													G[i++] = E[f++];
												while (--D);
												f = i - y, S = G;
											}
										}
									} else if (f += s - D, D < d) {
										d -= D;
										do
											G[i++] = E[f++];
										while (--D);
										f = i - y, S = G;
									}
									for (; d > 2;) G[i++] = S[f++], G[i++] = S[f++], G[i++] = S[f++], d -= 3;
									d && (G[i++] = S[f++], d > 1 && (G[i++] = S[f++]));
								} else {
									f = i - y;
									do
										G[i++] = G[f++], G[i++] = G[f++], G[i++] = G[f++], d -= 3;
									while (d > 2);
									d && (G[i++] = G[f++], d > 1 && (G[i++] = G[f++]));
								}
								break;
							}
							if (64 & D) {
								A.msg = "invalid distance code", N.mode = Gt;
								break A;
							}
							w = h[(65535 & w) + (o & (1 << D) - 1)];
						}
					}
					break;
				}
			} while (I < t && i < C);
			d = r >> 3, I -= d, r -= d << 3, o &= (1 << r) - 1, A.next_in = I, A.next_out = i, A.avail_in = I < t ? t - I + 5 : 5 - (I - t), A.avail_out = i < C ? C - i + 257 : 257 - (i - C), N.hold = o, N.bits = r;
		}, kt = new Uint16Array([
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
		]), Ft = new Uint8Array([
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
		]), Mt = new Uint16Array([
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
		]), Rt = new Uint8Array([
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
		]), Ut = (A, g, I, t, i, B, C, e) => {
			const Q = e.bits;
			let a, s, E, o, r, n, h = 0, l = 0, c = 0, w = 0, D = 0, d = 0, y = 0, f = 0, S = 0, u = 0, G = null;
			const N = /* @__PURE__ */ new Uint16Array(16), k = /* @__PURE__ */ new Uint16Array(16);
			let F, M, R, U = null;
			for (h = 0; h <= 15; h++) N[h] = 0;
			for (l = 0; l < t; l++) N[g[I + l]]++;
			for (D = Q, w = 15; w >= 1 && 0 === N[w]; w--);
			if (D > w && (D = w), 0 === w) return i[B++] = 20971520, i[B++] = 20971520, e.bits = 1, 0;
			for (c = 1; c < w && 0 === N[c]; c++);
			for (D < c && (D = c), f = 1, h = 1; h <= 15; h++) if (f <<= 1, f -= N[h], f < 0) return -1;
			if (f > 0 && (0 === A || 1 !== w)) return -1;
			for (k[1] = 0, h = 1; h < 15; h++) k[h + 1] = k[h] + N[h];
			for (l = 0; l < t; l++) 0 !== g[I + l] && (C[k[g[I + l]]++] = l);
			if (0 === A ? (G = U = C, n = 20) : 1 === A ? (G = kt, U = Ft, n = 257) : (G = Mt, U = Rt, n = 0), u = 0, l = 0, h = c, r = B, d = D, y = 0, E = -1, S = 1 << D, o = S - 1, 1 === A && S > 852 || 2 === A && S > 592) return 1;
			for (;;) {
				F = h - y, C[l] + 1 < n ? (M = 0, R = C[l]) : C[l] >= n ? (M = U[C[l] - n], R = G[C[l] - n]) : (M = 96, R = 0), a = 1 << h - y, s = 1 << d, c = s;
				do
					s -= a, i[r + (u >> y) + s] = F << 24 | M << 16 | R;
				while (0 !== s);
				for (a = 1 << h - 1; u & a;) a >>= 1;
				if (0 !== a ? (u &= a - 1, u += a) : u = 0, l++, 0 === --N[h]) {
					if (h === w) break;
					h = g[I + C[l]];
				}
				if (h > D && (u & o) !== E) {
					for (0 === y && (y = D), r += c, d = h - y, f = 1 << d; d + y < w && (f -= N[d + y], !(f <= 0));) d++, f <<= 1;
					if (S += 1 << d, 1 === A && S > 852 || 2 === A && S > 592) return 1;
					E = u & o, i[E] = D << 24 | d << 16 | r - B;
				}
			}
			return 0 !== u && (i[r + u] = h - y << 24 | 4194304), e.bits = D, 0;
		}, Lt = Ut, {Z_FINISH: pt, Z_BLOCK: mt, Z_TREES: Yt, Z_OK: Kt, Z_STREAM_END: bt, Z_NEED_DICT: _t, Z_STREAM_ERROR: Jt, Z_DATA_ERROR: Ht, Z_MEM_ERROR: xt, Z_BUF_ERROR: qt, Z_DEFLATED: vt} = iI, Ot = 16180, Tt = 16190, Pt = 16191, jt = 16192, Zt = 16194, zt = 16199, Vt = 16200, Wt = 16206, Xt = 16209, $t = (A) => (A >>> 24 & 255) + (A >>> 8 & 65280) + ((65280 & A) << 8) + ((255 & A) << 24), Ai = (A) => {
			if (!A) return 1;
			const g = A.state;
			return !g || g.strm !== A || g.mode < Ot || g.mode > 16211 ? 1 : 0;
		}, ti = (A, g) => {
			let I;
			if (Ai(A)) return Jt;
			const t = A.state;
			return g < 0 ? (I = 0, g = -g) : (I = 5 + (g >> 4), g < 48 && (g &= 15)), g && (g < 8 || g > 15) ? Jt : (null !== t.window && t.wbits !== g && (t.window = null), t.wrap = I, t.wbits = g, Ii(A));
		}, ii = (A, g) => {
			if (!A) return Jt;
			const I = new Oi();
			A.state = I, I.strm = A, I.window = null, I.mode = Ot;
			const t = ti(A, g);
			return t !== Kt && (A.state = null), t;
		}, Bi = !0, Qi = (A) => {
			if (Bi) {
				Ci = /* @__PURE__ */ new Int32Array(512), ei = /* @__PURE__ */ new Int32Array(32);
				let g = 0;
				for (; g < 144;) A.lens[g++] = 8;
				for (; g < 256;) A.lens[g++] = 9;
				for (; g < 280;) A.lens[g++] = 7;
				for (; g < 288;) A.lens[g++] = 8;
				for (Lt(1, A.lens, 0, 288, Ci, 0, A.work, { bits: 9 }), g = 0; g < 32;) A.lens[g++] = 5;
				Lt(2, A.lens, 0, 32, ei, 0, A.work, { bits: 5 }), Bi = !1;
			}
			A.lencode = Ci, A.lenbits = 9, A.distcode = ei, A.distbits = 5;
		}, ai = (A, g, I, t) => {
			let i;
			const B = A.state;
			return null === B.window && (B.window = new Uint8Array(1 << B.wbits)), 0 === B.wsize && (B.wsize = 1 << B.wbits, B.wnext = 0, B.whave = 0), t >= B.wsize ? (B.window.set(g.subarray(I - B.wsize, I), 0), B.wnext = 0, B.whave = B.wsize) : (i = B.wsize - B.wnext, i > t && (i = t), B.window.set(g.subarray(I - t, I - t + i), B.wnext), (t -= i) ? (B.window.set(g.subarray(I - t, I), 0), B.wnext = t, B.whave = B.wsize) : (B.wnext += i, B.wnext === B.wsize && (B.wnext = 0), B.whave < B.wsize && (B.whave += i))), 0;
		}, si = {
			inflateReset: Ii = (A) => {
				if (Ai(A)) return Jt;
				const g = A.state;
				return g.wsize = 0, g.whave = 0, g.wnext = 0, gi(A);
			},
			inflateReset2: ti,
			inflateResetKeep: gi = (A) => {
				if (Ai(A)) return Jt;
				const g = A.state;
				return A.total_in = A.total_out = g.total = 0, A.msg = "", g.wrap && (A.adler = 1 & g.wrap), g.mode = Ot, g.last = 0, g.havedict = 0, g.flags = -1, g.dmax = 32768, g.head = null, g.hold = 0, g.bits = 0, g.lencode = g.lendyn = /* @__PURE__ */ new Int32Array(852), g.distcode = g.distdyn = /* @__PURE__ */ new Int32Array(592), g.sane = 1, g.back = -1, Kt;
			},
			inflateInit: (A) => ii(A, 15),
			inflateInit2: ii,
			inflate: (A, g) => {
				let I, t, i, B, C, e, Q, a, s, E, o, r, n, h, l, c, w, D, d, y, f, S, u = 0;
				const G = /* @__PURE__ */ new Uint8Array(4);
				let N, k;
				const F = new Uint8Array([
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
				if (Ai(A) || !A.output || !A.input && 0 !== A.avail_in) return Jt;
				I = A.state, I.mode === Pt && (I.mode = jt), C = A.next_out, i = A.output, Q = A.avail_out, B = A.next_in, t = A.input, e = A.avail_in, a = I.hold, s = I.bits, E = e, o = Q, S = Kt;
				A: for (;;) switch (I.mode) {
					case Ot:
						if (0 === I.wrap) {
							I.mode = jt;
							break;
						}
						for (; s < 16;) {
							if (0 === e) break A;
							e--, a += t[B++] << s, s += 8;
						}
						if (2 & I.wrap && 35615 === a) {
							0 === I.wbits && (I.wbits = 15), I.check = 0, G[0] = 255 & a, G[1] = a >>> 8 & 255, I.check = II(I.check, G, 2, 0), a = 0, s = 0, I.mode = 16181;
							break;
						}
						if (I.head && (I.head.done = !1), !(1 & I.wrap) || (((255 & a) << 8) + (a >> 8)) % 31) {
							A.msg = "incorrect header check", I.mode = Xt;
							break;
						}
						if ((15 & a) !== vt) {
							A.msg = "unknown compression method", I.mode = Xt;
							break;
						}
						if (a >>>= 4, s -= 4, f = 8 + (15 & a), 0 === I.wbits && (I.wbits = f), f > 15 || f > I.wbits) {
							A.msg = "invalid window size", I.mode = Xt;
							break;
						}
						I.dmax = 1 << I.wbits, I.flags = 0, A.adler = I.check = 1, I.mode = 512 & a ? 16189 : Pt, a = 0, s = 0;
						break;
					case 16181:
						for (; s < 16;) {
							if (0 === e) break A;
							e--, a += t[B++] << s, s += 8;
						}
						if (I.flags = a, (255 & I.flags) !== vt) {
							A.msg = "unknown compression method", I.mode = Xt;
							break;
						}
						if (57344 & I.flags) {
							A.msg = "unknown header flags set", I.mode = Xt;
							break;
						}
						I.head && (I.head.text = a >> 8 & 1), 512 & I.flags && 4 & I.wrap && (G[0] = 255 & a, G[1] = a >>> 8 & 255, I.check = II(I.check, G, 2, 0)), a = 0, s = 0, I.mode = 16182;
					case 16182:
						for (; s < 32;) {
							if (0 === e) break A;
							e--, a += t[B++] << s, s += 8;
						}
						I.head && (I.head.time = a), 512 & I.flags && 4 & I.wrap && (G[0] = 255 & a, G[1] = a >>> 8 & 255, G[2] = a >>> 16 & 255, G[3] = a >>> 24 & 255, I.check = II(I.check, G, 4, 0)), a = 0, s = 0, I.mode = 16183;
					case 16183:
						for (; s < 16;) {
							if (0 === e) break A;
							e--, a += t[B++] << s, s += 8;
						}
						I.head && (I.head.xflags = 255 & a, I.head.os = a >> 8), 512 & I.flags && 4 & I.wrap && (G[0] = 255 & a, G[1] = a >>> 8 & 255, I.check = II(I.check, G, 2, 0)), a = 0, s = 0, I.mode = 16184;
					case 16184:
						if (1024 & I.flags) {
							for (; s < 16;) {
								if (0 === e) break A;
								e--, a += t[B++] << s, s += 8;
							}
							I.length = a, I.head && (I.head.extra_len = a), 512 & I.flags && 4 & I.wrap && (G[0] = 255 & a, G[1] = a >>> 8 & 255, I.check = II(I.check, G, 2, 0)), a = 0, s = 0;
						} else I.head && (I.head.extra = null);
						I.mode = 16185;
					case 16185:
						if (1024 & I.flags && (r = I.length, r > e && (r = e), r && (I.head && (f = I.head.extra_len - I.length, I.head.extra || (I.head.extra = new Uint8Array(I.head.extra_len)), I.head.extra.set(t.subarray(B, B + r), f)), 512 & I.flags && 4 & I.wrap && (I.check = II(I.check, t, r, B)), e -= r, B += r, I.length -= r), I.length)) break A;
						I.length = 0, I.mode = 16186;
					case 16186:
						if (2048 & I.flags) {
							if (0 === e) break A;
							r = 0;
							do
								f = t[B + r++], I.head && f && I.length < 65536 && (I.head.name += String.fromCharCode(f));
							while (f && r < e);
							if (512 & I.flags && 4 & I.wrap && (I.check = II(I.check, t, r, B)), e -= r, B += r, f) break A;
						} else I.head && (I.head.name = null);
						I.length = 0, I.mode = 16187;
					case 16187:
						if (4096 & I.flags) {
							if (0 === e) break A;
							r = 0;
							do
								f = t[B + r++], I.head && f && I.length < 65536 && (I.head.comment += String.fromCharCode(f));
							while (f && r < e);
							if (512 & I.flags && 4 & I.wrap && (I.check = II(I.check, t, r, B)), e -= r, B += r, f) break A;
						} else I.head && (I.head.comment = null);
						I.mode = 16188;
					case 16188:
						if (512 & I.flags) {
							for (; s < 16;) {
								if (0 === e) break A;
								e--, a += t[B++] << s, s += 8;
							}
							if (4 & I.wrap && a !== (65535 & I.check)) {
								A.msg = "header crc mismatch", I.mode = Xt;
								break;
							}
							a = 0, s = 0;
						}
						I.head && (I.head.hcrc = I.flags >> 9 & 1, I.head.done = !0), A.adler = I.check = 0, I.mode = Pt;
						break;
					case 16189:
						for (; s < 32;) {
							if (0 === e) break A;
							e--, a += t[B++] << s, s += 8;
						}
						A.adler = I.check = $t(a), a = 0, s = 0, I.mode = Tt;
					case Tt:
						if (0 === I.havedict) return A.next_out = C, A.avail_out = Q, A.next_in = B, A.avail_in = e, I.hold = a, I.bits = s, _t;
						A.adler = I.check = 1, I.mode = Pt;
					case Pt: if (g === mt || g === Yt) break A;
					case jt:
						if (I.last) {
							a >>>= 7 & s, s -= 7 & s, I.mode = Wt;
							break;
						}
						for (; s < 3;) {
							if (0 === e) break A;
							e--, a += t[B++] << s, s += 8;
						}
						switch (I.last = 1 & a, a >>>= 1, s -= 1, 3 & a) {
							case 0:
								I.mode = 16193;
								break;
							case 1:
								if (Qi(I), I.mode = zt, g === Yt) {
									a >>>= 2, s -= 2;
									break A;
								}
								break;
							case 2:
								I.mode = 16196;
								break;
							case 3: A.msg = "invalid block type", I.mode = Xt;
						}
						a >>>= 2, s -= 2;
						break;
					case 16193:
						for (a >>>= 7 & s, s -= 7 & s; s < 32;) {
							if (0 === e) break A;
							e--, a += t[B++] << s, s += 8;
						}
						if ((65535 & a) != (a >>> 16 ^ 65535)) {
							A.msg = "invalid stored block lengths", I.mode = Xt;
							break;
						}
						if (I.length = 65535 & a, a = 0, s = 0, I.mode = Zt, g === Yt) break A;
					case Zt: I.mode = 16195;
					case 16195:
						if (r = I.length, r) {
							if (r > e && (r = e), r > Q && (r = Q), 0 === r) break A;
							i.set(t.subarray(B, B + r), C), e -= r, B += r, Q -= r, C += r, I.length -= r;
							break;
						}
						I.mode = Pt;
						break;
					case 16196:
						for (; s < 14;) {
							if (0 === e) break A;
							e--, a += t[B++] << s, s += 8;
						}
						if (I.nlen = 257 + (31 & a), a >>>= 5, s -= 5, I.ndist = 1 + (31 & a), a >>>= 5, s -= 5, I.ncode = 4 + (15 & a), a >>>= 4, s -= 4, I.nlen > 286 || I.ndist > 30) {
							A.msg = "too many length or distance symbols", I.mode = Xt;
							break;
						}
						I.have = 0, I.mode = 16197;
					case 16197:
						for (; I.have < I.ncode;) {
							for (; s < 3;) {
								if (0 === e) break A;
								e--, a += t[B++] << s, s += 8;
							}
							I.lens[F[I.have++]] = 7 & a, a >>>= 3, s -= 3;
						}
						for (; I.have < 19;) I.lens[F[I.have++]] = 0;
						if (I.lencode = I.lendyn, I.lenbits = 7, N = { bits: I.lenbits }, S = Lt(0, I.lens, 0, 19, I.lencode, 0, I.work, N), I.lenbits = N.bits, S) {
							A.msg = "invalid code lengths set", I.mode = Xt;
							break;
						}
						I.have = 0, I.mode = 16198;
					case 16198:
						for (; I.have < I.nlen + I.ndist;) {
							for (; u = I.lencode[a & (1 << I.lenbits) - 1], l = u >>> 24, c = u >>> 16 & 255, w = 65535 & u, !(l <= s);) {
								if (0 === e) break A;
								e--, a += t[B++] << s, s += 8;
							}
							if (w < 16) a >>>= l, s -= l, I.lens[I.have++] = w;
							else {
								if (16 === w) {
									for (k = l + 2; s < k;) {
										if (0 === e) break A;
										e--, a += t[B++] << s, s += 8;
									}
									if (a >>>= l, s -= l, 0 === I.have) {
										A.msg = "invalid bit length repeat", I.mode = Xt;
										break;
									}
									f = I.lens[I.have - 1], r = 3 + (3 & a), a >>>= 2, s -= 2;
								} else if (17 === w) {
									for (k = l + 3; s < k;) {
										if (0 === e) break A;
										e--, a += t[B++] << s, s += 8;
									}
									a >>>= l, s -= l, f = 0, r = 3 + (7 & a), a >>>= 3, s -= 3;
								} else {
									for (k = l + 7; s < k;) {
										if (0 === e) break A;
										e--, a += t[B++] << s, s += 8;
									}
									a >>>= l, s -= l, f = 0, r = 11 + (127 & a), a >>>= 7, s -= 7;
								}
								if (I.have + r > I.nlen + I.ndist) {
									A.msg = "invalid bit length repeat", I.mode = Xt;
									break;
								}
								for (; r--;) I.lens[I.have++] = f;
							}
						}
						if (I.mode === Xt) break;
						if (0 === I.lens[256]) {
							A.msg = "invalid code -- missing end-of-block", I.mode = Xt;
							break;
						}
						if (I.lenbits = 9, N = { bits: I.lenbits }, S = Lt(1, I.lens, 0, I.nlen, I.lencode, 0, I.work, N), I.lenbits = N.bits, S) {
							A.msg = "invalid literal/lengths set", I.mode = Xt;
							break;
						}
						if (I.distbits = 6, I.distcode = I.distdyn, N = { bits: I.distbits }, S = Lt(2, I.lens, I.nlen, I.ndist, I.distcode, 0, I.work, N), I.distbits = N.bits, S) {
							A.msg = "invalid distances set", I.mode = Xt;
							break;
						}
						if (I.mode = zt, g === Yt) break A;
					case zt: I.mode = Vt;
					case Vt:
						if (e >= 6 && Q >= 258) {
							A.next_out = C, A.avail_out = Q, A.next_in = B, A.avail_in = e, I.hold = a, I.bits = s, Nt(A, o), C = A.next_out, i = A.output, Q = A.avail_out, B = A.next_in, t = A.input, e = A.avail_in, a = I.hold, s = I.bits, I.mode === Pt && (I.back = -1);
							break;
						}
						for (I.back = 0; u = I.lencode[a & (1 << I.lenbits) - 1], l = u >>> 24, c = u >>> 16 & 255, w = 65535 & u, !(l <= s);) {
							if (0 === e) break A;
							e--, a += t[B++] << s, s += 8;
						}
						if (c && !(240 & c)) {
							for (D = l, d = c, y = w; u = I.lencode[y + ((a & (1 << D + d) - 1) >> D)], l = u >>> 24, c = u >>> 16 & 255, w = 65535 & u, !(D + l <= s);) {
								if (0 === e) break A;
								e--, a += t[B++] << s, s += 8;
							}
							a >>>= D, s -= D, I.back += D;
						}
						if (a >>>= l, s -= l, I.back += l, I.length = w, 0 === c) {
							I.mode = 16205;
							break;
						}
						if (32 & c) {
							I.back = -1, I.mode = Pt;
							break;
						}
						if (64 & c) {
							A.msg = "invalid literal/length code", I.mode = Xt;
							break;
						}
						I.extra = 15 & c, I.mode = 16201;
					case 16201:
						if (I.extra) {
							for (k = I.extra; s < k;) {
								if (0 === e) break A;
								e--, a += t[B++] << s, s += 8;
							}
							I.length += a & (1 << I.extra) - 1, a >>>= I.extra, s -= I.extra, I.back += I.extra;
						}
						I.was = I.length, I.mode = 16202;
					case 16202:
						for (; u = I.distcode[a & (1 << I.distbits) - 1], l = u >>> 24, c = u >>> 16 & 255, w = 65535 & u, !(l <= s);) {
							if (0 === e) break A;
							e--, a += t[B++] << s, s += 8;
						}
						if (!(240 & c)) {
							for (D = l, d = c, y = w; u = I.distcode[y + ((a & (1 << D + d) - 1) >> D)], l = u >>> 24, c = u >>> 16 & 255, w = 65535 & u, !(D + l <= s);) {
								if (0 === e) break A;
								e--, a += t[B++] << s, s += 8;
							}
							a >>>= D, s -= D, I.back += D;
						}
						if (a >>>= l, s -= l, I.back += l, 64 & c) {
							A.msg = "invalid distance code", I.mode = Xt;
							break;
						}
						I.offset = w, I.extra = 15 & c, I.mode = 16203;
					case 16203:
						if (I.extra) {
							for (k = I.extra; s < k;) {
								if (0 === e) break A;
								e--, a += t[B++] << s, s += 8;
							}
							I.offset += a & (1 << I.extra) - 1, a >>>= I.extra, s -= I.extra, I.back += I.extra;
						}
						if (I.offset > I.dmax) {
							A.msg = "invalid distance too far back", I.mode = Xt;
							break;
						}
						I.mode = 16204;
					case 16204:
						if (0 === Q) break A;
						if (r = o - Q, I.offset > r) {
							if (r = I.offset - r, r > I.whave && I.sane) {
								A.msg = "invalid distance too far back", I.mode = Xt;
								break;
							}
							r > I.wnext ? (r -= I.wnext, n = I.wsize - r) : n = I.wnext - r, r > I.length && (r = I.length), h = I.window;
						} else h = i, n = C - I.offset, r = I.length;
						r > Q && (r = Q), Q -= r, I.length -= r;
						do
							i[C++] = h[n++];
						while (--r);
						0 === I.length && (I.mode = Vt);
						break;
					case 16205:
						if (0 === Q) break A;
						i[C++] = I.length, Q--, I.mode = Vt;
						break;
					case Wt:
						if (I.wrap) {
							for (; s < 32;) {
								if (0 === e) break A;
								e--, a |= t[B++] << s, s += 8;
							}
							if (o -= Q, A.total_out += o, I.total += o, 4 & I.wrap && o && (A.adler = I.check = I.flags ? II(I.check, i, o, C - o) : AI(I.check, i, o, C - o)), o = Q, 4 & I.wrap && (I.flags ? a : $t(a)) !== I.check) {
								A.msg = "incorrect data check", I.mode = Xt;
								break;
							}
							a = 0, s = 0;
						}
						I.mode = 16207;
					case 16207:
						if (I.wrap && I.flags) {
							for (; s < 32;) {
								if (0 === e) break A;
								e--, a += t[B++] << s, s += 8;
							}
							if (4 & I.wrap && a !== (4294967295 & I.total)) {
								A.msg = "incorrect length check", I.mode = Xt;
								break;
							}
							a = 0, s = 0;
						}
						I.mode = 16208;
					case 16208:
						S = bt;
						break A;
					case Xt:
						S = Ht;
						break A;
					case 16210: return xt;
					default: return Jt;
				}
				return A.next_out = C, A.avail_out = Q, A.next_in = B, A.avail_in = e, I.hold = a, I.bits = s, (I.wsize || o !== A.avail_out && I.mode < Xt && (I.mode < Wt || g !== pt)) && ai(A, A.output, A.next_out, o - A.avail_out), E -= A.avail_in, o -= A.avail_out, A.total_in += E, A.total_out += o, I.total += o, 4 & I.wrap && o && (A.adler = I.check = I.flags ? II(I.check, i, o, A.next_out - o) : AI(I.check, i, o, A.next_out - o)), A.data_type = I.bits + (I.last ? 64 : 0) + (I.mode === Pt ? 128 : 0) + (I.mode === zt || I.mode === Zt ? 256 : 0), (0 === E && 0 === o || g === pt) && S === Kt && (S = qt), S;
			},
			inflateEnd: (A) => {
				if (Ai(A)) return Jt;
				let g = A.state;
				return g.window && (g.window = null), A.state = null, Kt;
			},
			inflateGetHeader: (A, g) => {
				if (Ai(A)) return Jt;
				const I = A.state;
				return 2 & I.wrap ? (I.head = g, g.done = !1, Kt) : Jt;
			},
			inflateSetDictionary: (A, g) => {
				const I = g.length;
				let t, i, B;
				return Ai(A) ? Jt : (t = A.state, 0 !== t.wrap && t.mode !== Tt ? Jt : t.mode === Tt && (i = 1, i = AI(i, g, I, 0), i !== t.check) ? Ht : (B = ai(A, g, I, I), B ? (t.mode = 16210, xt) : (t.havedict = 1, Kt)));
			},
			inflateInfo: "pako inflate (from Nodeca project)"
		}, Ei = Ti, oi = Object.prototype.toString, {Z_NO_FLUSH: ri, Z_FINISH: ni, Z_OK: hi, Z_STREAM_END: li, Z_NEED_DICT: ci, Z_STREAM_ERROR: wi, Z_DATA_ERROR: Di, Z_MEM_ERROR: di, Z_BUF_ERROR: yi} = iI, fi = {
			chunkSize: 65536,
			windowBits: 15,
			to: ""
		}, Pi.prototype.push = function(A, g) {
			const I = this.strm, t = this.options.chunkSize, i = this.options.dictionary;
			let B, C, e;
			if (this.ended) return !1;
			for (C = g === ~~g ? g : !0 === g ? ni : ri, "[object ArrayBuffer]" === oi.call(A) ? I.input = new Uint8Array(A) : I.input = A, I.next_in = 0, I.avail_in = I.input.length;;) {
				for (0 === I.avail_out && (I.output = new Uint8Array(t), I.next_out = 0, I.avail_out = t), B = si.inflate(I, C), B === ci && i && (B = si.inflateSetDictionary(I, i), B === hi ? B = si.inflate(I, C) : B === Di && (B = ci)); I.avail_in > 0 && B === li && 2 & I.state.wrap && 0 !== I.state.flags && 0 !== I.input[I.next_in];) si.inflateReset(I), B = si.inflate(I, C);
				switch (B) {
					case wi:
					case Di:
					case ci:
					case di: return this.onEnd(B), this.ended = !0, !1;
				}
				if (e = I.avail_out, I.next_out && (0 === I.avail_out || B === li || C > 0)) if ("string" === this.options.to) {
					let A = Et.utf8border(I.output, I.next_out), g = I.next_out - A, i = Et.buf2string(I.output, A);
					I.next_out = g, I.avail_out = t - g, g && I.output.set(I.output.subarray(A, A + g), 0), this.onData(i);
				} else this.onData(I.output.length === I.next_out ? I.output : I.output.subarray(0, I.next_out)), I.avail_out = 0, I.next_out = 0;
				if (B !== hi && B !== yi || 0 !== e) {
					if (B === li) return B = si.inflateEnd(this.strm), this.onEnd(B), this.ended = !0, !0;
					if (0 === I.avail_in) {
						if (C === ni) return B = si.inflateEnd(this.strm), this.onEnd(B === hi ? yi : B), this.ended = !0, !1;
						break;
					}
				}
			}
			return !0;
		}, Pi.prototype.onData = function(A) {
			this.chunks.push(A);
		}, Pi.prototype.onEnd = function(A) {
			A === hi && ("string" === this.options.to ? this.result = this.chunks.join("") : this.result = et.flattenChunks(this.chunks)), this.chunks = [], this.err = A, this.msg = this.strm.msg;
		}, Si = {
			Inflate: Pi,
			inflate: ji,
			inflateRaw: Zi,
			ungzip: ji,
			constants: iI
		}, {Deflate: ui, deflate: Gi, deflateRaw: Ni, gzip: ki} = ut, {Inflate: Fi, inflate: Mi, inflateRaw: Ri, ungzip: Ui} = Si, Li = Mi;
	}), cB = Q({ default: () => zi }), wB = C(() => {
		lB(), VA(), zi = class extends qA {
			decodeBlock(A) {
				return Li(new Uint8Array(A)).buffer;
			}
		};
	}), DB = Q({ default: () => Vi }), dB = C(() => {
		VA(), Vi = class extends qA {
			decodeBlock(A) {
				const g = new DataView(A), I = [];
				for (let t = 0; t < A.byteLength; ++t) {
					let A = g.getInt8(t);
					if (A < 0) {
						const i = g.getUint8(t + 1);
						A = -A;
						for (let g = 0; g <= A; ++g) I.push(i);
						t += 1;
					} else {
						for (let i = 0; i <= A; ++i) I.push(g.getUint8(t + i + 1));
						t += A + 1;
					}
				}
				return new Uint8Array(I).buffer;
			}
		};
	}), yB = e((A, g) => {
		(function() {
			var A, I, t = function() {
				var A = {
					defaultNoDataValue: -34027999387901484e22,
					decode: function(B, C) {
						var e = (C = C || {}).encodedMaskData || null === C.encodedMaskData, Q = i(B, C.inputOffset || 0, e), a = null !== C.noDataValue ? C.noDataValue : A.defaultNoDataValue, s = g(Q, C.pixelType || Float32Array, C.encodedMaskData, a, C.returnMask), E = {
							width: Q.width,
							height: Q.height,
							pixelData: s.resultPixels,
							minValue: s.minValue,
							maxValue: Q.pixels.maxValue,
							noDataValue: a
						};
						return s.resultMask && (E.maskData = s.resultMask), C.returnEncodedMask && Q.mask && (E.encodedMaskData = Q.mask.bitset ? Q.mask.bitset : null), C.returnFileInfo && (E.fileInfo = I(Q), C.computeUsedBitDepths && (E.fileInfo.bitDepths = t(Q))), E;
					}
				}, g = function(A, g, I, t, i) {
					var C, e = 0, Q = A.pixels.numBlocksX, a = A.pixels.numBlocksY, s = Math.floor(A.width / Q), E = Math.floor(A.height / a), o = 2 * A.maxZError, r = Number.MAX_VALUE;
					I = I || (A.mask ? A.mask.bitset : null);
					var n, h = new g(A.width * A.height);
					i && I && (n = new Uint8Array(A.width * A.height));
					for (var l, c, w = new Float32Array(s * E), D = 0; D <= a; D++) {
						var d = D !== a ? E : A.height % a;
						if (0 !== d) for (var y = 0; y <= Q; y++) {
							var f = y !== Q ? s : A.width % Q;
							if (0 !== f) {
								var S, u, G, N, k = D * A.width * E + y * s, F = A.width - f, M = A.pixels.blocks[e];
								if (M.encoding < 2 ? (0 === M.encoding ? S = M.rawData : (B(M.stuffedData, M.bitsPerPixel, M.numValidPixels, M.offset, o, w, A.pixels.maxValue), S = w), u = 0) : G = 2 === M.encoding ? 0 : M.offset, I) for (c = 0; c < d; c++) {
									for (7 & k && (N = I[k >> 3], N <<= 7 & k), l = 0; l < f; l++) 7 & k || (N = I[k >> 3]), 128 & N ? (n && (n[k] = 1), r = r > (C = M.encoding < 2 ? S[u++] : G) ? C : r, h[k++] = C) : (n && (n[k] = 0), h[k++] = t), N <<= 1;
									k += F;
								}
								else if (M.encoding < 2) for (c = 0; c < d; c++) {
									for (l = 0; l < f; l++) r = r > (C = S[u++]) ? C : r, h[k++] = C;
									k += F;
								}
								else for (r = r > G ? G : r, c = 0; c < d; c++) {
									for (l = 0; l < f; l++) h[k++] = G;
									k += F;
								}
								if (1 === M.encoding && u !== M.numValidPixels) throw "Block and Mask do not match";
								e++;
							}
						}
					}
					return {
						resultPixels: h,
						resultMask: n,
						minValue: r
					};
				}, I = function(A) {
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
				}, t = function(A) {
					for (var g = A.pixels.numBlocksX * A.pixels.numBlocksY, I = {}, t = 0; t < g; t++) {
						var i = A.pixels.blocks[t];
						0 === i.encoding ? I.float32 = !0 : 1 === i.encoding ? I[i.bitsPerPixel] = !0 : I[0] = !0;
					}
					return Object.keys(I);
				}, i = function(A, g, I) {
					var t = {}, i = new Uint8Array(A, g, 10);
					if (t.fileIdentifierString = String.fromCharCode.apply(null, i), "CntZImage" !== t.fileIdentifierString.trim()) throw "Unexpected file identifier string: " + t.fileIdentifierString;
					g += 10;
					var B = new DataView(A, g, 24);
					if (t.fileVersion = B.getInt32(0, !0), t.imageType = B.getInt32(4, !0), t.height = B.getUint32(8, !0), t.width = B.getUint32(12, !0), t.maxZError = B.getFloat64(16, !0), g += 24, !I) if (B = new DataView(A, g, 16), t.mask = {}, t.mask.numBlocksY = B.getUint32(0, !0), t.mask.numBlocksX = B.getUint32(4, !0), t.mask.numBytes = B.getUint32(8, !0), t.mask.maxValue = B.getFloat32(12, !0), g += 16, t.mask.numBytes > 0) {
						var C = new Uint8Array(Math.ceil(t.width * t.height / 8)), e = (B = new DataView(A, g, t.mask.numBytes)).getInt16(0, !0), Q = 2, a = 0;
						do {
							if (e > 0) for (; e--;) C[a++] = B.getUint8(Q++);
							else {
								var s = B.getUint8(Q++);
								for (e = -e; e--;) C[a++] = s;
							}
							e = B.getInt16(Q, !0), Q += 2;
						} while (Q < t.mask.numBytes);
						if (-32768 !== e || a < C.length) throw "Unexpected end of mask RLE encoding";
						t.mask.bitset = C, g += t.mask.numBytes;
					} else 0 === (t.mask.numBytes | t.mask.numBlocksY | t.mask.maxValue) && (t.mask.bitset = new Uint8Array(Math.ceil(t.width * t.height / 8)));
					B = new DataView(A, g, 16), t.pixels = {}, t.pixels.numBlocksY = B.getUint32(0, !0), t.pixels.numBlocksX = B.getUint32(4, !0), t.pixels.numBytes = B.getUint32(8, !0), t.pixels.maxValue = B.getFloat32(12, !0), g += 16;
					var E = t.pixels.numBlocksX, o = t.pixels.numBlocksY, r = E + (t.width % E > 0 ? 1 : 0), n = o + (t.height % o > 0 ? 1 : 0);
					t.pixels.blocks = new Array(r * n);
					for (var h = 0, l = 0; l < n; l++) for (var c = 0; c < r; c++) {
						var w = 0, D = A.byteLength - g;
						B = new DataView(A, g, Math.min(10, D));
						var d = {};
						t.pixels.blocks[h++] = d;
						var y = B.getUint8(0);
						if (w++, d.encoding = 63 & y, d.encoding > 3) throw "Invalid block encoding (" + d.encoding + ")";
						if (2 !== d.encoding) {
							if (0 !== y && 2 !== y) {
								if (y >>= 6, d.offsetType = y, 2 === y) d.offset = B.getInt8(1), w++;
								else if (1 === y) d.offset = B.getInt16(1, !0), w += 2;
								else {
									if (0 !== y) throw "Invalid block offset type";
									d.offset = B.getFloat32(1, !0), w += 4;
								}
								if (1 === d.encoding) if (y = B.getUint8(w), w++, d.bitsPerPixel = 63 & y, y >>= 6, d.numValidPixelsType = y, 2 === y) d.numValidPixels = B.getUint8(w), w++;
								else if (1 === y) d.numValidPixels = B.getUint16(w, !0), w += 2;
								else {
									if (0 !== y) throw "Invalid valid pixel count type";
									d.numValidPixels = B.getUint32(w, !0), w += 4;
								}
							}
							var f;
							if (g += w, 3 !== d.encoding) {
								if (0 === d.encoding) {
									var S = (t.pixels.numBytes - 1) / 4;
									if (S !== Math.floor(S)) throw "uncompressed block has invalid length";
									f = /* @__PURE__ */ new ArrayBuffer(4 * S), new Uint8Array(f).set(new Uint8Array(A, g, 4 * S)), d.rawData = new Float32Array(f), g += 4 * S;
								} else if (1 === d.encoding) {
									var u = Math.ceil(d.numValidPixels * d.bitsPerPixel / 8), G = Math.ceil(u / 4);
									f = /* @__PURE__ */ new ArrayBuffer(4 * G), new Uint8Array(f).set(new Uint8Array(A, g, u)), d.stuffedData = new Uint32Array(f), g += u;
								}
							}
						} else g++;
					}
					return t.eofOffset = g, t;
				}, B = function(A, g, I, t, i, B, C) {
					var e, Q, a, s = (1 << g) - 1, E = 0, o = 0, r = Math.ceil((C - t) / i), n = 4 * A.length - Math.ceil(g * I / 8);
					for (A[A.length - 1] <<= 8 * n, e = 0; e < I; e++) {
						if (0 === o && (a = A[E++], o = 32), o >= g) Q = a >>> o - g & s, o -= g;
						else {
							var h = g - o;
							Q = (a & s) << h & s, Q += (a = A[E++]) >>> (o = 32 - h);
						}
						B[e] = Q < r ? t + Q * i : C;
					}
					return B;
				};
				return A;
			}(), i = function() {
				"use strict";
				var A = function(A, g, I, t, i, B, C, e) {
					var Q, a, s, E, o, r = (1 << I) - 1, n = 0, h = 0, l = 4 * A.length - Math.ceil(I * t / 8);
					if (A[A.length - 1] <<= 8 * l, i) for (Q = 0; Q < t; Q++) 0 === h && (s = A[n++], h = 32), h >= I ? (a = s >>> h - I & r, h -= I) : (a = (s & r) << (E = I - h) & r, a += (s = A[n++]) >>> (h = 32 - E)), g[Q] = i[a];
					else for (o = Math.ceil((e - B) / C), Q = 0; Q < t; Q++) 0 === h && (s = A[n++], h = 32), h >= I ? (a = s >>> h - I & r, h -= I) : (a = (s & r) << (E = I - h) & r, a += (s = A[n++]) >>> (h = 32 - E)), g[Q] = a < o ? B + a * C : e;
				}, g = function(A, g, I, t, i, B, C, e) {
					var Q, a, s, E, o = (1 << I) - 1, r = 0, n = 0, h = 0;
					if (i) for (Q = 0; Q < t; Q++) 0 === n && (s = A[r++], n = 32, h = 0), n >= I ? (a = s >>> h & o, n -= I, h += I) : (a = s >>> h & o, n = 32 - (E = I - n), a |= ((s = A[r++]) & (1 << E) - 1) << I - E, h = E), g[Q] = i[a];
					else {
						var l = Math.ceil((e - B) / C);
						for (Q = 0; Q < t; Q++) 0 === n && (s = A[r++], n = 32, h = 0), n >= I ? (a = s >>> h & o, n -= I, h += I) : (a = s >>> h & o, n = 32 - (E = I - n), a |= ((s = A[r++]) & (1 << E) - 1) << I - E, h = E), g[Q] = a < l ? B + a * C : e;
					}
					return g;
				}, I = {
					HUFFMAN_LUT_BITS_MAX: 12,
					computeChecksumFletcher32: function(A) {
						for (var g = 65535, I = 65535, t = A.length, i = Math.floor(t / 2), B = 0; i;) {
							var C = i >= 359 ? 359 : i;
							i -= C;
							do
								g += A[B++] << 8, I += g += A[B++];
							while (--C);
							g = (65535 & g) + (g >>> 16), I = (65535 & I) + (I >>> 16);
						}
						return 1 & t && (I += g += A[B] << 8), ((I = (65535 & I) + (I >>> 16)) << 16 | (g = (65535 & g) + (g >>> 16))) >>> 0;
					},
					readHeaderInfo: function(A, g) {
						var I = g.ptr, t = new Uint8Array(A, I, 6), i = {};
						if (i.fileIdentifierString = String.fromCharCode.apply(null, t), 0 !== i.fileIdentifierString.lastIndexOf("Lerc2", 0)) throw "Unexpected file identifier string (expect Lerc2 ): " + i.fileIdentifierString;
						I += 6;
						var B, C = new DataView(A, I, 8), e = C.getInt32(0, !0);
						if (i.fileVersion = e, I += 4, e >= 3 && (i.checksum = C.getUint32(4, !0), I += 4), C = new DataView(A, I, 12), i.height = C.getUint32(0, !0), i.width = C.getUint32(4, !0), I += 8, e >= 4 ? (i.numDims = C.getUint32(8, !0), I += 4) : i.numDims = 1, C = new DataView(A, I, 40), i.numValidPixel = C.getUint32(0, !0), i.microBlockSize = C.getInt32(4, !0), i.blobSize = C.getInt32(8, !0), i.imageType = C.getInt32(12, !0), i.maxZError = C.getFloat64(16, !0), i.zMin = C.getFloat64(24, !0), i.zMax = C.getFloat64(32, !0), I += 40, g.headerInfo = i, g.ptr = I, e >= 3 && (B = e >= 4 ? 52 : 48, this.computeChecksumFletcher32(new Uint8Array(A, I - B, i.blobSize - 14)) !== i.checksum)) throw "Checksum failed.";
						return !0;
					},
					checkMinMaxRanges: function(A, g) {
						var I = g.headerInfo, t = this.getDataTypeArray(I.imageType), i = I.numDims * this.getDataTypeSize(I.imageType), B = this.readSubArray(A, g.ptr, t, i), C = this.readSubArray(A, g.ptr + i, t, i);
						g.ptr += 2 * i;
						var e, Q = !0;
						for (e = 0; e < I.numDims; e++) if (B[e] !== C[e]) {
							Q = !1;
							break;
						}
						return I.minValues = B, I.maxValues = C, Q;
					},
					readSubArray: function(A, g, I, t) {
						var i;
						if (I === Uint8Array) i = new Uint8Array(A, g, t);
						else {
							var B = new ArrayBuffer(t);
							new Uint8Array(B).set(new Uint8Array(A, g, t)), i = new I(B);
						}
						return i;
					},
					readMask: function(A, g) {
						var I, t, i = g.ptr, B = g.headerInfo, C = B.width * B.height, e = B.numValidPixel, Q = new DataView(A, i, 4), a = {};
						if (a.numBytes = Q.getUint32(0, !0), i += 4, (0 === e || C === e) && 0 !== a.numBytes) throw "invalid mask";
						if (0 === e) I = new Uint8Array(Math.ceil(C / 8)), a.bitset = I, t = new Uint8Array(C), g.pixels.resultMask = t, i += a.numBytes;
						else if (a.numBytes > 0) {
							I = new Uint8Array(Math.ceil(C / 8));
							var s = (Q = new DataView(A, i, a.numBytes)).getInt16(0, !0), E = 2, o = 0, r = 0;
							do {
								if (s > 0) for (; s--;) I[o++] = Q.getUint8(E++);
								else for (r = Q.getUint8(E++), s = -s; s--;) I[o++] = r;
								s = Q.getInt16(E, !0), E += 2;
							} while (E < a.numBytes);
							if (-32768 !== s || o < I.length) throw "Unexpected end of mask RLE encoding";
							t = new Uint8Array(C);
							var n = 0, h = 0;
							for (h = 0; h < C; h++) 7 & h ? (n = I[h >> 3], n <<= 7 & h) : n = I[h >> 3], 128 & n && (t[h] = 1);
							g.pixels.resultMask = t, a.bitset = I, i += a.numBytes;
						}
						return g.ptr = i, g.mask = a, !0;
					},
					readDataOneSweep: function(A, g, t, i) {
						var B, C = g.ptr, e = g.headerInfo, Q = e.numDims, a = e.width * e.height, s = e.imageType, E = e.numValidPixel * I.getDataTypeSize(s) * Q, o = g.pixels.resultMask;
						if (t === Uint8Array) B = new Uint8Array(A, C, E);
						else {
							var r = new ArrayBuffer(E);
							new Uint8Array(r).set(new Uint8Array(A, C, E)), B = new t(r);
						}
						if (B.length === a * Q) g.pixels.resultPixels = i ? I.swapDimensionOrder(B, a, Q, t, !0) : B;
						else {
							g.pixels.resultPixels = new t(a * Q);
							var n = 0, h = 0, l = 0, c = 0;
							if (Q > 1) {
								if (i) {
									for (h = 0; h < a; h++) if (o[h]) for (c = h, l = 0; l < Q; l++, c += a) g.pixels.resultPixels[c] = B[n++];
								} else for (h = 0; h < a; h++) if (o[h]) for (c = h * Q, l = 0; l < Q; l++) g.pixels.resultPixels[c + l] = B[n++];
							} else for (h = 0; h < a; h++) o[h] && (g.pixels.resultPixels[h] = B[n++]);
						}
						return C += E, g.ptr = C, !0;
					},
					readHuffmanTree: function(A, g) {
						var i = this.HUFFMAN_LUT_BITS_MAX, B = new DataView(A, g.ptr, 16);
						if (g.ptr += 16, B.getInt32(0, !0) < 2) throw "unsupported Huffman version";
						var C = B.getInt32(4, !0), e = B.getInt32(8, !0), Q = B.getInt32(12, !0);
						if (e >= Q) return !1;
						var a = new Uint32Array(Q - e);
						I.decodeBits(A, g, a);
						for (var s, E, o, r = [], n = e; n < Q; n++) r[s = n - (n < C ? 0 : C)] = {
							first: a[n - e],
							second: null
						};
						var h = A.byteLength - g.ptr, l = Math.ceil(h / 4), c = /* @__PURE__ */ new ArrayBuffer(4 * l);
						new Uint8Array(c).set(new Uint8Array(A, g.ptr, h));
						var w, D = new Uint32Array(c), d = 0, y = 0;
						for (w = D[0], n = e; n < Q; n++) (o = r[s = n - (n < C ? 0 : C)].first) > 0 && (r[s].second = w << d >>> 32 - o, 32 - d >= o ? 32 === (d += o) && (d = 0, w = D[++y]) : (d += o - 32, w = D[++y], r[s].second |= w >>> 32 - d));
						var f, S = 0, u = new t();
						for (n = 0; n < r.length; n++) void 0 !== r[n] && (S = Math.max(S, r[n].first));
						f = S >= i ? i : S;
						var G, N, k, F, M, R = [];
						for (n = e; n < Q; n++) if ((o = r[s = n - (n < C ? 0 : C)].first) > 0) if (G = [o, s], o <= f) for (N = r[s].second << f - o, k = 1 << f - o, E = 0; E < k; E++) R[N | E] = G;
						else for (N = r[s].second, M = u, F = o - 1; F >= 0; F--) N >>> F & 1 ? (M.right || (M.right = new t()), M = M.right) : (M.left || (M.left = new t()), M = M.left), 0 !== F || M.val || (M.val = G[1]);
						return {
							decodeLut: R,
							numBitsLUTQick: f,
							numBitsLUT: S,
							tree: u,
							stuffedData: D,
							srcPtr: y,
							bitPos: d
						};
					},
					readHuffman: function(A, g, t, i) {
						var B, C, e, Q, a, s, E, o, r, n = g.headerInfo.numDims, h = g.headerInfo.height, l = g.headerInfo.width, c = l * h, w = this.readHuffmanTree(A, g), D = w.decodeLut, d = w.tree, y = w.stuffedData, f = w.srcPtr, S = w.bitPos, u = w.numBitsLUTQick, G = w.numBitsLUT, N = 0 === g.headerInfo.imageType ? 128 : 0, k = g.pixels.resultMask, F = 0;
						S > 0 && (f++, S = 0);
						var M, R = y[f], U = 1 === g.encodeMode, L = new t(c * n), p = L;
						if (n < 2 || U) {
							for (M = 0; M < n; M++) if (n > 1 && (p = new t(L.buffer, c * M, c), F = 0), g.headerInfo.numValidPixel === l * h) for (o = 0, s = 0; s < h; s++) for (E = 0; E < l; E++, o++) {
								if (C = 0, a = Q = R << S >>> 32 - u, 32 - S < u && (a = Q |= y[f + 1] >>> 64 - S - u), D[a]) C = D[a][1], S += D[a][0];
								else for (a = Q = R << S >>> 32 - G, 32 - S < G && (a = Q |= y[f + 1] >>> 64 - S - G), B = d, r = 0; r < G; r++) if (!(B = Q >>> G - r - 1 & 1 ? B.right : B.left).left && !B.right) {
									C = B.val, S = S + r + 1;
									break;
								}
								S >= 32 && (S -= 32, R = y[++f]), e = C - N, U ? (e += E > 0 ? F : s > 0 ? p[o - l] : F, e &= 255, p[o] = e, F = e) : p[o] = e;
							}
							else for (o = 0, s = 0; s < h; s++) for (E = 0; E < l; E++, o++) if (k[o]) {
								if (C = 0, a = Q = R << S >>> 32 - u, 32 - S < u && (a = Q |= y[f + 1] >>> 64 - S - u), D[a]) C = D[a][1], S += D[a][0];
								else for (a = Q = R << S >>> 32 - G, 32 - S < G && (a = Q |= y[f + 1] >>> 64 - S - G), B = d, r = 0; r < G; r++) if (!(B = Q >>> G - r - 1 & 1 ? B.right : B.left).left && !B.right) {
									C = B.val, S = S + r + 1;
									break;
								}
								S >= 32 && (S -= 32, R = y[++f]), e = C - N, U ? (E > 0 && k[o - 1] ? e += F : s > 0 && k[o - l] ? e += p[o - l] : e += F, e &= 255, p[o] = e, F = e) : p[o] = e;
							}
						} else for (o = 0, s = 0; s < h; s++) for (E = 0; E < l; E++) if (o = s * l + E, !k || k[o]) for (M = 0; M < n; M++, o += c) {
							if (C = 0, a = Q = R << S >>> 32 - u, 32 - S < u && (a = Q |= y[f + 1] >>> 64 - S - u), D[a]) C = D[a][1], S += D[a][0];
							else for (a = Q = R << S >>> 32 - G, 32 - S < G && (a = Q |= y[f + 1] >>> 64 - S - G), B = d, r = 0; r < G; r++) if (!(B = Q >>> G - r - 1 & 1 ? B.right : B.left).left && !B.right) {
								C = B.val, S = S + r + 1;
								break;
							}
							S >= 32 && (S -= 32, R = y[++f]), e = C - N, p[o] = e;
						}
						g.ptr = g.ptr + 4 * (f + 1) + (S > 0 ? 4 : 0), g.pixels.resultPixels = L, n > 1 && !i && (g.pixels.resultPixels = I.swapDimensionOrder(L, c, n, t));
					},
					decodeBits: function(I, t, i, B, C) {
						var e = t.headerInfo, Q = e.fileVersion, a = 0, s = I.byteLength - t.ptr >= 5 ? 5 : I.byteLength - t.ptr, E = new DataView(I, t.ptr, s), o = E.getUint8(0);
						a++;
						var r = o >> 6, n = 0 === r ? 4 : 3 - r, h = (32 & o) > 0, l = 31 & o, c = 0;
						if (1 === n) c = E.getUint8(a), a++;
						else if (2 === n) c = E.getUint16(a, !0), a += 2;
						else {
							if (4 !== n) throw "Invalid valid pixel count type";
							c = E.getUint32(a, !0), a += 4;
						}
						var w, D, d, y, f, S, u, G, N, k = 2 * e.maxZError, F = e.numDims > 1 ? e.maxValues[C] : e.zMax;
						if (h) {
							for (t.counter.lut++, G = E.getUint8(a), a++, y = Math.ceil((G - 1) * l / 8), f = Math.ceil(y / 4), D = /* @__PURE__ */ new ArrayBuffer(4 * f), d = new Uint8Array(D), t.ptr += a, d.set(new Uint8Array(I, t.ptr, y)), u = new Uint32Array(D), t.ptr += y, N = 0; G - 1 >>> N;) N++;
							y = Math.ceil(c * N / 8), f = Math.ceil(y / 4), D = /* @__PURE__ */ new ArrayBuffer(4 * f), (d = new Uint8Array(D)).set(new Uint8Array(I, t.ptr, y)), w = new Uint32Array(D), t.ptr += y, S = Q >= 3 ? function(A, g, I, t, i, B) {
								var C, e = (1 << g) - 1, Q = 0, a = 0, s = 0, E = 0, o = 0, r = 0, n = [], h = Math.ceil((B - t) / i);
								for (a = 0; a < I; a++) 0 === E && (C = A[Q++], E = 32, r = 0), E >= g ? (o = C >>> r & e, E -= g, r += g) : (o = C >>> r & e, E = 32 - (s = g - E), o |= ((C = A[Q++]) & (1 << s) - 1) << g - s, r = s), n[a] = o < h ? t + o * i : B;
								return n.unshift(t), n;
							}(u, l, G - 1, B, k, F) : function(A, g, I, t, i, B) {
								var C, e = (1 << g) - 1, Q = 0, a = 0, s = 0, E = 0, o = 0, r = [], n = 4 * A.length - Math.ceil(g * I / 8);
								A[A.length - 1] <<= 8 * n;
								var h = Math.ceil((B - t) / i);
								for (a = 0; a < I; a++) 0 === E && (C = A[Q++], E = 32), E >= g ? (o = C >>> E - g & e, E -= g) : (o = (C & e) << (s = g - E) & e, o += (C = A[Q++]) >>> (E = 32 - s)), r[a] = o < h ? t + o * i : B;
								return r.unshift(t), r;
							}(u, l, G - 1, B, k, F), Q >= 3 ? g(w, i, N, c, S) : A(w, i, N, c, S);
						} else t.counter.bitstuffer++, N = l, t.ptr += a, N > 0 && (y = Math.ceil(c * N / 8), f = Math.ceil(y / 4), D = /* @__PURE__ */ new ArrayBuffer(4 * f), (d = new Uint8Array(D)).set(new Uint8Array(I, t.ptr, y)), w = new Uint32Array(D), t.ptr += y, Q >= 3 ? null == B ? function(A, g, I, t) {
							var i, B, C, e, Q = (1 << I) - 1, a = 0, s = 0, E = 0;
							for (i = 0; i < t; i++) 0 === s && (C = A[a++], s = 32, E = 0), s >= I ? (B = C >>> E & Q, s -= I, E += I) : (B = C >>> E & Q, s = 32 - (e = I - s), B |= ((C = A[a++]) & (1 << e) - 1) << I - e, E = e), g[i] = B;
						}(w, i, N, c) : g(w, i, N, c, !1, B, k, F) : null == B ? function(A, g, I, t) {
							var i, B, C, e, Q = (1 << I) - 1, a = 0, s = 0, E = 4 * A.length - Math.ceil(I * t / 8);
							for (A[A.length - 1] <<= 8 * E, i = 0; i < t; i++) 0 === s && (C = A[a++], s = 32), s >= I ? (B = C >>> s - I & Q, s -= I) : (B = (C & Q) << (e = I - s) & Q, B += (C = A[a++]) >>> (s = 32 - e)), g[i] = B;
						}(w, i, N, c) : A(w, i, N, c, !1, B, k, F));
					},
					readTiles: function(A, g, t, i) {
						var B = g.headerInfo, C = B.width, e = B.height, Q = C * e, a = B.microBlockSize, s = B.imageType, E = I.getDataTypeSize(s), o = Math.ceil(C / a), r = Math.ceil(e / a);
						g.pixels.numBlocksY = r, g.pixels.numBlocksX = o, g.pixels.ptr = 0;
						var n, h, l, c, w, D, d, y, f, S, u = 0, G = 0, N = 0, k = 0, F = 0, M = 0, R = 0, U = 0, L = 0, p = 0, m = 0, Y = 0, K = 0, b = 0, _ = 0, J = new t(a * a), H = e % a || a, x = C % a || a, q = B.numDims, v = g.pixels.resultMask, O = g.pixels.resultPixels, T = B.fileVersion >= 5 ? 14 : 15, P = B.zMax;
						for (N = 0; N < r; N++) for (F = N !== r - 1 ? a : H, k = 0; k < o; k++) for (p = N * C * a + k * a, m = C - (M = k !== o - 1 ? a : x), y = 0; y < q; y++) {
							if (q > 1 ? (S = O, p = N * C * a + k * a, O = new t(g.pixels.resultPixels.buffer, Q * y * E, Q), P = B.maxValues[y]) : S = null, R = A.byteLength - g.ptr, h = {}, _ = 0, U = (n = new DataView(A, g.ptr, Math.min(10, R))).getUint8(0), _++, f = B.fileVersion >= 5 ? 4 & U : 0, L = U >> 6 & 255, (U >> 2 & T) != (k * a >> 3 & T)) throw "integrity issue";
							if (f && 0 === y) throw "integrity issue";
							if ((w = 3 & U) > 3) throw g.ptr += _, "Invalid block encoding (" + w + ")";
							if (2 !== w) if (0 === w) {
								if (f) throw "integrity issue";
								if (g.counter.uncompressed++, g.ptr += _, Y = (Y = F * M * E) < (K = A.byteLength - g.ptr) ? Y : K, l = new ArrayBuffer(Y % E === 0 ? Y : Y + E - Y % E), new Uint8Array(l).set(new Uint8Array(A, g.ptr, Y)), c = new t(l), b = 0, v) for (u = 0; u < F; u++) {
									for (G = 0; G < M; G++) v[p] && (O[p] = c[b++]), p++;
									p += m;
								}
								else for (u = 0; u < F; u++) {
									for (G = 0; G < M; G++) O[p++] = c[b++];
									p += m;
								}
								g.ptr += b * E;
							} else if (D = I.getDataTypeUsed(f && s < 6 ? 4 : s, L), d = I.getOnePixel(h, _, D, n), _ += I.getDataTypeSize(D), 3 === w) if (g.ptr += _, g.counter.constantoffset++, v) for (u = 0; u < F; u++) {
								for (G = 0; G < M; G++) v[p] && (O[p] = f ? Math.min(P, S[p] + d) : d), p++;
								p += m;
							}
							else for (u = 0; u < F; u++) {
								for (G = 0; G < M; G++) O[p] = f ? Math.min(P, S[p] + d) : d, p++;
								p += m;
							}
							else if (g.ptr += _, I.decodeBits(A, g, J, d, y), _ = 0, f) if (v) for (u = 0; u < F; u++) {
								for (G = 0; G < M; G++) v[p] && (O[p] = J[_++] + S[p]), p++;
								p += m;
							}
							else for (u = 0; u < F; u++) {
								for (G = 0; G < M; G++) O[p] = J[_++] + S[p], p++;
								p += m;
							}
							else if (v) for (u = 0; u < F; u++) {
								for (G = 0; G < M; G++) v[p] && (O[p] = J[_++]), p++;
								p += m;
							}
							else for (u = 0; u < F; u++) {
								for (G = 0; G < M; G++) O[p++] = J[_++];
								p += m;
							}
							else {
								if (f) if (v) for (u = 0; u < F; u++) for (G = 0; G < M; G++) v[p] && (O[p] = S[p]), p++;
								else for (u = 0; u < F; u++) for (G = 0; G < M; G++) O[p] = S[p], p++;
								g.counter.constant++, g.ptr += _;
							}
						}
						q > 1 && !i && (g.pixels.resultPixels = I.swapDimensionOrder(g.pixels.resultPixels, Q, q, t));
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
							pixelType: I.getPixelType(A.headerInfo.imageType),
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
					constructConstantSurface: function(A, g) {
						var I = A.headerInfo.zMax, t = A.headerInfo.zMin, i = A.headerInfo.maxValues, B = A.headerInfo.numDims, C = A.headerInfo.height * A.headerInfo.width, e = 0, Q = 0, a = 0, s = A.pixels.resultMask, E = A.pixels.resultPixels;
						if (s) if (B > 1) {
							if (g) for (e = 0; e < B; e++) for (a = e * C, I = i[e], Q = 0; Q < C; Q++) s[Q] && (E[a + Q] = I);
							else for (Q = 0; Q < C; Q++) if (s[Q]) for (a = Q * B, e = 0; e < B; e++) E[a + B] = i[e];
						} else for (Q = 0; Q < C; Q++) s[Q] && (E[Q] = I);
						else if (B > 1 && t !== I) if (g) for (e = 0; e < B; e++) for (a = e * C, I = i[e], Q = 0; Q < C; Q++) E[a + Q] = I;
						else for (Q = 0; Q < C; Q++) for (a = Q * B, e = 0; e < B; e++) E[a + e] = i[e];
						else for (Q = 0; Q < C * B; Q++) E[Q] = I;
					},
					getDataTypeArray: function(A) {
						var g;
						switch (A) {
							case 0:
								g = Int8Array;
								break;
							case 1:
								g = Uint8Array;
								break;
							case 2:
								g = Int16Array;
								break;
							case 3:
								g = Uint16Array;
								break;
							case 4:
								g = Int32Array;
								break;
							case 5:
								g = Uint32Array;
								break;
							case 6:
							default:
								g = Float32Array;
								break;
							case 7: g = Float64Array;
						}
						return g;
					},
					getPixelType: function(A) {
						var g;
						switch (A) {
							case 0:
								g = "S8";
								break;
							case 1:
								g = "U8";
								break;
							case 2:
								g = "S16";
								break;
							case 3:
								g = "U16";
								break;
							case 4:
								g = "S32";
								break;
							case 5:
								g = "U32";
								break;
							case 6:
							default:
								g = "F32";
								break;
							case 7: g = "F64";
						}
						return g;
					},
					isValidPixelValue: function(A, g) {
						if (null == g) return !1;
						var I;
						switch (A) {
							case 0:
								I = g >= -128 && g <= 127;
								break;
							case 1:
								I = g >= 0 && g <= 255;
								break;
							case 2:
								I = g >= -32768 && g <= 32767;
								break;
							case 3:
								I = g >= 0 && g <= 65536;
								break;
							case 4:
								I = g >= -2147483648 && g <= 2147483647;
								break;
							case 5:
								I = g >= 0 && g <= 4294967296;
								break;
							case 6:
								I = g >= -34027999387901484e22 && g <= 34027999387901484e22;
								break;
							case 7:
								I = g >= -17976931348623157e292 && g <= 17976931348623157e292;
								break;
							default: I = !1;
						}
						return I;
					},
					getDataTypeSize: function(A) {
						var g = 0;
						switch (A) {
							case 0:
							case 1:
								g = 1;
								break;
							case 2:
							case 3:
								g = 2;
								break;
							case 4:
							case 5:
							case 6:
								g = 4;
								break;
							case 7:
								g = 8;
								break;
							default: g = A;
						}
						return g;
					},
					getDataTypeUsed: function(A, g) {
						var I = A;
						switch (A) {
							case 2:
							case 4:
								I = A - g;
								break;
							case 3:
							case 5:
								I = A - 2 * g;
								break;
							case 6:
								I = 0 === g ? A : 1 === g ? 2 : 1;
								break;
							case 7:
								I = 0 === g ? A : A - 2 * g + 1;
								break;
							default: I = A;
						}
						return I;
					},
					getOnePixel: function(A, g, I, t) {
						var i = 0;
						switch (I) {
							case 0:
								i = t.getInt8(g);
								break;
							case 1:
								i = t.getUint8(g);
								break;
							case 2:
								i = t.getInt16(g, !0);
								break;
							case 3:
								i = t.getUint16(g, !0);
								break;
							case 4:
								i = t.getInt32(g, !0);
								break;
							case 5:
								i = t.getUInt32(g, !0);
								break;
							case 6:
								i = t.getFloat32(g, !0);
								break;
							case 7:
								i = t.getFloat64(g, !0);
								break;
							default: throw "the decoder does not understand this pixel type";
						}
						return i;
					},
					swapDimensionOrder: function(A, g, I, t, i) {
						var B = 0, C = 0, e = 0, Q = 0, a = A;
						if (I > 1) if (a = new t(g * I), i) for (B = 0; B < g; B++) for (Q = B, e = 0; e < I; e++, Q += g) a[Q] = A[C++];
						else for (B = 0; B < g; B++) for (Q = B, e = 0; e < I; e++, Q += g) a[C++] = A[Q];
						return a;
					}
				}, t = function(A, g, I) {
					this.val = A, this.left = g, this.right = I;
				};
				return {
					decode: function(A, g) {
						var t = (g = g || {}).noDataValue, i = 0, B = {};
						if (B.ptr = g.inputOffset || 0, B.pixels = {}, I.readHeaderInfo(A, B)) {
							var C = B.headerInfo, e = C.fileVersion, Q = I.getDataTypeArray(C.imageType);
							if (e > 5) throw "unsupported lerc version 2." + e;
							I.readMask(A, B), C.numValidPixel === C.width * C.height || B.pixels.resultMask || (B.pixels.resultMask = g.maskData);
							var a = C.width * C.height;
							B.pixels.resultPixels = new Q(a * C.numDims), B.counter = {
								onesweep: 0,
								uncompressed: 0,
								lut: 0,
								bitstuffer: 0,
								constant: 0,
								constantoffset: 0
							};
							var s, E = !g.returnPixelInterleavedDims;
							if (0 !== C.numValidPixel) if (C.zMax === C.zMin) I.constructConstantSurface(B, E);
							else if (e >= 4 && I.checkMinMaxRanges(A, B)) I.constructConstantSurface(B, E);
							else {
								var o = new DataView(A, B.ptr, 2), r = o.getUint8(0);
								if (B.ptr++, r) I.readDataOneSweep(A, B, Q, E);
								else if (e > 1 && C.imageType <= 1 && Math.abs(C.maxZError - .5) < 1e-5) {
									var n = o.getUint8(1);
									if (B.ptr++, B.encodeMode = n, n > 2 || e < 4 && n > 1) throw "Invalid Huffman flag " + n;
									n ? I.readHuffman(A, B, Q, E) : I.readTiles(A, B, Q, E);
								} else I.readTiles(A, B, Q, E);
							}
							B.eofOffset = B.ptr, g.inputOffset ? (s = B.headerInfo.blobSize + g.inputOffset - B.ptr, Math.abs(s) >= 1 && (B.eofOffset = g.inputOffset + B.headerInfo.blobSize)) : (s = B.headerInfo.blobSize - B.ptr, Math.abs(s) >= 1 && (B.eofOffset = B.headerInfo.blobSize));
							var h = {
								width: C.width,
								height: C.height,
								pixelData: B.pixels.resultPixels,
								minValue: C.zMin,
								maxValue: C.zMax,
								validPixelCount: C.numValidPixel,
								dimCount: C.numDims,
								dimStats: {
									minValues: C.minValues,
									maxValues: C.maxValues
								},
								maskData: B.pixels.resultMask
							};
							if (B.pixels.resultMask && I.isValidPixelValue(C.imageType, t)) {
								var l = B.pixels.resultMask;
								for (i = 0; i < a; i++) l[i] || (h.pixelData[i] = t);
								h.noDataValue = t;
							}
							return B.noDataValue = t, g.returnFileInfo && (h.fileInfo = I.formatFileInfo(B)), h;
						}
					},
					getBandCount: function(A) {
						for (var g = 0, t = 0, i = {
							ptr: 0,
							pixels: {}
						}; t < A.byteLength - 58;) I.readHeaderInfo(A, i), t += i.headerInfo.blobSize, g++, i.ptr = t;
						return g;
					}
				};
			}(), B = (A = /* @__PURE__ */ new ArrayBuffer(4), I = new Uint8Array(A), new Uint32Array(A)[0] = 1, 1 === I[0]), C = { decode: function(A, g) {
				if (!B) throw "Big endian system is not supported.";
				var I, C, e = (g = g || {}).inputOffset || 0, Q = new Uint8Array(A, e, 10), a = String.fromCharCode.apply(null, Q);
				if ("CntZImage" === a.trim()) I = t, C = 1;
				else {
					if ("Lerc2" !== a.substring(0, 5)) throw "Unexpected file identifier string: " + a;
					I = i, C = 2;
				}
				for (var s, E, o, r, n, h, l = 0, c = A.byteLength - 10, w = [], D = {
					width: 0,
					height: 0,
					pixels: [],
					pixelType: g.pixelType,
					mask: null,
					statistics: []
				}, d = 0; e < c;) {
					var y = I.decode(A, {
						inputOffset: e,
						encodedMaskData: s,
						maskData: o,
						returnMask: 0 === l,
						returnEncodedMask: 0 === l,
						returnFileInfo: !0,
						returnPixelInterleavedDims: g.returnPixelInterleavedDims,
						pixelType: g.pixelType || null,
						noDataValue: g.noDataValue || null
					});
					e = y.fileInfo.eofOffset, o = y.maskData, 0 === l && (s = y.encodedMaskData, D.width = y.width, D.height = y.height, D.dimCount = y.dimCount || 1, D.pixelType = y.pixelType || y.fileInfo.pixelType, D.mask = o), C > 1 && (o && w.push(o), y.fileInfo.mask && y.fileInfo.mask.numBytes > 0 && d++), l++, D.pixels.push(y.pixelData), D.statistics.push({
						minValue: y.minValue,
						maxValue: y.maxValue,
						noDataValue: y.noDataValue,
						dimStats: y.dimStats
					});
				}
				if (C > 1 && d > 1) {
					for (h = D.width * D.height, D.bandMasks = w, (o = new Uint8Array(h)).set(w[0]), r = 1; r < w.length; r++) for (E = w[r], n = 0; n < h; n++) o[n] = o[n] & E[n];
					D.maskData = o;
				}
				return D;
			} };
			"function" == typeof define && define.amd ? define([], function() {
				return C;
			}) : void 0 !== g && g.exports ? g.exports = C : this.Lerc = C;
		})();
	}), fB = C(() => {
		AB = { env: { emscripten_notify_memory_growth: (A) => {
			$i = new Uint8Array(Xi.exports.memory.buffer);
		} } }, gB = class {
			init() {
				return Wi || (Wi = "undefined" != typeof fetch ? fetch(`data:application/wasm;base64,${IB}`).then((A) => A.arrayBuffer()).then((A) => WebAssembly.instantiate(A, AB)).then(this._init) : WebAssembly.instantiate(Buffer.from(IB, "base64"), AB).then(this._init));
			}
			_init(A) {
				Xi = A.instance, AB.env.emscripten_notify_memory_growth(0);
			}
			decode(A, g = 0) {
				if (!Xi) throw new Error("ZSTDDecoder: Await .init() before decoding.");
				const I = A.byteLength, t = Xi.exports.malloc(I);
				$i.set(A, t), g = g || Number(Xi.exports.ZSTD_findDecompressedSize(t, I));
				const i = Xi.exports.malloc(g), B = Xi.exports.ZSTD_decompress(i, g, t, I), C = $i.slice(i, i + B);
				return Xi.exports.free(t), Xi.exports.free(i), C;
			}
		}, IB = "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AikACDcACCAHIDo3AAAgEUEZSA0BIARBGGohBANAIAIpABAhOiAEIAIpABg3AAggBCA6NwAAIAIpACAhOiAEIAIpACg3ABggBCA6NwAQIAJBIGohAiAEQSBqIgQgCkkNAAsMAQsCQAJAIAUoAswCIhEgBUHgAWogJUEHcUEMbGoiDygCACICaiIHIBxLDQAgCSAPKAIEIgogAmoiBmogG0sNACAGQSBqIBQgCWtNDQELIAUgDygCCDYCoAEgBSAPKQIANwOYASAJIBQgBUGYAWogBUHMAmogHCALIBcgIhAgIQYMAQsgAiAJaiEEIA8oAgghFSARKQAAITogCSARKQAINwAIIAkgOjcAAAJAIAJBEUkNACARKQAQITogCSARKQAYNwAYIAkgOjcAECACQRBrQRFIDQAgEUEQaiECIAlBIGohEgNAIAIpABAhOiASIAIpABg3AAggEiA6NwAAIAIpACAhOiASIAIpACg3ABggEiA6NwAQIAJBIGohAiASQSBqIhIgBEkNAAsLIAQgFWshAiAFIAc2AswCIAQgC2sgFUkEQCAVIAQgF2tLDQwgIiAiIAIgC2siD2oiByAKak8EQCAKRQ0CIAQgByAK/AoAAAwCC0EAIA9rIgIEQCAEIAcgAvwKAAALIAogD2ohCiAEIA9rIQQgCyECCyAVQRBPBEAgAikAACE6IAQgAikACDcACCAEIDo3AAAgCkERSA0BIAQgCmohByAEQRBqIQQDQCACKQAQITogBCACKQAYNwAIIAQgOjcAACACKQAgITogBCACKQAoNwAYIAQgOjcAECACQSBqIQIgBEEgaiIEIAdJDQALDAELAkAgFUEHTQRAIAQgAi0AADoAACAEIAItAAE6AAEgBCACLQACOgACIAQgAi0AAzoAAyAEIAIgFUECdCIHQeAaaigCAGoiAigAADYABCACIAdBgBtqKAIAayECDAELIAQgAikAADcAAAsgCkEJSQ0AIAQgCmohDyAEQQhqIgcgAkEIaiICa0EPTARAA0AgByACKQAANwAAIAJBCGohAiAHQQhqIgcgD0kNAAwCCwALIAIpAAAhOiAHIAIpAAg3AAggByA6NwAAIApBGUgNACAEQRhqIQQDQCACKQAQITogBCACKQAYNwAIIAQgOjcAACACKQAgITogBCACKQAoNwAYIAQgOjcAECACQSBqIQIgBEEgaiIEIA9JDQALCyAGQYh/SwRAIAYhAwwLCyAFQeABaiAlQQdxQQxsaiICIA02AgggAiAMNgIEIAIgEDYCAAsgBiAJaiEJICVBAWohJSAQIC1qIAxqIS0MAQsLIAUoArABIAUoArQBRw0HIAUoAqwBQSBHDQcgDiAoayEQA0ACQCAOIBBMBEBBACECA0AgAkEDRg0CIDIgAkECdCIDaiADICZqKAIANgIAIAJBAWohAgwACwALIAVB4AFqIBBBB3FBDGxqIQoCfwJAIAgoAoTsAUECRgRAIAUoAswCIg8gCigCACIEaiIHIAgoAoDsASICSwRAIAIgD0cEQCACIA9rIgIgFCAJa0sNCyAJIA8gAhAfIAogBCACayIENgIAIAIgCWohCQsgBSAWNgLMAiAIQQA2AoTsAQJAAkACQCAEQYCABEoNACAJIAooAgQiDSAEaiIGaiAbSw0AIAZBIGogFCAJa00NAQsgBSAKKAIINgJQIAUgCikCADcDSCAJIBQgBUHIAGogBUHMAmogGSALIBcgIhAgIQYMAQsgBCAWaiEHIAQgCWohDCAKKAIIIQogFikAACE6IAkgFikACDcACCAJIDo3AAACQCAEQRFJDQAgHikAACE6IAkgHikACDcAGCAJIDo3ABAgBEEQa0ERSA0AIAlBIGohAiAeIQQDQCAEKQAQITogAiAEKQAYNwAIIAIgOjcAACAEKQAgITogAiAEKQAoNwAYIAIgOjcAECAEQSBqIQQgAkEgaiICIAxJDQALCyAMIAprIQIgBSAHNgLMAiAMIAtrIApJBEAgCiAMIBdrSw0PICIgIiACIAtrIgdqIgQgDWpPBEAgDUUNAiAMIAQgDfwKAAAMAgtBACAHayICBEAgDCAEIAL8CgAACyAHIA1qIQ0gDCAHayEMIAshAgsgCkEQTwRAIAIpAAAhOiAMIAIpAAg3AAggDCA6NwAAIA1BEUgNASAMIA1qIQcgDEEQaiEEA0AgAikAECE6IAQgAikAGDcACCAEIDo3AAAgAikAICE6IAQgAikAKDcAGCAEIDo3ABAgAkEgaiECIARBIGoiBCAHSQ0ACwwBCwJAIApBB00EQCAMIAItAAA6AAAgDCACLQABOgABIAwgAi0AAjoAAiAMIAItAAM6AAMgDCACIApBAnQiBEHgGmooAgBqIgIoAAA2AAQgAiAEQYAbaigCAGshAgwBCyAMIAIpAAA3AAALIA1BCUkNACAMIA1qIQcgDEEIaiIEIAJBCGoiAmtBD0wEQANAIAQgAikAADcAACACQQhqIQIgBEEIaiIEIAdJDQAMAgsACyACKQAAITogBCACKQAINwAIIAQgOjcAACANQRlIDQAgDEEYaiEEA0AgAikAECE6IAQgAikAGDcACCAEIDo3AAAgAikAICE6IAQgAikAKDcAGCAEIDo3ABAgAkEgaiECIARBIGoiBCAHSQ0ACwsgBkGJf08EQCAGIQMMDgsgGSEcIAYgCWoMAwsgB0EgayECAkACQCAHIBxLDQAgCSAKKAIEIhIgBGoiDGogAksNACAMQSBqIBQgCWtNDQELIAUgCigCCDYCYCAFIAopAgA3A1ggCSAUIAIgBUHYAGogBUHMAmogHCALIBcgIhAhIQwMAgsgBCAJaiEGIAooAgghCiAPKQAAITogCSAPKQAINwAIIAkgOjcAAAJAIARBEUkNACAPKQAQITogCSAPKQAYNwAYIAkgOjcAECAEQRBrQRFIDQAgD0EQaiECIAlBIGohBANAIAIpABAhOiAEIAIpABg3AAggBCA6NwAAIAIpACAhOiAEIAIpACg3ABggBCA6NwAQIAJBIGohAiAEQSBqIgQgBkkNAAsLIAYgCmshAiAFIAc2AswCIAYgC2sgCkkEQCAKIAYgF2tLDQ0gIiAiIAIgC2siB2oiBCASak8EQCASRQ0DIAYgBCAS/AoAAAwDC0EAIAdrIgIEQCAGIAQgAvwKAAALIAcgEmohEiAGIAdrIQYgCyECCyAKQRBPBEAgAikAACE6IAYgAikACDcACCAGIDo3AAAgEkERSA0CIAYgEmohByAGQRBqIQQDQCACKQAQITogBCACKQAYNwAIIAQgOjcAACACKQAgITogBCACKQAoNwAYIAQgOjcAECACQSBqIQIgBEEgaiIEIAdJDQALDAILAkAgCkEHTQRAIAYgAi0AADoAACAGIAItAAE6AAEgBiACLQACOgACIAYgAi0AAzoAAyAGIAIgCkECdCIEQeAaaigCAGoiAigAADYABCACIARBgBtqKAIAayECDAELIAYgAikAADcAAAsgEkEJSQ0BIAYgEmohByAGQQhqIgQgAkEIaiICa0EPTARAA0AgBCACKQAANwAAIAJBCGohAiAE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";
	}), SB = Q({
		default: () => BB,
		zstd: () => iB
	}), uB = C(() => {
		lB(), tB = a(yB(), 1), fB(), VA(), JA(), iB = new gB(), BB = class extends qA {
			decodeBlock(A) {
				const g = this.parameters.LercParameters?.[YA.AddCompression];
				let I = A;
				switch (g) {
					case KA.None: break;
					case KA.Deflate:
						I = Li(new Uint8Array(I)).buffer;
						break;
					case KA.Zstandard:
						I = iB.decode(new Uint8Array(I)).buffer;
						break;
					default: throw new Error(`Unsupported LERC additional compression method identifier: ${g}`);
				}
				return tB.default.decode(I, { returnPixelInterleavedDims: 1 === this.parameters.planarConfiguration }).pixels[0].buffer;
			}
		};
	}), GB = C(() => {
		sB = { env: { emscripten_notify_memory_growth: (A) => {
			QB = new Uint8Array(eB.exports.memory.buffer), aB = new DataView(QB.buffer);
		} } }, EB = class {
			init() {
				return CB || (CB = "undefined" != typeof fetch ? fetch(`data:application/wasm;base64,${oB}`).then((A) => A.arrayBuffer()).then((A) => WebAssembly.instantiate(A, sB)).then(this._init) : WebAssembly.instantiate(Buffer.from(oB, "base64"), sB).then(this._init));
			}
			_init(A) {
				eB = A.instance, sB.env.emscripten_notify_memory_growth(0);
			}
			decode(A, g = 0) {
				if (!eB) throw new Error("ZSTDDecoder: Await .init() before decoding.");
				const I = A.byteLength, t = eB.exports.malloc(I);
				if (QB.set(A, t), 0 === g && (g = Number(eB.exports.ZSTD_findDecompressedSize(t, I))), -1 === g) {
					eB.exports.free(t);
					const g = [];
					for (const t of this.decodeStreaming([A])) g.push(t);
					if (1 === g.length) return g[0];
					const I = g.reduce((A, g) => A + g.byteLength, 0), i = new Uint8Array(I);
					let B = 0;
					for (const A of g) i.set(A, B), B += A.byteLength;
					return i;
				}
				const i = eB.exports.malloc(g), B = eB.exports.ZSTD_decompress(i, g, t, I), C = QB.slice(i, i + B);
				return eB.exports.free(t), eB.exports.free(i), C;
			}
			*decodeStreaming(A) {
				if (!eB) throw new Error("ZSTDDecoder: Await .init() before decoding.");
				const g = eB.exports.ZSTD_DStreamInSize(), I = eB.exports.malloc(g), t = eB.exports.ZSTD_DStreamOutSize(), i = eB.exports.malloc(t), B = eB.exports.ZSTD_createDCtx(), C = eB.exports.malloc(12), e = eB.exports.malloc(12);
				let Q = 0;
				for (const a of A) {
					const A = eB.exports.malloc(a.byteLength);
					for (QB.set(a, A), aB.setInt32(C, A, !0), aB.setInt32(C + 4, a.byteLength, !0), aB.setInt32(C + 4 + 4, 0, !0); aB.getUint32(C + 4 + 4, !0) < aB.getUint32(C + 4, !0);) {
						aB.setInt32(e, i, !0), aB.setInt32(e + 4, t, !0), aB.setInt32(e + 4 + 4, 0, !0), Q = eB.exports.ZSTD_decompressStream(B, e, C);
						const A = aB.getUint32(e + 4 + 4, !0);
						yield QB.slice(i, i + A);
					}
					eB.exports.free(A);
				}
				if (eB.exports.ZSTD_freeDCtx(B), eB.exports.free(I), eB.exports.free(i), eB.exports.free(C), eB.exports.free(e), 0 !== Q) throw new Error("Incomplete stream, more data expected.");
			}
		}, oB = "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QQhyIQBBACEDA0AgACADTQ0DIANBQGshAwwACwALQWwhCiAOIA5B/ABqIA5B+ABqIAUgBhAGIgJBiH9LDQEgDigCeCIDIARLDQEgACAOIA4oAnwgByAIIAMgDRAlIAEgADYCACACIQoMAQtBbCEKCyAOQYABaiQAIAoLcAEEfyAAQgA3AgAgAgRAIAFBCmohBiABKAIEIQRBACECQQAhAQNAIAEgBHZFBEAgAiAGIAFBA3RqLQAAIgUgAiAFSxshAiABQQFqIQEgAyAFQRZLaiEDDAELCyAAIAI2AgQgACADQQggBGt0NgIACwuuAQEEfyABIAIoAgQiAyABKAIEaiIENgIEIAAgA0ECdEGwGWooAgAgASgCAEEAIARrdnE2AgACQCAEQSFPBEAgAUGwGjYCCAwBCyABKAIIIgMgASgCEE8EQCABEAwMAQsgAyABKAIMIgVGDQAgASADIAMgBWsgBEEDdiIGIAMgBmsgBUkbIgNrIgU2AgggASAEIANBA3RrNgIEIAEgBSgAADYCAAsgACACQQhqNgIEC40CAgN/AX4gACACaiEEAkACQCACQQhOBEAgACABayICQXlIDQELA0AgACAETw0CIAAgAS0AADoAACAAQQFqIQAgAUEBaiEBDAALAAsCQAJAIAJBb0sNACAAIARBIGsiAksNACABKQAAIQYgACABKQAINwAIIAAgBjcAACACIABrIgVBEU4EQCAAQRBqIQAgASEDA0AgAykAECEGIAAgAykAGDcACCAAIAY3AAAgAykAICEGIAAgAykAKDcAGCAAIAY3ABAgA0EgaiEDIABBIGoiACACSQ0ACwsgASAFaiEBDAELIAAhAgsDQCACIARPDQEgAiABLQAAOgAAIAJBAWohAiABQQFqIQEMAAsACwvfAQEGf0G6fyEKAkAgAigCBCIIIAIoAgAiCWoiDSABIABrSw0AQWwhCiAJIAQgAygCACILa0sNACAAIAlqIgQgAigCCCIMayECIAAgAUEgayIBIAsgCUEAEDMgAyAJIAtqNgIAAkACQCAEIAVrIAxPBEAgAiEFDAELIAwgBCAGa0sNAiAHIAcgAiAFayIDaiICIAhqTwRAIAhFDQIgBCACIAj8CgAADAILQQAgA2siAARAIAQgAiAA/AoAAAsgAyAIaiEIIAQgA2shBAsgBCABIAUgCEEBEDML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";
	}), NB = Q({
		default: () => nB,
		zstd: () => rB
	}), kB = C(() => {
		GB(), VA(), rB = new EB(), nB = class extends qA {
			decodeBlock(A) {
				return rB.decode(new Uint8Array(A)).buffer;
			}
		};
	}), FB = Q({ default: () => hB }), MB = C(() => {
		VA(), hB = class extends qA {
			constructor(A) {
				if (super(A), "undefined" == typeof createImageBitmap) throw new Error("Cannot decode WebImage as `createImageBitmap` is not available");
				if ("undefined" == typeof document && "undefined" == typeof OffscreenCanvas) throw new Error("Cannot decode WebImage as neither `document` nor `OffscreenCanvas` is not available");
			}
			async decodeBlock(A) {
				const g = new Blob([A]), I = await createImageBitmap(g);
				let t;
				"undefined" != typeof document ? (t = document.createElement("canvas"), t.width = I.width, t.height = I.height) : t = new OffscreenCanvas(I.width, I.height);
				const i = t.getContext("2d");
				i.drawImage(I, 0, 0);
				const B = i.getImageData(0, 0, I.width, I.height).data, C = this.parameters.samplesPerPixel || 4;
				if (4 === C) return B.buffer;
				if (3 === C) {
					const A = new Uint8ClampedArray(I.width * I.height * 3);
					for (let g = 0, I = 0; g < A.length; g += 3, I += 4) A[g] = B[I], A[g + 1] = B[I + 1], A[g + 2] = B[I + 2];
					return A.buffer;
				}
				throw new Error(`Unsupported SamplesPerPixel value: ${C}`);
			}
		};
	});
	const RB = /* @__PURE__ */ new Map();
	async function UB(A) {
		const g = !A.hasTag("StripOffsets");
		return {
			tileWidth: g ? await A.loadValue("TileWidth") : await A.loadValue("ImageWidth"),
			tileHeight: g ? await A.loadValue("TileLength") : await A.loadValue("RowsPerStrip") || await A.loadValue("ImageLength"),
			planarConfiguration: await A.loadValue("PlanarConfiguration"),
			bitsPerSample: await A.loadValue("BitsPerSample"),
			predictor: await A.loadValue("Predictor") || 1
		};
	}
	function LB(A, g, I = UB, t = !0) {
		Array.isArray(A) || (A = [A]), A.forEach((A) => {
			RB.set(A, {
				importFn: g,
				decoderParameterFn: I,
				preferWorker: t
			});
		});
	}
	async function pB(A, g) {
		if (!RB.has(A)) throw new Error(`Unknown compression method identifier: ${A}`);
		const { importFn: I } = RB.get(A);
		return new (await (I()))(g);
	}
	const mB = [
		{
			cases: [void 0, 1],
			importFn: () => Promise.resolve().then(() => (XA(), WA)).then((A) => A.default),
			preferWorker: !1
		},
		{
			cases: 5,
			importFn: () => Promise.resolve().then(() => (og(), $A)).then((A) => A.default)
		},
		{
			cases: 6,
			importFn: () => {
				throw new Error("old style JPEG compression is not supported.");
			}
		},
		{
			cases: 7,
			importFn: () => Promise.resolve().then(() => (pi(), rg)).then((A) => A.default),
			decoderParameterFn: async (A) => ({
				...await UB(A),
				JPEGTables: await A.loadValue("JPEGTables")
			})
		},
		{
			cases: [8, 32946],
			importFn: () => Promise.resolve().then(() => (wB(), cB)).then((A) => A.default)
		},
		{
			cases: 32773,
			importFn: () => Promise.resolve().then(() => (dB(), DB)).then((A) => A.default)
		},
		{
			cases: 34887,
			importFn: () => Promise.resolve().then(() => (uB(), SB)).then(async (A) => (await A.zstd.init(), A)).then((A) => A.default),
			decoderParameterFn: async (A) => ({
				...await UB(A),
				LercParameters: await A.loadValue("LercParameters")
			})
		},
		{
			cases: 5e4,
			importFn: () => Promise.resolve().then(() => (kB(), NB)).then(async (A) => (await A.zstd.init(), A)).then((A) => A.default)
		},
		{
			cases: 50001,
			importFn: () => Promise.resolve().then(() => (MB(), FB)).then((A) => A.default),
			decoderParameterFn: async (A) => ({
				...await UB(A),
				samplesPerPixel: Number(await A.loadValue("SamplesPerPixel")) || 4
			}),
			preferWorker: !1
		}
	];
	for (const Ws of mB) {
		const { cases: A, importFn: g, decoderParameterFn: I, preferWorker: t } = Ws;
		LB(A, g, I, t);
	}
	function YB(A, g, I, t = 1) {
		return new (Object.getPrototypeOf(A)).constructor(g * I * t);
	}
	function KB(A, g, I) {
		return (1 - I) * A + I * g;
	}
	function bB(A, g, I) {
		let t = 0;
		for (let i = g; i < I; ++i) t += A[i];
		return t;
	}
	function _B(A, g, I) {
		let t;
		switch (A) {
			case 1:
				g <= 8 ? t = Uint8Array : g <= 16 ? t = Uint16Array : g <= 32 && (t = Uint32Array);
				break;
			case 2:
				8 === g ? t = Int8Array : 16 === g ? t = Int16Array : 32 === g && (t = Int32Array);
				break;
			case 3: switch (g) {
				case 16:
				case 32:
					t = Float32Array;
					break;
				case 64: t = Float64Array;
			}
		}
		if (t) {
			if ("number" == typeof I) return new t(I);
			if (I instanceof ArrayBuffer) return new t(I);
		}
		throw Error("Unsupported data format/bitsPerSample");
	}
	JA();
	var JB = class {
		constructor(A, g, I, t) {
			this.fileDirectory = A, this.littleEndian = g, this.tiles = I ? [] : null, this.isTiled = !A.hasTag("StripOffsets");
			const i = A.getValue("PlanarConfiguration") ?? 1;
			if (1 !== i && 2 !== i) throw new Error("Invalid planar configuration.");
			this.planarConfiguration = i, this.source = t;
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
			const g = this.fileDirectory.getValue("BitsPerSample") || [];
			for (let I = 0; I < g.length; ++I) A += this.getSampleByteSize(I);
			return A;
		}
		getSampleByteSize(A) {
			const g = this.fileDirectory.getValue("BitsPerSample") || [];
			if (A >= g.length) throw new RangeError(`Sample index ${A} is out of range.`);
			return Math.ceil(g[A] / 8);
		}
		getReaderForSample(A) {
			const g = this.fileDirectory.getValue("SampleFormat"), I = g ? g[A] : 1, t = (this.fileDirectory.getValue("BitsPerSample") || [])[A];
			switch (I) {
				case 1:
					if (t <= 8) return DataView.prototype.getUint8;
					if (t <= 16) return DataView.prototype.getUint16;
					if (t <= 32) return DataView.prototype.getUint32;
					break;
				case 2:
					if (t <= 8) return DataView.prototype.getInt8;
					if (t <= 16) return DataView.prototype.getInt16;
					if (t <= 32) return DataView.prototype.getInt32;
					break;
				case 3: switch (t) {
					case 16: return function(A, g) {
						return dA(this, A, g);
					};
					case 32: return DataView.prototype.getFloat32;
					case 64: return DataView.prototype.getFloat64;
				}
			}
			throw Error("Unsupported data format/bitsPerSample");
		}
		getSampleFormat(A = 0) {
			const g = this.fileDirectory.getValue("SampleFormat");
			return g ? g[A] : 1;
		}
		getBitsPerSample(A = 0) {
			const g = this.fileDirectory.getValue("BitsPerSample");
			return g ? g[A] : 0;
		}
		getArrayForSample(A, g) {
			return _B(this.getSampleFormat(A), this.getBitsPerSample(A), g);
		}
		async getTileOrStrip(A, g, I, t, i) {
			const B = Math.ceil(this.getWidth() / this.getTileWidth()), C = Math.ceil(this.getHeight() / this.getTileHeight());
			let e;
			const { tiles: Q } = this;
			if (1 === this.planarConfiguration ? e = g * B + A : 2 === this.planarConfiguration && (e = I * B * C + g * B + A), void 0 === e) throw new Error("Could not determine tile or strip index.");
			let a, s;
			if (this.isTiled ? (a = Number(await this.fileDirectory.loadValueIndexed("TileOffsets", e)), s = Number(await this.fileDirectory.loadValueIndexed("TileByteCounts", e))) : (a = Number(await this.fileDirectory.loadValueIndexed("StripOffsets", e)), s = Number(await this.fileDirectory.loadValueIndexed("StripByteCounts", e))), 0 === s) {
				const t = this.getBlockHeight(g) * this.getTileWidth(), i = 2 === this.planarConfiguration ? this.getSampleByteSize(I) : this.getBytesPerPixel(), B = new ArrayBuffer(t * i);
				return this.getArrayForSample(I, B).fill(this.getGDALNoData() || 0), {
					x: A,
					y: g,
					sample: I,
					data: B
				};
			}
			const E = (await this.source.fetch([{
				offset: a,
				length: s
			}], i))[0];
			let o;
			return null !== Q && Q[e] ? o = Q[e] : (o = (async () => {
				let A = await t.decode(E);
				const I = this.getSampleFormat(), i = this.getBitsPerSample();
				return function(A, g) {
					return (1 !== A && 2 !== A || !(g <= 32) || g % 8 != 0) && (3 !== A || 16 !== g && 32 !== g && 64 !== g);
				}(I, i) && (A = function(A, g, I, t, i, B, C) {
					const e = new DataView(A), Q = 2 === I ? 1 : t, a = _B(g, i, 2 === I ? C * B : C * B * t), s = parseInt("1".repeat(i), 2);
					if (1 === g) {
						let A;
						A = 1 === I ? t * i : i;
						let g = B * A;
						7 & g && (g = g + 7 & -8);
						for (let I = 0; I < C; ++I) {
							const A = I * g;
							for (let g = 0; g < B; ++g) {
								const t = A + g * Q * i;
								for (let A = 0; A < Q; ++A) {
									const C = t + A * i, E = (I * B + g) * Q + A, o = Math.floor(C / 8), r = C % 8;
									a[E] = r + i <= 8 ? e.getUint8(o) >> 8 - i - r & s : r + i <= 16 ? e.getUint16(o) >> 16 - i - r & s : r + i <= 24 ? (e.getUint16(o) << 8 | e.getUint8(o + 2)) >> 24 - i - r & s : e.getUint32(o) >> 32 - i - r & s;
								}
							}
						}
					}
					return a.buffer;
				}(A, I, this.planarConfiguration, this.getSamplesPerPixel(), i, this.getTileWidth(), this.getBlockHeight(g))), A;
			})(), null !== Q && (Q[e] = o)), {
				x: A,
				y: g,
				sample: I,
				data: await o
			};
		}
		async _readRaster(A, g, I, t, i, B, C, e, Q) {
			const a = this.getTileWidth(), s = this.getTileHeight(), E = this.getWidth(), o = this.getHeight(), r = Math.max(Math.floor(A[0] / a), 0), n = Math.min(Math.ceil(A[2] / a), Math.ceil(E / a)), h = Math.max(Math.floor(A[1] / s), 0), l = Math.min(Math.ceil(A[3] / s), Math.ceil(o / s)), c = A[2] - A[0];
			let w = this.getBytesPerPixel();
			const D = [], d = [];
			for (let u = 0; u < g.length; ++u) {
				if (1 === this.planarConfiguration) {
					const A = await this.fileDirectory.loadValue("BitsPerSample");
					if ("object" != typeof A) throw new Error("Expected BitsPerSample to be an array or typed array.");
					D.push(bB(A, 0, g[u]) / 8);
				} else D.push(0);
				d.push(this.getReaderForSample(g[u]));
			}
			const y = [], { littleEndian: f } = this;
			for (let u = h; u < l; ++u) for (let B = r; B < n; ++B) {
				let C;
				1 === this.planarConfiguration && (C = this.getTileOrStrip(B, u, 0, i, Q));
				for (let e = 0; e < g.length; ++e) {
					const r = e, n = g[e];
					if (2 === this.planarConfiguration && (w = this.getSampleByteSize(n), C = this.getTileOrStrip(B, u, n, i, Q)), !C) throw new Error("Could not get tile or strip data.");
					const h = C.then((i) => {
						const B = i.data, C = new DataView(B), e = this.getBlockHeight(i.y), Q = i.y * s, n = i.x * a, h = Q + e, l = (i.x + 1) * a, y = d[r], S = Math.min(e, e - (h - A[3]), o - Q), u = Math.min(a, a - (l - A[2]), E - n);
						for (let s = Math.max(0, A[1] - Q); s < S; ++s) for (let i = Math.max(0, A[0] - n); i < u; ++i) {
							const B = (s * a + i) * w, e = y.call(C, B + D[r], f);
							let E;
							t ? (E = (s + Q - A[1]) * c * g.length + (i + n - A[0]) * g.length + r, I[E] = e) : (E = (s + Q - A[1]) * c + i + n - A[0], I[r][E] = e);
						}
					});
					y.push(h);
				}
			}
			if (await Promise.all(y), B && A[2] - A[0] !== B || C && A[3] - A[1] !== C) {
				let i;
				i = t ? function(A, g, I, t, i, B, C = "nearest") {
					switch (C.toLowerCase()) {
						case "nearest": return function(A, g, I, t, i, B) {
							const C = g / t, e = I / i, Q = YB(A, t, i, B);
							for (let a = 0; a < i; ++a) {
								const i = Math.min(Math.round(e * a), I - 1);
								for (let I = 0; I < t; ++I) {
									const e = Math.min(Math.round(C * I), g - 1);
									for (let C = 0; C < B; ++C) {
										const s = A[i * g * B + e * B + C];
										Q[a * t * B + I * B + C] = s;
									}
								}
							}
							return Q;
						}(A, g, I, t, i, B);
						case "bilinear":
						case "linear": return function(A, g, I, t, i, B) {
							const C = g / t, e = I / i, Q = YB(A, t, i, B);
							for (let a = 0; a < i; ++a) {
								const i = e * a, s = Math.floor(i), E = Math.min(Math.ceil(i), I - 1);
								for (let I = 0; I < t; ++I) {
									const e = C * I, o = e % 1, r = Math.floor(e), n = Math.min(Math.ceil(e), g - 1);
									for (let C = 0; C < B; ++C) {
										const e = A[s * g * B + r * B + C], h = A[s * g * B + n * B + C], l = A[E * g * B + r * B + C], c = A[E * g * B + n * B + C], w = KB(KB(e, h, o), KB(l, c, o), i % 1);
										Q[a * t * B + I * B + C] = w;
									}
								}
							}
							return Q;
						}(A, g, I, t, i, B);
						default: throw new Error(`Unsupported resampling method: '${C}'`);
					}
				}(I, A[2] - A[0], A[3] - A[1], B, C, g.length, e) : function(A, g, I, t, i, B = "nearest") {
					switch (B.toLowerCase()) {
						case "nearest": return function(A, g, I, t, i) {
							const B = g / t, C = I / i;
							return A.map((A) => {
								const e = YB(A, t, i);
								for (let Q = 0; Q < i; ++Q) {
									const i = Math.min(Math.round(C * Q), I - 1);
									for (let I = 0; I < t; ++I) {
										const C = Math.min(Math.round(B * I), g - 1), a = A[i * g + C];
										e[Q * t + I] = a;
									}
								}
								return e;
							});
						}(A, g, I, t, i);
						case "bilinear":
						case "linear": return function(A, g, I, t, i) {
							const B = g / t, C = I / i;
							return A.map((A) => {
								const e = YB(A, t, i);
								for (let Q = 0; Q < i; ++Q) {
									const i = C * Q, a = Math.floor(i), s = Math.min(Math.ceil(i), I - 1);
									for (let I = 0; I < t; ++I) {
										const C = B * I, E = C % 1, o = Math.floor(C), r = Math.min(Math.ceil(C), g - 1), n = A[a * g + o], h = A[a * g + r], l = A[s * g + o], c = A[s * g + r], w = KB(KB(n, h, E), KB(l, c, E), i % 1);
										e[Q * t + I] = w;
									}
								}
								return e;
							});
						}(A, g, I, t, i);
						default: throw new Error(`Unsupported resampling method: '${B}'`);
					}
				}(I, A[2] - A[0], A[3] - A[1], B, C, e);
				const Q = i;
				return Q.width = B ?? A[2] - A[0], Q.height = C ?? A[3] - A[1], Q;
			}
			const S = I;
			return S.width = B || A[2] - A[0], S.height = C || A[3] - A[1], S;
		}
		async readRasters(A = {}) {
			const { window: g, samples: I = [], pool: t = null, width: i, height: B, resampleMethod: C, fillValue: e, signal: Q } = A, a = "interleave" in A && A.interleave, s = g || [
				0,
				0,
				this.getWidth(),
				this.getHeight()
			];
			if (s[0] > s[2] || s[1] > s[3]) throw new Error("Invalid subsets");
			const E = (s[2] - s[0]) * (s[3] - s[1]), o = this.getSamplesPerPixel();
			if (I && I.length) {
				for (let c = 0; c < I.length; ++c) if (I[c] >= o) return Promise.reject(/* @__PURE__ */ new RangeError(`Invalid sample index '${I[c]}'.`));
			} else for (let c = 0; c < o; ++c) I.push(c);
			let r;
			if (a) {
				const { fileDirectory: A } = this, g = A.getValue("SampleFormat"), t = g ? Math.max.apply(null, Array.from(g)) : 1;
				if (1 !== t && 2 !== t && 3 !== t) throw new Error("Unsupported sample format for interleaved data. Must be 1, 2, or 3.");
				const i = A.getValue("BitsPerSample");
				if (r = _B(t, i ? Math.max.apply(null, Array.from(i)) : 8, E * I.length), e) {
					if (Array.isArray(e)) throw new Error("When reading interleaved data, fillValue must be a single number.");
					r.fill(e);
				}
			} else {
				r = [];
				for (let A = 0; A < I.length; ++A) {
					const g = this.getArrayForSample(I[A], E);
					Array.isArray(e) && A < e.length ? g.fill(e[A]) : e && !Array.isArray(e) && g.fill(e), r.push(g);
				}
			}
			const n = this.fileDirectory.getValue("Compression") || 1, h = await async function(A, g) {
				if (!RB.has(A)) throw new Error(`Unknown compression method identifier: ${A}`);
				const { decoderParameterFn: I } = RB.get(A);
				return I(g);
			}(n, this.fileDirectory), l = t ? t.bindParameters(n, h) : await pB(n, h);
			return await this._readRaster(s, I, r, a, l, i, B, C, Q);
		}
		async readRGB(A = {}) {
			const { window: g, pool: I = null, width: t, height: i, resampleMethod: B, enableAlpha: C = !1, signal: e } = A, Q = ("interleave" in A && A.interleave) ?? !1, a = g || [
				0,
				0,
				this.getWidth(),
				this.getHeight()
			];
			if (a[0] > a[2] || a[1] > a[3]) throw new Error("Invalid subsets");
			const s = this.fileDirectory.getValue("PhotometricInterpretation");
			if (s === pA.RGB) {
				let A = [
					0,
					1,
					2
				];
				const a = this.fileDirectory.getValue("ExtraSamples");
				if (a && a[0] !== mA.Unspecified && C) {
					A = [];
					const g = this.fileDirectory.getValue("BitsPerSample") || [];
					for (let I = 0; I < g.length; I += 1) A.push(I);
				}
				return this.readRasters({
					window: g,
					interleave: Q,
					samples: A,
					pool: I,
					width: t,
					height: i,
					resampleMethod: B,
					signal: e
				});
			}
			let E;
			switch (s) {
				case pA.WhiteIsZero:
				case pA.BlackIsZero:
				case pA.Palette:
					E = [0];
					break;
				case pA.CMYK:
					E = [
						0,
						1,
						2,
						3
					];
					break;
				case pA.YCbCr:
				case pA.CIELab:
					E = [
						0,
						1,
						2
					];
					break;
				default: throw new Error("Invalid or unsupported photometric interpretation.");
			}
			const o = {
				window: a,
				interleave: !0,
				samples: E,
				pool: I,
				width: t,
				height: i,
				resampleMethod: B,
				signal: e
			}, { fileDirectory: r } = this, n = await this.readRasters(o), h = 2 ** this.getBitsPerSample(0);
			let l;
			switch (s) {
				case pA.WhiteIsZero:
					l = function(A, g) {
						const { width: I, height: t } = A, i = new Uint8Array(I * t * 3);
						let B;
						for (let C = 0, e = 0; C < A.length; ++C, e += 3) B = 256 - A[C] / g * 256, i[e] = B, i[e + 1] = B, i[e + 2] = B;
						return i;
					}(n, h);
					break;
				case pA.BlackIsZero:
					l = function(A, g) {
						const { width: I, height: t } = A, i = new Uint8Array(I * t * 3);
						let B;
						for (let C = 0, e = 0; C < A.length; ++C, e += 3) B = A[C] / g * 256, i[e] = B, i[e + 1] = B, i[e + 2] = B;
						return i;
					}(n, h);
					break;
				case pA.Palette:
					l = function(A, g) {
						const { width: I, height: t } = A, i = new Uint8Array(I * t * 3), B = g.length / 3, C = g.length / 3 * 2;
						for (let e = 0, Q = 0; e < A.length; ++e, Q += 3) {
							const I = A[e];
							i[Q] = g[I] / 65536 * 256, i[Q + 1] = g[I + B] / 65536 * 256, i[Q + 2] = g[I + C] / 65536 * 256;
						}
						return i;
					}(n, await r.loadValue("ColorMap"));
					break;
				case pA.CMYK:
					l = function(A) {
						const { width: g, height: I } = A, t = new Uint8Array(g * I * 3);
						for (let i = 0, B = 0; i < A.length; i += 4, B += 3) {
							const g = A[i], I = A[i + 1], C = A[i + 2], e = A[i + 3];
							t[B] = (255 - g) / 256 * 255 * ((255 - e) / 256), t[B + 1] = (255 - I) / 256 * 255 * ((255 - e) / 256), t[B + 2] = (255 - C) / 256 * 255 * ((255 - e) / 256);
						}
						return t;
					}(n);
					break;
				case pA.YCbCr:
					l = function(A) {
						const { width: g, height: I } = A, t = new Uint8ClampedArray(g * I * 3);
						for (let i = 0, B = 0; i < A.length; i += 3, B += 3) {
							const g = A[i], I = A[i + 1], C = A[i + 2];
							t[B] = g + 1.402 * (C - 128), t[B + 1] = g - .34414 * (I - 128) - .71414 * (C - 128), t[B + 2] = g + 1.772 * (I - 128);
						}
						return t;
					}(n);
					break;
				case pA.CIELab:
					l = function(A) {
						const { width: g, height: I } = A, t = new Uint8Array(g * I * 3);
						for (let i = 0, B = 0; i < A.length; i += 3, B += 3) {
							let g, I, C, e = (A[i + 0] + 16) / 116, Q = (A[i + 1] << 24 >> 24) / 500 + e, a = e - (A[i + 2] << 24 >> 24) / 200;
							Q = .95047 * (Q * Q * Q > .008856 ? Q * Q * Q : (Q - 16 / 116) / 7.787), e = 1 * (e * e * e > .008856 ? e * e * e : (e - 16 / 116) / 7.787), a = 1.08883 * (a * a * a > .008856 ? a * a * a : (a - 16 / 116) / 7.787), g = 3.2406 * Q + -1.5372 * e + -.4986 * a, I = -.9689 * Q + 1.8758 * e + .0415 * a, C = .0557 * Q + -.204 * e + 1.057 * a, g = g > .0031308 ? 1.055 * g ** (1 / 2.4) - .055 : 12.92 * g, I = I > .0031308 ? 1.055 * I ** (1 / 2.4) - .055 : 12.92 * I, C = C > .0031308 ? 1.055 * C ** (1 / 2.4) - .055 : 12.92 * C, t[B] = 255 * Math.max(0, Math.min(1, g)), t[B + 1] = 255 * Math.max(0, Math.min(1, I)), t[B + 2] = 255 * Math.max(0, Math.min(1, C));
						}
						return t;
					}(n);
					break;
				default: throw new Error("Unsupported photometric interpretation.");
			}
			if (!Q) {
				const A = new Uint8Array(l.length / 3), g = new Uint8Array(l.length / 3), I = new Uint8Array(l.length / 3);
				for (let t = 0, i = 0; t < l.length; t += 3, ++i) A[i] = l[t], g[i] = l[t + 1], I[i] = l[t + 2];
				l = [
					A,
					g,
					I
				];
			}
			const c = l;
			return c.width = n.width, c.height = n.height, c;
		}
		async getTiePoints() {
			if (!this.fileDirectory.hasTag("ModelTiepoint")) return [];
			const A = await this.fileDirectory.loadValue("ModelTiepoint");
			if ("object" != typeof A) throw new Error("Expected ModelTiepoint to be an array or typed array.");
			const g = [];
			for (let I = 0; I < A.length; I += 6) g.push({
				i: A[I],
				j: A[I + 1],
				k: A[I + 2],
				x: A[I + 3],
				y: A[I + 4],
				z: A[I + 5]
			});
			return g;
		}
		async getGDALMetadata(A = null) {
			const g = {};
			if (!this.fileDirectory.hasTag("GDAL_METADATA")) return null;
			let I = function(A, g) {
				const I = [], t = !1;
				let i, B = 0;
				for (; i = uA(A, g, {
					debug: t,
					startIndex: B
				});) B = i.start + 1 + 4, I.push(i);
				return I;
			}(await this.fileDirectory.loadValue("GDAL_METADATA"), "Item");
			I = null === A ? I.filter((A) => void 0 === yA(A, "sample")) : I.filter((g) => Number(yA(g, "sample")) === A);
			for (let t = 0; t < I.length; ++t) {
				const A = I[t];
				g[yA(A, "name")] = A.inner;
			}
			return g;
		}
		getGDALNoData() {
			const A = this.fileDirectory.hasTag("GDAL_NODATA") && this.fileDirectory.getValue("GDAL_NODATA");
			return A ? Number(A.substring(0, A.length - 1)) : null;
		}
		getOrigin() {
			const A = this.fileDirectory.getValue("ModelTiepoint"), g = this.fileDirectory.getValue("ModelTransformation");
			if (A && 6 === A.length) return [
				A[3],
				A[4],
				A[5]
			];
			if (g) return [
				g[3],
				g[7],
				g[11]
			];
			throw new Error("The image does not have an affine transformation.");
		}
		getResolution(A = null) {
			const g = this.fileDirectory.getValue("ModelPixelScale"), I = this.fileDirectory.getValue("ModelTransformation");
			if (g) return [
				g[0],
				-g[1],
				g[2]
			];
			if (I) return 0 === I[1] && 0 === I[4] ? [
				I[0],
				-I[5],
				I[10]
			] : [
				Math.sqrt(I[0] * I[0] + I[4] * I[4]),
				-Math.sqrt(I[1] * I[1] + I[5] * I[5]),
				I[10]
			];
			if (A) {
				const [g, I, t] = A.getResolution();
				return [
					g * A.getWidth() / this.getWidth(),
					I * A.getHeight() / this.getHeight(),
					t * A.getWidth() / this.getWidth()
				];
			}
			throw new Error("The image does not have an affine transformation.");
		}
		pixelIsArea() {
			return 1 === this.getGeoKeys()?.GTRasterTypeGeoKey;
		}
		getBoundingBox(A = !1) {
			const g = this.getHeight(), I = this.getWidth(), t = this.fileDirectory.getValue("ModelTransformation");
			if (t && !A) {
				const [A, i, , B, C, e, , Q] = t, a = [
					[0, 0],
					[0, g],
					[I, 0],
					[I, g]
				].map(([g, I]) => [B + A * g + i * I, Q + C * g + e * I]), s = a.map((A) => A[0]), E = a.map((A) => A[1]);
				return [
					Math.min(...s),
					Math.min(...E),
					Math.max(...s),
					Math.max(...E)
				];
			}
			{
				const A = this.getOrigin(), t = this.getResolution(), i = A[0], B = A[1], C = i + t[0] * I, e = B + t[1] * g;
				return [
					Math.min(i, C),
					Math.min(B, e),
					Math.max(i, C),
					Math.max(B, e)
				];
			}
		}
	}, HB = class {
		constructor(A) {
			this._dataView = new DataView(A);
		}
		get buffer() {
			return this._dataView.buffer;
		}
		getUint64(A, g) {
			const I = this.getUint32(A, g), t = this.getUint32(A + 4, g);
			let i;
			if (g) {
				if (i = I + 2 ** 32 * t, !Number.isSafeInteger(i)) throw new Error(`${i} exceeds MAX_SAFE_INTEGER. Precision may be lost. Please report if you get this message to https://github.com/geotiffjs/geotiff.js/issues`);
				return i;
			}
			if (i = 2 ** 32 * I + t, !Number.isSafeInteger(i)) throw new Error(`${i} exceeds MAX_SAFE_INTEGER. Precision may be lost. Please report if you get this message to https://github.com/geotiffjs/geotiff.js/issues`);
			return i;
		}
		getInt64(A, g) {
			let I = 0;
			const t = (128 & this._dataView.getUint8(A + (g ? 7 : 0))) > 0;
			let i = !0;
			for (let B = 0; B < 8; B++) {
				let C = this._dataView.getUint8(A + (g ? B : 7 - B));
				t && (i ? 0 !== C && (C = 255 & ~(C - 1), i = !1) : C = 255 & ~C), I += C * 256 ** B;
			}
			return t && (I = -I), I;
		}
		getUint8(A) {
			return this._dataView.getUint8(A);
		}
		getInt8(A) {
			return this._dataView.getInt8(A);
		}
		getUint16(A, g) {
			return this._dataView.getUint16(A, g);
		}
		getInt16(A, g) {
			return this._dataView.getInt16(A, g);
		}
		getUint32(A, g) {
			return this._dataView.getUint32(A, g);
		}
		getInt32(A, g) {
			return this._dataView.getInt32(A, g);
		}
		getFloat16(A, g) {
			return dA(this._dataView, A, g);
		}
		getFloat32(A, g) {
			return this._dataView.getFloat32(A, g);
		}
		getFloat64(A, g) {
			return this._dataView.getFloat64(A, g);
		}
	}, xB = class {
		constructor(A, g, I, t) {
			this._dataView = new DataView(A), this._sliceOffset = g, this._littleEndian = I, this._bigTiff = t;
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
		covers(A, g) {
			return this.sliceOffset <= A && this.sliceTop >= A + g;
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
			const g = this.readUint32(A), I = this.readUint32(A + 4);
			let t;
			if (this._littleEndian) {
				if (t = g + 2 ** 32 * I, !Number.isSafeInteger(t)) throw new Error(`${t} exceeds MAX_SAFE_INTEGER. Precision may be lost. Please report if you get this message to https://github.com/geotiffjs/geotiff.js/issues`);
				return t;
			}
			if (t = 2 ** 32 * g + I, !Number.isSafeInteger(t)) throw new Error(`${t} exceeds MAX_SAFE_INTEGER. Precision may be lost. Please report if you get this message to https://github.com/geotiffjs/geotiff.js/issues`);
			return t;
		}
		readInt64(A) {
			let g = 0;
			const I = (128 & this._dataView.getUint8(A + (this._littleEndian ? 7 : 0))) > 0;
			let t = !0;
			for (let i = 0; i < 8; i++) {
				let B = this._dataView.getUint8(A + (this._littleEndian ? i : 7 - i));
				I && (t ? 0 !== B && (B = 255 & ~(B - 1), t = !1) : B = 255 & ~B), g += B * 256 ** i;
			}
			return I && (g = -g), g;
		}
		readOffset(A) {
			return this._bigTiff ? this.readUint64(A) : this.readUint32(A);
		}
	}, qB = "undefined" != typeof Worker ? Worker : void 0;
	function vB() {
		const A = "const A=new Map;async function I(A){const I=!A.hasTag(\"StripOffsets\");return{tileWidth:I?await A.loadValue(\"TileWidth\"):await A.loadValue(\"ImageWidth\"),tileHeight:I?await A.loadValue(\"TileLength\"):await A.loadValue(\"RowsPerStrip\")||await A.loadValue(\"ImageLength\"),planarConfiguration:await A.loadValue(\"PlanarConfiguration\"),bitsPerSample:await A.loadValue(\"BitsPerSample\"),predictor:await A.loadValue(\"Predictor\")||1}}function g(g,B,C=I,Q=!0){Array.isArray(g)||(g=[g]),g.forEach((I=>{A.set(I,{importFn:B,decoderParameterFn:C,preferWorker:Q})}))}const B=[{cases:[void 0,1],importFn:()=>Promise.resolve().then((function(){return e})).then((A=>A.default)),preferWorker:!1},{cases:5,importFn:()=>Promise.resolve().then((function(){return a})).then((A=>A.default))},{cases:6,importFn:()=>{throw new Error(\"old style JPEG compression is not supported.\")}},{cases:7,importFn:()=>Promise.resolve().then((function(){return w})).then((A=>A.default)),decoderParameterFn:async A=>({...await I(A),JPEGTables:await A.loadValue(\"JPEGTables\")})},{cases:[8,32946],importFn:()=>Promise.resolve().then((function(){return Qg})).then((A=>A.default))},{cases:32773,importFn:()=>Promise.resolve().then((function(){return ig})).then((A=>A.default))},{cases:34887,importFn:()=>Promise.resolve().then((function(){return Rg})).then((async A=>(await A.zstd.init(),A))).then((A=>A.default)),decoderParameterFn:async A=>({...await I(A),LercParameters:await A.loadValue(\"LercParameters\")})},{cases:5e4,importFn:()=>Promise.resolve().then((function(){return Jg})).then((async A=>(await A.zstd.init(),A))).then((A=>A.default))},{cases:50001,importFn:()=>Promise.resolve().then((function(){return Hg})).then((A=>A.default)),decoderParameterFn:async A=>({...await I(A),samplesPerPixel:Number(await A.loadValue(\"SamplesPerPixel\"))||4}),preferWorker:!1}];for(const A of B){const{cases:I,importFn:B,decoderParameterFn:C,preferWorker:Q}=A;g(I,B,C,Q)}const C=globalThis;function Q(A,I){let g=A.length-I,B=0;do{for(let g=I;g>0;g--)A[B+I]+=A[B],B++;g-=I}while(g>0)}function E(A,I,g){let B=0,C=A.length;const Q=C/g;for(;C>I;){for(let g=I;g>0;--g)A[B+I]+=A[B],++B;C-=I}const E=A.slice();for(let I=0;I<Q;++I)for(let B=0;B<g;++B)A[g*I+B]=E[(g-B-1)*Q+I]}C.addEventListener(\"message\",(async I=>{const{compression:g,decoderParameters:B,buffer:Q,...E}=I.data;try{const I=await async function(I,g){if(!A.has(I))throw new Error(`Unknown compression method identifier: ${I}`);const{importFn:B}=A.get(I);return new(await B())(g)}(g,B),i=await I.decode(Q);C.postMessage({decoded:i,...E},[i])}catch(A){A instanceof Error?C.postMessage({error:A.message,...E}):C.postMessage({error:String(A),...E})}}));class i{constructor(A){this.parameters=A}decodeBlock(A){throw new Error(\"decodeBlock not implemented\")}async decode(A){const I=await this.decodeBlock(A),{tileWidth:g,tileHeight:B,predictor:C,bitsPerSample:i,planarConfiguration:e}=this.parameters;if(1!==C){return function(A,I,g,B,C,i){if(!I||1===I)return A;for(let A=0;A<C.length;++A){if(C[A]%8!=0)throw new Error(\"When decoding with predictor, only multiple of 8 bits are supported.\");if(C[A]!==C[0])throw new Error(\"When decoding with predictor, all samples must have the same size.\")}const e=C[0]/8,t=2===i?1:C.length;for(let i=0;i<B&&!(i*t*g*e>=A.byteLength);++i){let B;if(2===I){switch(C[0]){case 8:B=new Uint8Array(A,i*t*g*e,t*g*e);break;case 16:B=new Uint16Array(A,i*t*g*e,t*g*e/2);break;case 32:B=new Uint32Array(A,i*t*g*e,t*g*e/4);break;default:throw new Error(`Predictor 2 not allowed with ${C[0]} bits per sample.`)}Q(B,t)}else 3===I&&(B=new Uint8Array(A,i*t*g*e,t*g*e),E(B,t,e))}return A}(I,C,g,B,Array.isArray(i)||ArrayBuffer.isView(i)?Array.from(i):[i],e)}return I}}var e=Object.freeze({__proto__:null,default:class extends i{decodeBlock(A){return A}}});function t(A,I){for(let g=I.length-1;g>=0;g--)A.push(I[g]);return A}function o(A){const I=new Uint16Array(4093),g=new Uint8Array(4093);for(let A=0;A<=257;A++)I[A]=4096,g[A]=A;let B=258,C=9,Q=0;function E(){B=258,C=9}function i(A){const I=function(A,I,g){const B=I%8,C=Math.floor(I/8),Q=8-B,E=I+g-8*(C+1);let i=8*(C+2)-(I+g);const e=8*(C+2)-I;if(i=Math.max(0,i),C>=A.length)return console.warn(\"ran off the end of the buffer before finding EOI_CODE (end on input code)\"),257;let t=A[C]&2**(8-B)-1;t<<=g-Q;let o=t;if(C+1<A.length){let I=A[C+1]>>>i;I<<=Math.max(0,g-e),o+=I}if(E>8&&C+2<A.length){const B=8*(C+3)-(I+g);o+=A[C+2]>>>B}return o}(A,Q,C);return Q+=C,I}function e(A,C){return g[B]=C,I[B]=A,B++,B-1}function o(A){const B=[];for(let C=A;4096!==C;C=I[C])B.push(g[C]);return B}const a=[];E();const s=new Uint8Array(A);let r,D=i(s);for(;257!==D;){if(256===D){for(E(),D=i(s);256===D;)D=i(s);if(257===D)break;if(D>256)throw new Error(`corrupted code at scanline ${D}`);t(a,o(D)),r=D}else if(D<B){const A=o(D);t(a,A),void 0!==r&&e(r,A[A.length-1]),r=D}else{if(void 0===r)throw new Error(`Invalid LZW code: ${D} with no previous code`);const A=o(r);if(!A)throw new Error(`Bogus entry. Not in dictionary, ${r} / ${B}, position: ${Q}`);t(a,A),a.push(A[A.length-1]),e(r,A[A.length-1]),r=D}B+1>=2**C&&(12===C?r=void 0:C++),D=i(s)}return new Uint8Array(a)}var a=Object.freeze({__proto__:null,default:class extends i{decodeBlock(A){return o(A).buffer}}});const s=new Int32Array([0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63]);function r(A,I){let g=0;const B=[];let C=16;for(;C>0&&!A[C-1];)--C;B.push({children:[],index:0});let Q,E=B[0];for(let i=0;i<C;i++){for(let C=0;C<A[i];C++){if(E=B.pop(),!E)throw new Error(\"buildHuffmanTable: codeLength mismatch\");for(E.children[E.index]=I[g];E.index>0;)if(E=B.pop(),!E)throw new Error(\"buildHuffmanTable: codeLength mismatch\");for(E.index++,B.push(E);B.length<=i;)B.push(Q={children:[],index:0}),E.children[E.index]=Q.children,E=Q;g++}i+1<C&&(B.push(Q={children:[],index:0}),E.children[E.index]=Q.children,E=Q)}return B[0].children}function D(A,I,g,B,C,Q,E,i,e){const{mcusPerLine:t,progressive:o}=g;if(B.length>1&&(void 0===t||void 0===g.mcusPerColumn))throw new Error(\"Missing MCU dimensions\");if(1===B.length&&(void 0===B[0].blocksPerLine||void 0===B[0].blocksPerColumn))throw new Error(\"Missing block dimensions\");const a=I;let r=I,D=0,n=0;function h(){if(n>0)return n--,D>>n&1;if(D=A[r++],255===D){const I=A[r++];if(I)throw new Error(`unexpected marker: ${(D<<8|I).toString(16)}`)}return n=7,D>>>7}function w(A){if(!A)throw new Error(\"Huffman table not found\");let I,g=A;for(;null!==(I=h());){const A=g[I];if(\"number\"==typeof A)return A;if(\"object\"!=typeof A)throw new Error(\"invalid huffman sequence\");g=A}return null}function y(A){let I=A,g=0;for(;I>0;){const A=h();if(null===A)return;g=g<<1|A,--I}return g}function G(A){const I=y(A);if(void 0!==I)return I>=1<<A-1?I:I+(-1<<A)+1}let S=0;let c,N=0;function d(A,I,g,B,C){const Q=g%t,E=(g/t|0)*A.v+B,i=Q*A.h+C;if(!A.blocks)throw new Error(\"Missing blocks\");I(A,A.blocks[E][i])}function l(A,I,g){const B=g/A.blocksPerLine|0,C=g%A.blocksPerLine;if(!A.blocks)throw new Error(\"Missing blocks\");I(A,A.blocks[B][C])}const k=B.length;let F,R,L,U,f,Y;Y=o?0===Q?0===i?function(A,I){const g=w(A.huffmanTableDC);if(null===g)throw new Error(\"Huffman error\");const B=G(g);if(void 0===B)throw new Error(\"Unexpected end of data in DC coefficient decoding\");const C=0===g?0:B<<e;void 0===A.pred&&(A.pred=0),A.pred+=C,I[0]=A.pred}:function(A,I){const g=h();if(null===g)throw new Error(\"Unexpected end of data in DC coefficient decoding\");I[0]|=g<<e}:0===i?function(A,I){if(S>0)return void S--;let g=Q;const B=E;for(;g<=B;){const B=w(A.huffmanTableAC);if(null===B)throw new Error(\"Unexpected end of data in AC coefficient decoding\");const C=15&B,Q=B>>4;if(0===C){if(Q<15){const A=y(Q);if(void 0===A)throw new Error(\"Unexpected end of data in AC coefficient decoding\");S=A+(1<<Q)-1;break}g+=16}else{g+=Q;const A=s[g],B=G(C);if(void 0===B)throw new Error(\"Unexpected end of data in AC coefficient decoding\");I[A]=B*(1<<e),g++}}}:function(A,I){let g=Q;const B=E;let C=0;for(;g<=B;){const B=s[g],Q=I[B]<0?-1:1;switch(N){case 0:{const I=w(A.huffmanTableAC);if(null===I)throw new Error(\"Unexpected end of data in AC coefficient decoding\");const g=15&I;if(C=I>>4,0===g)if(C<15){const A=y(C);if(void 0===A)throw new Error(\"Unexpected end of data in AC coefficient decoding\");S=A+(1<<C),N=4}else C=16,N=1;else{if(1!==g)throw new Error(\"invalid ACn encoding\");const A=G(g);if(void 0===A)throw new Error(\"Unexpected end of data in AC coefficient decoding\");c=A,N=C?2:3}continue}case 1:case 2:if(I[B]){const A=h();if(null===A)throw new Error(\"Unexpected end of data in AC coefficient decoding\");I[B]+=(A<<e)*Q}else C--,0===C&&(N=2===N?3:0);break;case 3:if(I[B]){const A=h();if(null===A)throw new Error(\"Unexpected end of data in AC coefficient decoding\");I[B]+=(A<<e)*Q}else I[B]=c<<e,N=0;break;case 4:if(I[B]){const A=h();if(null===A)throw new Error(\"Unexpected end of data in AC coefficient decoding\");I[B]+=(A<<e)*Q}}g++}4===N&&(S--,0===S&&(N=0))}:function(A,I){const g=w(A.huffmanTableDC);if(null===g)throw new Error(\"Huffman error\");const B=0===g?0:G(g);if(void 0===B)throw new Error(\"Unexpected end of stream\");void 0===A.pred&&(A.pred=0),A.pred+=B,I[0]=A.pred;let C=1;for(;C<64;){const g=w(A.huffmanTableAC);if(null===g)throw new Error(\"Unexpected end of data in AC coefficient decoding\");const B=15&g,Q=g>>4;if(0===B){if(Q<15)break;C+=16}else{C+=Q;const A=s[C],g=G(B);if(void 0===g)throw new Error(\"Unexpected end of stream\");I[A]=g,C++}}};let K,u,M=0;u=1===k?B[0].blocksPerLine*B[0].blocksPerColumn:t*g.mcusPerColumn;const J=C||u;for(;M<u;){for(R=0;R<k;R++)B[R].pred=0;if(S=0,1===k)for(F=B[0],f=0;f<J;f++)l(F,Y,M),M++;else for(f=0;f<J;f++){for(R=0;R<k;R++){F=B[R];const{h:A,v:I}=F;for(L=0;L<I;L++)for(U=0;U<A;U++)d(F,Y,M,L,U)}if(M++,M===u)break}if(n=0,K=A[r]<<8|A[r+1],K<65280)throw new Error(\"marker was not found\");if(!(K>=65488&&K<=65495))break;r+=2}return r-a}function n(A){const I=[],{blocksPerLine:g,blocksPerColumn:B}=A;if(!g||!B||!A.blocks)throw new Error(\"Missing component data\");const C=g<<3,Q=new Int32Array(64),E=new Uint8Array(64);function i(I,g,B){const C=A.quantizationTable;if(!C)throw new Error(\"No quantization table found\");let Q,E,i,e,t,o,a,s,r;const D=B;let n;for(n=0;n<64;n++)D[n]=I[n]*C[n];for(n=0;n<8;++n){const A=8*n;0!==D[1+A]||0!==D[2+A]||0!==D[3+A]||0!==D[4+A]||0!==D[5+A]||0!==D[6+A]||0!==D[7+A]?(Q=5793*D[0+A]+128>>8,E=5793*D[4+A]+128>>8,i=D[2+A],e=D[6+A],t=2896*(D[1+A]-D[7+A])+128>>8,s=2896*(D[1+A]+D[7+A])+128>>8,o=D[3+A]<<4,a=D[5+A]<<4,r=Q-E+1>>1,Q=Q+E+1>>1,E=r,r=3784*i+1567*e+128>>8,i=1567*i-3784*e+128>>8,e=r,r=t-a+1>>1,t=t+a+1>>1,a=r,r=s+o+1>>1,o=s-o+1>>1,s=r,r=Q-e+1>>1,Q=Q+e+1>>1,e=r,r=E-i+1>>1,E=E+i+1>>1,i=r,r=2276*t+3406*s+2048>>12,t=3406*t-2276*s+2048>>12,s=r,r=799*o+4017*a+2048>>12,o=4017*o-799*a+2048>>12,a=r,D[0+A]=Q+s,D[7+A]=Q-s,D[1+A]=E+a,D[6+A]=E-a,D[2+A]=i+o,D[5+A]=i-o,D[3+A]=e+t,D[4+A]=e-t):(r=5793*D[0+A]+512>>10,D[0+A]=r,D[1+A]=r,D[2+A]=r,D[3+A]=r,D[4+A]=r,D[5+A]=r,D[6+A]=r,D[7+A]=r)}for(n=0;n<8;++n){const A=n;0!==D[8+A]||0!==D[16+A]||0!==D[24+A]||0!==D[32+A]||0!==D[40+A]||0!==D[48+A]||0!==D[56+A]?(Q=5793*D[0+A]+2048>>12,E=5793*D[32+A]+2048>>12,i=D[16+A],e=D[48+A],t=2896*(D[8+A]-D[56+A])+2048>>12,s=2896*(D[8+A]+D[56+A])+2048>>12,o=D[24+A],a=D[40+A],r=Q-E+1>>1,Q=Q+E+1>>1,E=r,r=3784*i+1567*e+2048>>12,i=1567*i-3784*e+2048>>12,e=r,r=t-a+1>>1,t=t+a+1>>1,a=r,r=s+o+1>>1,o=s-o+1>>1,s=r,r=Q-e+1>>1,Q=Q+e+1>>1,e=r,r=E-i+1>>1,E=E+i+1>>1,i=r,r=2276*t+3406*s+2048>>12,t=3406*t-2276*s+2048>>12,s=r,r=799*o+4017*a+2048>>12,o=4017*o-799*a+2048>>12,a=r,D[0+A]=Q+s,D[56+A]=Q-s,D[8+A]=E+a,D[48+A]=E-a,D[16+A]=i+o,D[40+A]=i-o,D[24+A]=e+t,D[32+A]=e-t):(r=5793*B[n+0]+8192>>14,D[0+A]=r,D[8+A]=r,D[16+A]=r,D[24+A]=r,D[32+A]=r,D[40+A]=r,D[48+A]=r,D[56+A]=r)}for(n=0;n<64;++n){const A=128+(D[n]+8>>4);g[n]=A<0?0:A>255?255:A}}for(let e=0;e<B;e++){const B=e<<3;for(let A=0;A<8;A++)I.push(new Uint8Array(C));for(let C=0;C<g;C++){i(A.blocks[e][C],E,Q);let g=0;const t=C<<3;for(let A=0;A<8;A++){const C=I[B+A];for(let A=0;A<8;A++)C[t+A]=E[g++]}}}return I}class h{constructor(){this.jfif=null,this.adobe=null,this.resetInterval=0,this.quantizationTables=[],this.huffmanTablesAC=[],this.huffmanTablesDC=[],this.frames=[]}resetFrames(){this.frames=[]}parse(A){let I=0;function g(){const g=A[I]<<8|A[I+1];return I+=2,g}function B(){const B=g(),C=A.subarray(I,I+B-2);return I+=C.length,C}function C(A){let I,g,B=0,C=0;for(g in A.components)A.components.hasOwnProperty(g)&&(I=A.components[g],B<I.h&&(B=I.h),C<I.v&&(C=I.v));const Q=Math.ceil(A.samplesPerLine/8/B),E=Math.ceil(A.scanLines/8/C);for(g in A.components)if(A.components.hasOwnProperty(g)){I=A.components[g];const i=Math.ceil(Math.ceil(A.samplesPerLine/8)*I.h/B),e=Math.ceil(Math.ceil(A.scanLines/8)*I.v/C),t=Q*I.h,o=E*I.v,a=[];for(let A=0;A<o;A++){const A=[];for(let I=0;I<t;I++)A.push(new Int32Array(64));a.push(A)}I.blocksPerLine=i,I.blocksPerColumn=e,I.blocks=a}A.maxH=B,A.maxV=C,A.mcusPerLine=Q,A.mcusPerColumn=E}let Q=g();if(65496!==Q)throw new Error(\"SOI not found\");for(Q=g();65497!==Q;){switch(Q){case 65280:break;case 65504:case 65505:case 65506:case 65507:case 65508:case 65509:case 65510:case 65511:case 65512:case 65513:case 65514:case 65515:case 65516:case 65517:case 65518:case 65519:case 65534:{const A=B();65504===Q&&74===A[0]&&70===A[1]&&73===A[2]&&70===A[3]&&0===A[4]&&(this.jfif={version:{major:A[5],minor:A[6]},densityUnits:A[7],xDensity:A[8]<<8|A[9],yDensity:A[10]<<8|A[11],thumbWidth:A[12],thumbHeight:A[13],thumbData:A.subarray(14,14+3*A[12]*A[13])}),65518===Q&&65===A[0]&&100===A[1]&&111===A[2]&&98===A[3]&&101===A[4]&&0===A[5]&&(this.adobe={version:A[6],flags0:A[7]<<8|A[8],flags1:A[9]<<8|A[10],transformCode:A[11]});break}case 65499:{const B=g()+I-2;for(;I<B;){const B=A[I++],C=new Int32Array(64);if(B>>4==0)for(let g=0;g<64;g++){C[s[g]]=A[I++]}else{if(B>>4!=1)throw new Error(\"DQT: invalid table spec\");for(let A=0;A<64;A++){C[s[A]]=g()}}this.quantizationTables[15&B]=C}break}case 65472:case 65473:case 65474:{g();const B={extended:65473===Q,progressive:65474===Q,precision:A[I++],scanLines:g(),samplesPerLine:g(),components:{},componentsOrder:[],maxH:0,maxV:0,mcusPerLine:0,mcusPerColumn:0},E=A[I++];let i;for(let g=0;g<E;g++){i=A[I];const g=A[I+1]>>4,C=15&A[I+1],Q=A[I+2];B.componentsOrder.push(i),B.components[i]={h:g,v:C,quantizationIdx:Q,blocksPerLine:0,blocksPerColumn:0,blocks:[]},I+=3}C(B),this.frames.push(B);break}case 65476:{const B=g();for(let g=2;g<B;){const B=A[I++],C=new Uint8Array(16);let Q=0;for(let g=0;g<16;g++,I++)C[g]=A[I],Q+=C[g];const E=new Uint8Array(Q);for(let g=0;g<Q;g++,I++)E[g]=A[I];g+=17+Q,B>>4==0?this.huffmanTablesDC[15&B]=r(C,E):this.huffmanTablesAC[15&B]=r(C,E)}break}case 65501:g(),this.resetInterval=g();break;case 65498:{g();const B=A[I++],C=[],Q=this.frames[0];for(let g=0;g<B;g++){const g=Q.components[A[I++]],B=A[I++];g.huffmanTableDC=this.huffmanTablesDC[B>>4],g.huffmanTableAC=this.huffmanTablesAC[15&B],C.push(g)}const E=A[I++],i=A[I++],e=A[I++],t=D(A,I,Q,C,this.resetInterval,E,i,e>>4,15&e);I+=t;break}case 65535:255!==A[I]&&I--;break;default:if(255===A[I-3]&&A[I-2]>=192&&A[I-2]<=254){I-=3;break}throw new Error(`unknown JPEG marker ${Q.toString(16)}`)}Q=g()}}getResult(){const{frames:A}=this;if(0===this.frames.length)throw new Error(\"no frames were decoded\");this.frames.length>1&&console.warn(\"more than one frame is not supported\");for(let A=0;A<this.frames.length;A++){const I=this.frames[A].components;for(const A of Object.keys(I)){const g=I[A].quantizationIdx;\"number\"==typeof g&&(I[A].quantizationTable=this.quantizationTables[g],delete I[A].quantizationIdx)}}const I=A[0];if(!I.maxH||!I.maxV)throw new Error(\"Invalid frame dimensions\");const{components:g,componentsOrder:B}=I,C=[],Q=I.samplesPerLine,E=I.scanLines;for(let A=0;A<B.length;A++){const Q=g[B[A]];C.push({lines:n(Q),scaleX:Q.h/I.maxH,scaleY:Q.v/I.maxV})}const i=new Uint8Array(Q*E*C.length);let e=0;for(let A=0;A<E;++A)for(let I=0;I<Q;++I)for(let g=0;g<C.length;++g){const B=C[g];i[e]=B.lines[0|A*B.scaleY][0|I*B.scaleX],++e}return i}}var w=Object.freeze({__proto__:null,default:class extends i{constructor(A){super(A),this.reader=new h,A.JPEGTables&&this.reader.parse(A.JPEGTables)}decodeBlock(A){return this.reader.resetFrames(),this.reader.parse(new Uint8Array(A)),this.reader.getResult().buffer}}});\n/*! pako 2.0.4 https://github.com/nodeca/pako @license (MIT AND Zlib) */function y(A){let I=A.length;for(;--I>=0;)A[I]=0}const G=new Uint8Array([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0]),S=new Uint8Array([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13]),c=new Uint8Array([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7]),N=new Uint8Array([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),d=new Array(576);y(d);const l=new Array(60);y(l);const k=new Array(512);y(k);const F=new Array(256);y(F);const R=new Array(29);y(R);const L=new Array(30);function U(A,I,g,B,C){this.static_tree=A,this.extra_bits=I,this.extra_base=g,this.elems=B,this.max_length=C,this.has_stree=A&&A.length}let f,Y,K;function u(A,I){this.dyn_tree=A,this.max_code=0,this.stat_desc=I}y(L);const M=A=>A<256?k[A]:k[256+(A>>>7)],J=(A,I)=>{A.pending_buf[A.pending++]=255&I,A.pending_buf[A.pending++]=I>>>8&255},H=(A,I,g)=>{A.bi_valid>16-g?(A.bi_buf|=I<<A.bi_valid&65535,J(A,A.bi_buf),A.bi_buf=I>>16-A.bi_valid,A.bi_valid+=g-16):(A.bi_buf|=I<<A.bi_valid&65535,A.bi_valid+=g)},p=(A,I,g)=>{H(A,g[2*I],g[2*I+1])},m=(A,I)=>{let g=0;do{g|=1&A,A>>>=1,g<<=1}while(--I>0);return g>>>1},q=(A,I,g)=>{const B=new Array(16);let C,Q,E=0;for(C=1;C<=15;C++)B[C]=E=E+g[C-1]<<1;for(Q=0;Q<=I;Q++){let I=A[2*Q+1];0!==I&&(A[2*Q]=m(B[I]++,I))}},b=A=>{let I;for(I=0;I<286;I++)A.dyn_ltree[2*I]=0;for(I=0;I<30;I++)A.dyn_dtree[2*I]=0;for(I=0;I<19;I++)A.bl_tree[2*I]=0;A.dyn_ltree[512]=1,A.opt_len=A.static_len=0,A.last_lit=A.matches=0},x=A=>{A.bi_valid>8?J(A,A.bi_buf):A.bi_valid>0&&(A.pending_buf[A.pending++]=A.bi_buf),A.bi_buf=0,A.bi_valid=0},O=(A,I,g,B)=>{const C=2*I,Q=2*g;return A[C]<A[Q]||A[C]===A[Q]&&B[I]<=B[g]},T=(A,I,g)=>{const B=A.heap[g];let C=g<<1;for(;C<=A.heap_len&&(C<A.heap_len&&O(I,A.heap[C+1],A.heap[C],A.depth)&&C++,!O(I,B,A.heap[C],A.depth));)A.heap[g]=A.heap[C],g=C,C<<=1;A.heap[g]=B},_=(A,I,g)=>{let B,C,Q,E,i=0;if(0!==A.last_lit)do{B=A.pending_buf[A.d_buf+2*i]<<8|A.pending_buf[A.d_buf+2*i+1],C=A.pending_buf[A.l_buf+i],i++,0===B?p(A,C,I):(Q=F[C],p(A,Q+256+1,I),E=G[Q],0!==E&&(C-=R[Q],H(A,C,E)),B--,Q=M(B),p(A,Q,g),E=S[Q],0!==E&&(B-=L[Q],H(A,B,E)))}while(i<A.last_lit);p(A,256,I)},Z=(A,I)=>{const g=I.dyn_tree,B=I.stat_desc.static_tree,C=I.stat_desc.has_stree,Q=I.stat_desc.elems;let E,i,e,t=-1;for(A.heap_len=0,A.heap_max=573,E=0;E<Q;E++)0!==g[2*E]?(A.heap[++A.heap_len]=t=E,A.depth[E]=0):g[2*E+1]=0;for(;A.heap_len<2;)e=A.heap[++A.heap_len]=t<2?++t:0,g[2*e]=1,A.depth[e]=0,A.opt_len--,C&&(A.static_len-=B[2*e+1]);for(I.max_code=t,E=A.heap_len>>1;E>=1;E--)T(A,g,E);e=Q;do{E=A.heap[1],A.heap[1]=A.heap[A.heap_len--],T(A,g,1),i=A.heap[1],A.heap[--A.heap_max]=E,A.heap[--A.heap_max]=i,g[2*e]=g[2*E]+g[2*i],A.depth[e]=(A.depth[E]>=A.depth[i]?A.depth[E]:A.depth[i])+1,g[2*E+1]=g[2*i+1]=e,A.heap[1]=e++,T(A,g,1)}while(A.heap_len>=2);A.heap[--A.heap_max]=A.heap[1],((A,I)=>{const g=I.dyn_tree,B=I.max_code,C=I.stat_desc.static_tree,Q=I.stat_desc.has_stree,E=I.stat_desc.extra_bits,i=I.stat_desc.extra_base,e=I.stat_desc.max_length;let t,o,a,s,r,D,n=0;for(s=0;s<=15;s++)A.bl_count[s]=0;for(g[2*A.heap[A.heap_max]+1]=0,t=A.heap_max+1;t<573;t++)o=A.heap[t],s=g[2*g[2*o+1]+1]+1,s>e&&(s=e,n++),g[2*o+1]=s,o>B||(A.bl_count[s]++,r=0,o>=i&&(r=E[o-i]),D=g[2*o],A.opt_len+=D*(s+r),Q&&(A.static_len+=D*(C[2*o+1]+r)));if(0!==n){do{for(s=e-1;0===A.bl_count[s];)s--;A.bl_count[s]--,A.bl_count[s+1]+=2,A.bl_count[e]--,n-=2}while(n>0);for(s=e;0!==s;s--)for(o=A.bl_count[s];0!==o;)a=A.heap[--t],a>B||(g[2*a+1]!==s&&(A.opt_len+=(s-g[2*a+1])*g[2*a],g[2*a+1]=s),o--)}})(A,I),q(g,t,A.bl_count)},P=(A,I,g)=>{let B,C,Q=-1,E=I[1],i=0,e=7,t=4;for(0===E&&(e=138,t=3),I[2*(g+1)+1]=65535,B=0;B<=g;B++)C=E,E=I[2*(B+1)+1],++i<e&&C===E||(i<t?A.bl_tree[2*C]+=i:0!==C?(C!==Q&&A.bl_tree[2*C]++,A.bl_tree[32]++):i<=10?A.bl_tree[34]++:A.bl_tree[36]++,i=0,Q=C,0===E?(e=138,t=3):C===E?(e=6,t=3):(e=7,t=4))},v=(A,I,g)=>{let B,C,Q=-1,E=I[1],i=0,e=7,t=4;for(0===E&&(e=138,t=3),B=0;B<=g;B++)if(C=E,E=I[2*(B+1)+1],!(++i<e&&C===E)){if(i<t)do{p(A,C,A.bl_tree)}while(0!=--i);else 0!==C?(C!==Q&&(p(A,C,A.bl_tree),i--),p(A,16,A.bl_tree),H(A,i-3,2)):i<=10?(p(A,17,A.bl_tree),H(A,i-3,3)):(p(A,18,A.bl_tree),H(A,i-11,7));i=0,Q=C,0===E?(e=138,t=3):C===E?(e=6,t=3):(e=7,t=4)}};let j=!1;const W=(A,I,g,B)=>{H(A,0+(B?1:0),3),((A,I,g,B)=>{x(A),B&&(J(A,g),J(A,~g)),A.pending_buf.set(A.window.subarray(I,I+g),A.pending),A.pending+=g})(A,I,g,!0)};var V=(A,I,g,B)=>{let C,Q,E=0;A.level>0?(2===A.strm.data_type&&(A.strm.data_type=(A=>{let I,g=4093624447;for(I=0;I<=31;I++,g>>>=1)if(1&g&&0!==A.dyn_ltree[2*I])return 0;if(0!==A.dyn_ltree[18]||0!==A.dyn_ltree[20]||0!==A.dyn_ltree[26])return 1;for(I=32;I<256;I++)if(0!==A.dyn_ltree[2*I])return 1;return 0})(A)),Z(A,A.l_desc),Z(A,A.d_desc),E=(A=>{let I;for(P(A,A.dyn_ltree,A.l_desc.max_code),P(A,A.dyn_dtree,A.d_desc.max_code),Z(A,A.bl_desc),I=18;I>=3&&0===A.bl_tree[2*N[I]+1];I--);return A.opt_len+=3*(I+1)+5+5+4,I})(A),C=A.opt_len+3+7>>>3,Q=A.static_len+3+7>>>3,Q<=C&&(C=Q)):C=Q=g+5,g+4<=C&&-1!==I?W(A,I,g,B):4===A.strategy||Q===C?(H(A,2+(B?1:0),3),_(A,d,l)):(H(A,4+(B?1:0),3),((A,I,g,B)=>{let C;for(H(A,I-257,5),H(A,g-1,5),H(A,B-4,4),C=0;C<B;C++)H(A,A.bl_tree[2*N[C]+1],3);v(A,A.dyn_ltree,I-1),v(A,A.dyn_dtree,g-1)})(A,A.l_desc.max_code+1,A.d_desc.max_code+1,E+1),_(A,A.dyn_ltree,A.dyn_dtree)),b(A),B&&x(A)},z={_tr_init:A=>{j||((()=>{let A,I,g,B,C;const Q=new Array(16);for(g=0,B=0;B<28;B++)for(R[B]=g,A=0;A<1<<G[B];A++)F[g++]=B;for(F[g-1]=B,C=0,B=0;B<16;B++)for(L[B]=C,A=0;A<1<<S[B];A++)k[C++]=B;for(C>>=7;B<30;B++)for(L[B]=C<<7,A=0;A<1<<S[B]-7;A++)k[256+C++]=B;for(I=0;I<=15;I++)Q[I]=0;for(A=0;A<=143;)d[2*A+1]=8,A++,Q[8]++;for(;A<=255;)d[2*A+1]=9,A++,Q[9]++;for(;A<=279;)d[2*A+1]=7,A++,Q[7]++;for(;A<=287;)d[2*A+1]=8,A++,Q[8]++;for(q(d,287,Q),A=0;A<30;A++)l[2*A+1]=5,l[2*A]=m(A,5);f=new U(d,G,257,286,15),Y=new U(l,S,0,30,15),K=new U(new Array(0),c,0,19,7)})(),j=!0),A.l_desc=new u(A.dyn_ltree,f),A.d_desc=new u(A.dyn_dtree,Y),A.bl_desc=new u(A.bl_tree,K),A.bi_buf=0,A.bi_valid=0,b(A)},_tr_stored_block:W,_tr_flush_block:V,_tr_tally:(A,I,g)=>(A.pending_buf[A.d_buf+2*A.last_lit]=I>>>8&255,A.pending_buf[A.d_buf+2*A.last_lit+1]=255&I,A.pending_buf[A.l_buf+A.last_lit]=255&g,A.last_lit++,0===I?A.dyn_ltree[2*g]++:(A.matches++,I--,A.dyn_ltree[2*(F[g]+256+1)]++,A.dyn_dtree[2*M(I)]++),A.last_lit===A.lit_bufsize-1),_tr_align:A=>{H(A,2,3),p(A,256,d),(A=>{16===A.bi_valid?(J(A,A.bi_buf),A.bi_buf=0,A.bi_valid=0):A.bi_valid>=8&&(A.pending_buf[A.pending++]=255&A.bi_buf,A.bi_buf>>=8,A.bi_valid-=8)})(A)}};var X=(A,I,g,B)=>{let C=65535&A|0,Q=A>>>16&65535|0,E=0;for(;0!==g;){E=g>2e3?2e3:g,g-=E;do{C=C+I[B++]|0,Q=Q+C|0}while(--E);C%=65521,Q%=65521}return C|Q<<16|0};const $=new Uint32Array((()=>{let A,I=[];for(var g=0;g<256;g++){A=g;for(var B=0;B<8;B++)A=1&A?3988292384^A>>>1:A>>>1;I[g]=A}return I})());var AA=(A,I,g,B)=>{const C=$,Q=B+g;A^=-1;for(let g=B;g<Q;g++)A=A>>>8^C[255&(A^I[g])];return-1^A},IA={2:\"need dictionary\",1:\"stream end\",0:\"\",\"-1\":\"file error\",\"-2\":\"stream error\",\"-3\":\"data error\",\"-4\":\"insufficient memory\",\"-5\":\"buffer error\",\"-6\":\"incompatible version\"},gA={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_MEM_ERROR:-4,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8};const{_tr_init:BA,_tr_stored_block:CA,_tr_flush_block:QA,_tr_tally:EA,_tr_align:iA}=z,{Z_NO_FLUSH:eA,Z_PARTIAL_FLUSH:tA,Z_FULL_FLUSH:oA,Z_FINISH:aA,Z_BLOCK:sA,Z_OK:rA,Z_STREAM_END:DA,Z_STREAM_ERROR:nA,Z_DATA_ERROR:hA,Z_BUF_ERROR:wA,Z_DEFAULT_COMPRESSION:yA,Z_FILTERED:GA,Z_HUFFMAN_ONLY:SA,Z_RLE:cA,Z_FIXED:NA,Z_DEFAULT_STRATEGY:dA,Z_UNKNOWN:lA,Z_DEFLATED:kA}=gA,FA=(A,I)=>(A.msg=IA[I],I),RA=A=>(A<<1)-(A>4?9:0),LA=A=>{let I=A.length;for(;--I>=0;)A[I]=0};let UA=(A,I,g)=>(I<<A.hash_shift^g)&A.hash_mask;const fA=A=>{const I=A.state;let g=I.pending;g>A.avail_out&&(g=A.avail_out),0!==g&&(A.output.set(I.pending_buf.subarray(I.pending_out,I.pending_out+g),A.next_out),A.next_out+=g,I.pending_out+=g,A.total_out+=g,A.avail_out-=g,I.pending-=g,0===I.pending&&(I.pending_out=0))},YA=(A,I)=>{QA(A,A.block_start>=0?A.block_start:-1,A.strstart-A.block_start,I),A.block_start=A.strstart,fA(A.strm)},KA=(A,I)=>{A.pending_buf[A.pending++]=I},uA=(A,I)=>{A.pending_buf[A.pending++]=I>>>8&255,A.pending_buf[A.pending++]=255&I},MA=(A,I,g,B)=>{let C=A.avail_in;return C>B&&(C=B),0===C?0:(A.avail_in-=C,I.set(A.input.subarray(A.next_in,A.next_in+C),g),1===A.state.wrap?A.adler=X(A.adler,I,C,g):2===A.state.wrap&&(A.adler=AA(A.adler,I,C,g)),A.next_in+=C,A.total_in+=C,C)},JA=(A,I)=>{let g,B,C=A.max_chain_length,Q=A.strstart,E=A.prev_length,i=A.nice_match;const e=A.strstart>A.w_size-262?A.strstart-(A.w_size-262):0,t=A.window,o=A.w_mask,a=A.prev,s=A.strstart+258;let r=t[Q+E-1],D=t[Q+E];A.prev_length>=A.good_match&&(C>>=2),i>A.lookahead&&(i=A.lookahead);do{if(g=I,t[g+E]===D&&t[g+E-1]===r&&t[g]===t[Q]&&t[++g]===t[Q+1]){Q+=2,g++;do{}while(t[++Q]===t[++g]&&t[++Q]===t[++g]&&t[++Q]===t[++g]&&t[++Q]===t[++g]&&t[++Q]===t[++g]&&t[++Q]===t[++g]&&t[++Q]===t[++g]&&t[++Q]===t[++g]&&Q<s);if(B=258-(s-Q),Q=s-258,B>E){if(A.match_start=I,E=B,B>=i)break;r=t[Q+E-1],D=t[Q+E]}}}while((I=a[I&o])>e&&0!=--C);return E<=A.lookahead?E:A.lookahead},HA=A=>{const I=A.w_size;let g,B,C,Q,E;do{if(Q=A.window_size-A.lookahead-A.strstart,A.strstart>=I+(I-262)){A.window.set(A.window.subarray(I,I+I),0),A.match_start-=I,A.strstart-=I,A.block_start-=I,B=A.hash_size,g=B;do{C=A.head[--g],A.head[g]=C>=I?C-I:0}while(--B);B=I,g=B;do{C=A.prev[--g],A.prev[g]=C>=I?C-I:0}while(--B);Q+=I}if(0===A.strm.avail_in)break;if(B=MA(A.strm,A.window,A.strstart+A.lookahead,Q),A.lookahead+=B,A.lookahead+A.insert>=3)for(E=A.strstart-A.insert,A.ins_h=A.window[E],A.ins_h=UA(A,A.ins_h,A.window[E+1]);A.insert&&(A.ins_h=UA(A,A.ins_h,A.window[E+3-1]),A.prev[E&A.w_mask]=A.head[A.ins_h],A.head[A.ins_h]=E,E++,A.insert--,!(A.lookahead+A.insert<3)););}while(A.lookahead<262&&0!==A.strm.avail_in)},pA=(A,I)=>{let g,B;for(;;){if(A.lookahead<262){if(HA(A),A.lookahead<262&&I===eA)return 1;if(0===A.lookahead)break}if(g=0,A.lookahead>=3&&(A.ins_h=UA(A,A.ins_h,A.window[A.strstart+3-1]),g=A.prev[A.strstart&A.w_mask]=A.head[A.ins_h],A.head[A.ins_h]=A.strstart),0!==g&&A.strstart-g<=A.w_size-262&&(A.match_length=JA(A,g)),A.match_length>=3)if(B=EA(A,A.strstart-A.match_start,A.match_length-3),A.lookahead-=A.match_length,A.match_length<=A.max_lazy_match&&A.lookahead>=3){A.match_length--;do{A.strstart++,A.ins_h=UA(A,A.ins_h,A.window[A.strstart+3-1]),g=A.prev[A.strstart&A.w_mask]=A.head[A.ins_h],A.head[A.ins_h]=A.strstart}while(0!=--A.match_length);A.strstart++}else A.strstart+=A.match_length,A.match_length=0,A.ins_h=A.window[A.strstart],A.ins_h=UA(A,A.ins_h,A.window[A.strstart+1]);else B=EA(A,0,A.window[A.strstart]),A.lookahead--,A.strstart++;if(B&&(YA(A,!1),0===A.strm.avail_out))return 1}return A.insert=A.strstart<2?A.strstart:2,I===aA?(YA(A,!0),0===A.strm.avail_out?3:4):A.last_lit&&(YA(A,!1),0===A.strm.avail_out)?1:2},mA=(A,I)=>{let g,B,C;for(;;){if(A.lookahead<262){if(HA(A),A.lookahead<262&&I===eA)return 1;if(0===A.lookahead)break}if(g=0,A.lookahead>=3&&(A.ins_h=UA(A,A.ins_h,A.window[A.strstart+3-1]),g=A.prev[A.strstart&A.w_mask]=A.head[A.ins_h],A.head[A.ins_h]=A.strstart),A.prev_length=A.match_length,A.prev_match=A.match_start,A.match_length=2,0!==g&&A.prev_length<A.max_lazy_match&&A.strstart-g<=A.w_size-262&&(A.match_length=JA(A,g),A.match_length<=5&&(A.strategy===GA||3===A.match_length&&A.strstart-A.match_start>4096)&&(A.match_length=2)),A.prev_length>=3&&A.match_length<=A.prev_length){C=A.strstart+A.lookahead-3,B=EA(A,A.strstart-1-A.prev_match,A.prev_length-3),A.lookahead-=A.prev_length-1,A.prev_length-=2;do{++A.strstart<=C&&(A.ins_h=UA(A,A.ins_h,A.window[A.strstart+3-1]),g=A.prev[A.strstart&A.w_mask]=A.head[A.ins_h],A.head[A.ins_h]=A.strstart)}while(0!=--A.prev_length);if(A.match_available=0,A.match_length=2,A.strstart++,B&&(YA(A,!1),0===A.strm.avail_out))return 1}else if(A.match_available){if(B=EA(A,0,A.window[A.strstart-1]),B&&YA(A,!1),A.strstart++,A.lookahead--,0===A.strm.avail_out)return 1}else A.match_available=1,A.strstart++,A.lookahead--}return A.match_available&&(B=EA(A,0,A.window[A.strstart-1]),A.match_available=0),A.insert=A.strstart<2?A.strstart:2,I===aA?(YA(A,!0),0===A.strm.avail_out?3:4):A.last_lit&&(YA(A,!1),0===A.strm.avail_out)?1:2};function qA(A,I,g,B,C){this.good_length=A,this.max_lazy=I,this.nice_length=g,this.max_chain=B,this.func=C}const bA=[new qA(0,0,0,0,((A,I)=>{let g=65535;for(g>A.pending_buf_size-5&&(g=A.pending_buf_size-5);;){if(A.lookahead<=1){if(HA(A),0===A.lookahead&&I===eA)return 1;if(0===A.lookahead)break}A.strstart+=A.lookahead,A.lookahead=0;const B=A.block_start+g;if((0===A.strstart||A.strstart>=B)&&(A.lookahead=A.strstart-B,A.strstart=B,YA(A,!1),0===A.strm.avail_out))return 1;if(A.strstart-A.block_start>=A.w_size-262&&(YA(A,!1),0===A.strm.avail_out))return 1}return A.insert=0,I===aA?(YA(A,!0),0===A.strm.avail_out?3:4):(A.strstart>A.block_start&&(YA(A,!1),A.strm.avail_out),1)})),new qA(4,4,8,4,pA),new qA(4,5,16,8,pA),new qA(4,6,32,32,pA),new qA(4,4,16,16,mA),new qA(8,16,32,32,mA),new qA(8,16,128,128,mA),new qA(8,32,128,256,mA),new qA(32,128,258,1024,mA),new qA(32,258,258,4096,mA)];function xA(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=kA,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new Uint16Array(1146),this.dyn_dtree=new Uint16Array(122),this.bl_tree=new Uint16Array(78),LA(this.dyn_ltree),LA(this.dyn_dtree),LA(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new Uint16Array(16),this.heap=new Uint16Array(573),LA(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new Uint16Array(573),LA(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}const OA=A=>{if(!A||!A.state)return FA(A,nA);A.total_in=A.total_out=0,A.data_type=lA;const I=A.state;return I.pending=0,I.pending_out=0,I.wrap<0&&(I.wrap=-I.wrap),I.status=I.wrap?42:113,A.adler=2===I.wrap?0:1,I.last_flush=eA,BA(I),rA},TA=A=>{const I=OA(A);var g;return I===rA&&((g=A.state).window_size=2*g.w_size,LA(g.head),g.max_lazy_match=bA[g.level].max_lazy,g.good_match=bA[g.level].good_length,g.nice_match=bA[g.level].nice_length,g.max_chain_length=bA[g.level].max_chain,g.strstart=0,g.block_start=0,g.lookahead=0,g.insert=0,g.match_length=g.prev_length=2,g.match_available=0,g.ins_h=0),I},_A=(A,I,g,B,C,Q)=>{if(!A)return nA;let E=1;if(I===yA&&(I=6),B<0?(E=0,B=-B):B>15&&(E=2,B-=16),C<1||C>9||g!==kA||B<8||B>15||I<0||I>9||Q<0||Q>NA)return FA(A,nA);8===B&&(B=9);const i=new xA;return A.state=i,i.strm=A,i.wrap=E,i.gzhead=null,i.w_bits=B,i.w_size=1<<i.w_bits,i.w_mask=i.w_size-1,i.hash_bits=C+7,i.hash_size=1<<i.hash_bits,i.hash_mask=i.hash_size-1,i.hash_shift=~~((i.hash_bits+3-1)/3),i.window=new Uint8Array(2*i.w_size),i.head=new Uint16Array(i.hash_size),i.prev=new Uint16Array(i.w_size),i.lit_bufsize=1<<C+6,i.pending_buf_size=4*i.lit_bufsize,i.pending_buf=new Uint8Array(i.pending_buf_size),i.d_buf=1*i.lit_bufsize,i.l_buf=3*i.lit_bufsize,i.level=I,i.strategy=Q,i.method=g,TA(A)};var ZA={deflateInit:(A,I)=>_A(A,I,kA,15,8,dA),deflateInit2:_A,deflateReset:TA,deflateResetKeep:OA,deflateSetHeader:(A,I)=>A&&A.state?2!==A.state.wrap?nA:(A.state.gzhead=I,rA):nA,deflate:(A,I)=>{let g,B;if(!A||!A.state||I>sA||I<0)return A?FA(A,nA):nA;const C=A.state;if(!A.output||!A.input&&0!==A.avail_in||666===C.status&&I!==aA)return FA(A,0===A.avail_out?wA:nA);C.strm=A;const Q=C.last_flush;if(C.last_flush=I,42===C.status)if(2===C.wrap)A.adler=0,KA(C,31),KA(C,139),KA(C,8),C.gzhead?(KA(C,(C.gzhead.text?1:0)+(C.gzhead.hcrc?2:0)+(C.gzhead.extra?4:0)+(C.gzhead.name?8:0)+(C.gzhead.comment?16:0)),KA(C,255&C.gzhead.time),KA(C,C.gzhead.time>>8&255),KA(C,C.gzhead.time>>16&255),KA(C,C.gzhead.time>>24&255),KA(C,9===C.level?2:C.strategy>=SA||C.level<2?4:0),KA(C,255&C.gzhead.os),C.gzhead.extra&&C.gzhead.extra.length&&(KA(C,255&C.gzhead.extra.length),KA(C,C.gzhead.extra.length>>8&255)),C.gzhead.hcrc&&(A.adler=AA(A.adler,C.pending_buf,C.pending,0)),C.gzindex=0,C.status=69):(KA(C,0),KA(C,0),KA(C,0),KA(C,0),KA(C,0),KA(C,9===C.level?2:C.strategy>=SA||C.level<2?4:0),KA(C,3),C.status=113);else{let I=kA+(C.w_bits-8<<4)<<8,g=-1;g=C.strategy>=SA||C.level<2?0:C.level<6?1:6===C.level?2:3,I|=g<<6,0!==C.strstart&&(I|=32),I+=31-I%31,C.status=113,uA(C,I),0!==C.strstart&&(uA(C,A.adler>>>16),uA(C,65535&A.adler)),A.adler=1}if(69===C.status)if(C.gzhead.extra){for(g=C.pending;C.gzindex<(65535&C.gzhead.extra.length)&&(C.pending!==C.pending_buf_size||(C.gzhead.hcrc&&C.pending>g&&(A.adler=AA(A.adler,C.pending_buf,C.pending-g,g)),fA(A),g=C.pending,C.pending!==C.pending_buf_size));)KA(C,255&C.gzhead.extra[C.gzindex]),C.gzindex++;C.gzhead.hcrc&&C.pending>g&&(A.adler=AA(A.adler,C.pending_buf,C.pending-g,g)),C.gzindex===C.gzhead.extra.length&&(C.gzindex=0,C.status=73)}else C.status=73;if(73===C.status)if(C.gzhead.name){g=C.pending;do{if(C.pending===C.pending_buf_size&&(C.gzhead.hcrc&&C.pending>g&&(A.adler=AA(A.adler,C.pending_buf,C.pending-g,g)),fA(A),g=C.pending,C.pending===C.pending_buf_size)){B=1;break}B=C.gzindex<C.gzhead.name.length?255&C.gzhead.name.charCodeAt(C.gzindex++):0,KA(C,B)}while(0!==B);C.gzhead.hcrc&&C.pending>g&&(A.adler=AA(A.adler,C.pending_buf,C.pending-g,g)),0===B&&(C.gzindex=0,C.status=91)}else C.status=91;if(91===C.status)if(C.gzhead.comment){g=C.pending;do{if(C.pending===C.pending_buf_size&&(C.gzhead.hcrc&&C.pending>g&&(A.adler=AA(A.adler,C.pending_buf,C.pending-g,g)),fA(A),g=C.pending,C.pending===C.pending_buf_size)){B=1;break}B=C.gzindex<C.gzhead.comment.length?255&C.gzhead.comment.charCodeAt(C.gzindex++):0,KA(C,B)}while(0!==B);C.gzhead.hcrc&&C.pending>g&&(A.adler=AA(A.adler,C.pending_buf,C.pending-g,g)),0===B&&(C.status=103)}else C.status=103;if(103===C.status&&(C.gzhead.hcrc?(C.pending+2>C.pending_buf_size&&fA(A),C.pending+2<=C.pending_buf_size&&(KA(C,255&A.adler),KA(C,A.adler>>8&255),A.adler=0,C.status=113)):C.status=113),0!==C.pending){if(fA(A),0===A.avail_out)return C.last_flush=-1,rA}else if(0===A.avail_in&&RA(I)<=RA(Q)&&I!==aA)return FA(A,wA);if(666===C.status&&0!==A.avail_in)return FA(A,wA);if(0!==A.avail_in||0!==C.lookahead||I!==eA&&666!==C.status){let g=C.strategy===SA?((A,I)=>{let g;for(;;){if(0===A.lookahead&&(HA(A),0===A.lookahead)){if(I===eA)return 1;break}if(A.match_length=0,g=EA(A,0,A.window[A.strstart]),A.lookahead--,A.strstart++,g&&(YA(A,!1),0===A.strm.avail_out))return 1}return A.insert=0,I===aA?(YA(A,!0),0===A.strm.avail_out?3:4):A.last_lit&&(YA(A,!1),0===A.strm.avail_out)?1:2})(C,I):C.strategy===cA?((A,I)=>{let g,B,C,Q;const E=A.window;for(;;){if(A.lookahead<=258){if(HA(A),A.lookahead<=258&&I===eA)return 1;if(0===A.lookahead)break}if(A.match_length=0,A.lookahead>=3&&A.strstart>0&&(C=A.strstart-1,B=E[C],B===E[++C]&&B===E[++C]&&B===E[++C])){Q=A.strstart+258;do{}while(B===E[++C]&&B===E[++C]&&B===E[++C]&&B===E[++C]&&B===E[++C]&&B===E[++C]&&B===E[++C]&&B===E[++C]&&C<Q);A.match_length=258-(Q-C),A.match_length>A.lookahead&&(A.match_length=A.lookahead)}if(A.match_length>=3?(g=EA(A,1,A.match_length-3),A.lookahead-=A.match_length,A.strstart+=A.match_length,A.match_length=0):(g=EA(A,0,A.window[A.strstart]),A.lookahead--,A.strstart++),g&&(YA(A,!1),0===A.strm.avail_out))return 1}return A.insert=0,I===aA?(YA(A,!0),0===A.strm.avail_out?3:4):A.last_lit&&(YA(A,!1),0===A.strm.avail_out)?1:2})(C,I):bA[C.level].func(C,I);if(3!==g&&4!==g||(C.status=666),1===g||3===g)return 0===A.avail_out&&(C.last_flush=-1),rA;if(2===g&&(I===tA?iA(C):I!==sA&&(CA(C,0,0,!1),I===oA&&(LA(C.head),0===C.lookahead&&(C.strstart=0,C.block_start=0,C.insert=0))),fA(A),0===A.avail_out))return C.last_flush=-1,rA}return I!==aA?rA:C.wrap<=0?DA:(2===C.wrap?(KA(C,255&A.adler),KA(C,A.adler>>8&255),KA(C,A.adler>>16&255),KA(C,A.adler>>24&255),KA(C,255&A.total_in),KA(C,A.total_in>>8&255),KA(C,A.total_in>>16&255),KA(C,A.total_in>>24&255)):(uA(C,A.adler>>>16),uA(C,65535&A.adler)),fA(A),C.wrap>0&&(C.wrap=-C.wrap),0!==C.pending?rA:DA)},deflateEnd:A=>{if(!A||!A.state)return nA;const I=A.state.status;return 42!==I&&69!==I&&73!==I&&91!==I&&103!==I&&113!==I&&666!==I?FA(A,nA):(A.state=null,113===I?FA(A,hA):rA)},deflateSetDictionary:(A,I)=>{let g=I.length;if(!A||!A.state)return nA;const B=A.state,C=B.wrap;if(2===C||1===C&&42!==B.status||B.lookahead)return nA;if(1===C&&(A.adler=X(A.adler,I,g,0)),B.wrap=0,g>=B.w_size){0===C&&(LA(B.head),B.strstart=0,B.block_start=0,B.insert=0);let A=new Uint8Array(B.w_size);A.set(I.subarray(g-B.w_size,g),0),I=A,g=B.w_size}const Q=A.avail_in,E=A.next_in,i=A.input;for(A.avail_in=g,A.next_in=0,A.input=I,HA(B);B.lookahead>=3;){let A=B.strstart,I=B.lookahead-2;do{B.ins_h=UA(B,B.ins_h,B.window[A+3-1]),B.prev[A&B.w_mask]=B.head[B.ins_h],B.head[B.ins_h]=A,A++}while(--I);B.strstart=A,B.lookahead=2,HA(B)}return B.strstart+=B.lookahead,B.block_start=B.strstart,B.insert=B.lookahead,B.lookahead=0,B.match_length=B.prev_length=2,B.match_available=0,A.next_in=E,A.input=i,A.avail_in=Q,B.wrap=C,rA},deflateInfo:\"pako deflate (from Nodeca project)\"};const PA=(A,I)=>Object.prototype.hasOwnProperty.call(A,I);var vA=function(A){const I=Array.prototype.slice.call(arguments,1);for(;I.length;){const g=I.shift();if(g){if(\"object\"!=typeof g)throw new TypeError(g+\"must be non-object\");for(const I in g)PA(g,I)&&(A[I]=g[I])}}return A},jA=A=>{let I=0;for(let g=0,B=A.length;g<B;g++)I+=A[g].length;const g=new Uint8Array(I);for(let I=0,B=0,C=A.length;I<C;I++){let C=A[I];g.set(C,B),B+=C.length}return g};let WA=!0;try{String.fromCharCode.apply(null,new Uint8Array(1))}catch(A){WA=!1}const VA=new Uint8Array(256);for(let A=0;A<256;A++)VA[A]=A>=252?6:A>=248?5:A>=240?4:A>=224?3:A>=192?2:1;VA[254]=VA[254]=1;var zA=A=>{if(\"function\"==typeof TextEncoder&&TextEncoder.prototype.encode)return(new TextEncoder).encode(A);let I,g,B,C,Q,E=A.length,i=0;for(C=0;C<E;C++)g=A.charCodeAt(C),55296==(64512&g)&&C+1<E&&(B=A.charCodeAt(C+1),56320==(64512&B)&&(g=65536+(g-55296<<10)+(B-56320),C++)),i+=g<128?1:g<2048?2:g<65536?3:4;for(I=new Uint8Array(i),Q=0,C=0;Q<i;C++)g=A.charCodeAt(C),55296==(64512&g)&&C+1<E&&(B=A.charCodeAt(C+1),56320==(64512&B)&&(g=65536+(g-55296<<10)+(B-56320),C++)),g<128?I[Q++]=g:g<2048?(I[Q++]=192|g>>>6,I[Q++]=128|63&g):g<65536?(I[Q++]=224|g>>>12,I[Q++]=128|g>>>6&63,I[Q++]=128|63&g):(I[Q++]=240|g>>>18,I[Q++]=128|g>>>12&63,I[Q++]=128|g>>>6&63,I[Q++]=128|63&g);return I},XA=(A,I)=>{const g=I||A.length;if(\"function\"==typeof TextDecoder&&TextDecoder.prototype.decode)return(new TextDecoder).decode(A.subarray(0,I));let B,C;const Q=new Array(2*g);for(C=0,B=0;B<g;){let I=A[B++];if(I<128){Q[C++]=I;continue}let E=VA[I];if(E>4)Q[C++]=65533,B+=E-1;else{for(I&=2===E?31:3===E?15:7;E>1&&B<g;)I=I<<6|63&A[B++],E--;E>1?Q[C++]=65533:I<65536?Q[C++]=I:(I-=65536,Q[C++]=55296|I>>10&1023,Q[C++]=56320|1023&I)}}return((A,I)=>{if(I<65534&&A.subarray&&WA)return String.fromCharCode.apply(null,A.length===I?A:A.subarray(0,I));let g=\"\";for(let B=0;B<I;B++)g+=String.fromCharCode(A[B]);return g})(Q,C)},$A=(A,I)=>{(I=I||A.length)>A.length&&(I=A.length);let g=I-1;for(;g>=0&&128==(192&A[g]);)g--;return g<0||0===g?I:g+VA[A[g]]>I?g:I};var AI=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg=\"\",this.state=null,this.data_type=2,this.adler=0};const II=Object.prototype.toString,{Z_NO_FLUSH:gI,Z_SYNC_FLUSH:BI,Z_FULL_FLUSH:CI,Z_FINISH:QI,Z_OK:EI,Z_STREAM_END:iI,Z_DEFAULT_COMPRESSION:eI,Z_DEFAULT_STRATEGY:tI,Z_DEFLATED:oI}=gA;function aI(A){this.options=vA({level:eI,method:oI,chunkSize:16384,windowBits:15,memLevel:8,strategy:tI},A||{});let I=this.options;I.raw&&I.windowBits>0?I.windowBits=-I.windowBits:I.gzip&&I.windowBits>0&&I.windowBits<16&&(I.windowBits+=16),this.err=0,this.msg=\"\",this.ended=!1,this.chunks=[],this.strm=new AI,this.strm.avail_out=0;let g=ZA.deflateInit2(this.strm,I.level,I.method,I.windowBits,I.memLevel,I.strategy);if(g!==EI)throw new Error(IA[g]);if(I.header&&ZA.deflateSetHeader(this.strm,I.header),I.dictionary){let A;if(A=\"string\"==typeof I.dictionary?zA(I.dictionary):\"[object ArrayBuffer]\"===II.call(I.dictionary)?new Uint8Array(I.dictionary):I.dictionary,g=ZA.deflateSetDictionary(this.strm,A),g!==EI)throw new Error(IA[g]);this._dict_set=!0}}aI.prototype.push=function(A,I){const g=this.strm,B=this.options.chunkSize;let C,Q;if(this.ended)return!1;for(Q=I===~~I?I:!0===I?QI:gI,\"string\"==typeof A?g.input=zA(A):\"[object ArrayBuffer]\"===II.call(A)?g.input=new Uint8Array(A):g.input=A,g.next_in=0,g.avail_in=g.input.length;;)if(0===g.avail_out&&(g.output=new Uint8Array(B),g.next_out=0,g.avail_out=B),(Q===BI||Q===CI)&&g.avail_out<=6)this.onData(g.output.subarray(0,g.next_out)),g.avail_out=0;else{if(C=ZA.deflate(g,Q),C===iI)return g.next_out>0&&this.onData(g.output.subarray(0,g.next_out)),C=ZA.deflateEnd(this.strm),this.onEnd(C),this.ended=!0,C===EI;if(0!==g.avail_out){if(Q>0&&g.next_out>0)this.onData(g.output.subarray(0,g.next_out)),g.avail_out=0;else if(0===g.avail_in)break}else this.onData(g.output)}return!0},aI.prototype.onData=function(A){this.chunks.push(A)},aI.prototype.onEnd=function(A){A===EI&&(this.result=jA(this.chunks)),this.chunks=[],this.err=A,this.msg=this.strm.msg};var sI=function(A,I){let g,B,C,Q,E,i,e,t,o,a,s,r,D,n,h,w,y,G,S,c,N,d,l,k;const F=A.state;g=A.next_in,l=A.input,B=g+(A.avail_in-5),C=A.next_out,k=A.output,Q=C-(I-A.avail_out),E=C+(A.avail_out-257),i=F.dmax,e=F.wsize,t=F.whave,o=F.wnext,a=F.window,s=F.hold,r=F.bits,D=F.lencode,n=F.distcode,h=(1<<F.lenbits)-1,w=(1<<F.distbits)-1;A:do{r<15&&(s+=l[g++]<<r,r+=8,s+=l[g++]<<r,r+=8),y=D[s&h];I:for(;;){if(G=y>>>24,s>>>=G,r-=G,G=y>>>16&255,0===G)k[C++]=65535&y;else{if(!(16&G)){if(0==(64&G)){y=D[(65535&y)+(s&(1<<G)-1)];continue I}if(32&G){F.mode=12;break A}A.msg=\"invalid literal/length code\",F.mode=30;break A}S=65535&y,G&=15,G&&(r<G&&(s+=l[g++]<<r,r+=8),S+=s&(1<<G)-1,s>>>=G,r-=G),r<15&&(s+=l[g++]<<r,r+=8,s+=l[g++]<<r,r+=8),y=n[s&w];g:for(;;){if(G=y>>>24,s>>>=G,r-=G,G=y>>>16&255,!(16&G)){if(0==(64&G)){y=n[(65535&y)+(s&(1<<G)-1)];continue g}A.msg=\"invalid distance code\",F.mode=30;break A}if(c=65535&y,G&=15,r<G&&(s+=l[g++]<<r,r+=8,r<G&&(s+=l[g++]<<r,r+=8)),c+=s&(1<<G)-1,c>i){A.msg=\"invalid distance too far back\",F.mode=30;break A}if(s>>>=G,r-=G,G=C-Q,c>G){if(G=c-G,G>t&&F.sane){A.msg=\"invalid distance too far back\",F.mode=30;break A}if(N=0,d=a,0===o){if(N+=e-G,G<S){S-=G;do{k[C++]=a[N++]}while(--G);N=C-c,d=k}}else if(o<G){if(N+=e+o-G,G-=o,G<S){S-=G;do{k[C++]=a[N++]}while(--G);if(N=0,o<S){G=o,S-=G;do{k[C++]=a[N++]}while(--G);N=C-c,d=k}}}else if(N+=o-G,G<S){S-=G;do{k[C++]=a[N++]}while(--G);N=C-c,d=k}for(;S>2;)k[C++]=d[N++],k[C++]=d[N++],k[C++]=d[N++],S-=3;S&&(k[C++]=d[N++],S>1&&(k[C++]=d[N++]))}else{N=C-c;do{k[C++]=k[N++],k[C++]=k[N++],k[C++]=k[N++],S-=3}while(S>2);S&&(k[C++]=k[N++],S>1&&(k[C++]=k[N++]))}break}}break}}while(g<B&&C<E);S=r>>3,g-=S,r-=S<<3,s&=(1<<r)-1,A.next_in=g,A.next_out=C,A.avail_in=g<B?B-g+5:5-(g-B),A.avail_out=C<E?E-C+257:257-(C-E),F.hold=s,F.bits=r};const rI=new Uint16Array([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0]),DI=new Uint8Array([16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78]),nI=new Uint16Array([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0]),hI=new Uint8Array([16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64]);var wI=(A,I,g,B,C,Q,E,i)=>{const e=i.bits;let t,o,a,s,r,D,n=0,h=0,w=0,y=0,G=0,S=0,c=0,N=0,d=0,l=0,k=null,F=0;const R=new Uint16Array(16),L=new Uint16Array(16);let U,f,Y,K=null,u=0;for(n=0;n<=15;n++)R[n]=0;for(h=0;h<B;h++)R[I[g+h]]++;for(G=e,y=15;y>=1&&0===R[y];y--);if(G>y&&(G=y),0===y)return C[Q++]=20971520,C[Q++]=20971520,i.bits=1,0;for(w=1;w<y&&0===R[w];w++);for(G<w&&(G=w),N=1,n=1;n<=15;n++)if(N<<=1,N-=R[n],N<0)return-1;if(N>0&&(0===A||1!==y))return-1;for(L[1]=0,n=1;n<15;n++)L[n+1]=L[n]+R[n];for(h=0;h<B;h++)0!==I[g+h]&&(E[L[I[g+h]]++]=h);if(0===A?(k=K=E,D=19):1===A?(k=rI,F-=257,K=DI,u-=257,D=256):(k=nI,K=hI,D=-1),l=0,h=0,n=w,r=Q,S=G,c=0,a=-1,d=1<<G,s=d-1,1===A&&d>852||2===A&&d>592)return 1;for(;;){U=n-c,E[h]<D?(f=0,Y=E[h]):E[h]>D?(f=K[u+E[h]],Y=k[F+E[h]]):(f=96,Y=0),t=1<<n-c,o=1<<S,w=o;do{o-=t,C[r+(l>>c)+o]=U<<24|f<<16|Y|0}while(0!==o);for(t=1<<n-1;l&t;)t>>=1;if(0!==t?(l&=t-1,l+=t):l=0,h++,0==--R[n]){if(n===y)break;n=I[g+E[h]]}if(n>G&&(l&s)!==a){for(0===c&&(c=G),r+=w,S=n-c,N=1<<S;S+c<y&&(N-=R[S+c],!(N<=0));)S++,N<<=1;if(d+=1<<S,1===A&&d>852||2===A&&d>592)return 1;a=l&s,C[a]=G<<24|S<<16|r-Q|0}}return 0!==l&&(C[r+l]=n-c<<24|64<<16|0),i.bits=G,0};const{Z_FINISH:yI,Z_BLOCK:GI,Z_TREES:SI,Z_OK:cI,Z_STREAM_END:NI,Z_NEED_DICT:dI,Z_STREAM_ERROR:lI,Z_DATA_ERROR:kI,Z_MEM_ERROR:FI,Z_BUF_ERROR:RI,Z_DEFLATED:LI}=gA,UI=A=>(A>>>24&255)+(A>>>8&65280)+((65280&A)<<8)+((255&A)<<24);function fI(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new Uint16Array(320),this.work=new Uint16Array(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}const YI=A=>{if(!A||!A.state)return lI;const I=A.state;return A.total_in=A.total_out=I.total=0,A.msg=\"\",I.wrap&&(A.adler=1&I.wrap),I.mode=1,I.last=0,I.havedict=0,I.dmax=32768,I.head=null,I.hold=0,I.bits=0,I.lencode=I.lendyn=new Int32Array(852),I.distcode=I.distdyn=new Int32Array(592),I.sane=1,I.back=-1,cI},KI=A=>{if(!A||!A.state)return lI;const I=A.state;return I.wsize=0,I.whave=0,I.wnext=0,YI(A)},uI=(A,I)=>{let g;if(!A||!A.state)return lI;const B=A.state;return I<0?(g=0,I=-I):(g=1+(I>>4),I<48&&(I&=15)),I&&(I<8||I>15)?lI:(null!==B.window&&B.wbits!==I&&(B.window=null),B.wrap=g,B.wbits=I,KI(A))},MI=(A,I)=>{if(!A)return lI;const g=new fI;A.state=g,g.window=null;const B=uI(A,I);return B!==cI&&(A.state=null),B};let JI,HI,pI=!0;const mI=A=>{if(pI){JI=new Int32Array(512),HI=new Int32Array(32);let I=0;for(;I<144;)A.lens[I++]=8;for(;I<256;)A.lens[I++]=9;for(;I<280;)A.lens[I++]=7;for(;I<288;)A.lens[I++]=8;for(wI(1,A.lens,0,288,JI,0,A.work,{bits:9}),I=0;I<32;)A.lens[I++]=5;wI(2,A.lens,0,32,HI,0,A.work,{bits:5}),pI=!1}A.lencode=JI,A.lenbits=9,A.distcode=HI,A.distbits=5},qI=(A,I,g,B)=>{let C;const Q=A.state;return null===Q.window&&(Q.wsize=1<<Q.wbits,Q.wnext=0,Q.whave=0,Q.window=new Uint8Array(Q.wsize)),B>=Q.wsize?(Q.window.set(I.subarray(g-Q.wsize,g),0),Q.wnext=0,Q.whave=Q.wsize):(C=Q.wsize-Q.wnext,C>B&&(C=B),Q.window.set(I.subarray(g-B,g-B+C),Q.wnext),(B-=C)?(Q.window.set(I.subarray(g-B,g),0),Q.wnext=B,Q.whave=Q.wsize):(Q.wnext+=C,Q.wnext===Q.wsize&&(Q.wnext=0),Q.whave<Q.wsize&&(Q.whave+=C))),0};var bI={inflateReset:KI,inflateReset2:uI,inflateResetKeep:YI,inflateInit:A=>MI(A,15),inflateInit2:MI,inflate:(A,I)=>{let g,B,C,Q,E,i,e,t,o,a,s,r,D,n,h,w,y,G,S,c,N,d,l=0;const k=new Uint8Array(4);let F,R;const L=new Uint8Array([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]);if(!A||!A.state||!A.output||!A.input&&0!==A.avail_in)return lI;g=A.state,12===g.mode&&(g.mode=13),E=A.next_out,C=A.output,e=A.avail_out,Q=A.next_in,B=A.input,i=A.avail_in,t=g.hold,o=g.bits,a=i,s=e,d=cI;A:for(;;)switch(g.mode){case 1:if(0===g.wrap){g.mode=13;break}for(;o<16;){if(0===i)break A;i--,t+=B[Q++]<<o,o+=8}if(2&g.wrap&&35615===t){g.check=0,k[0]=255&t,k[1]=t>>>8&255,g.check=AA(g.check,k,2,0),t=0,o=0,g.mode=2;break}if(g.flags=0,g.head&&(g.head.done=!1),!(1&g.wrap)||(((255&t)<<8)+(t>>8))%31){A.msg=\"incorrect header check\",g.mode=30;break}if((15&t)!==LI){A.msg=\"unknown compression method\",g.mode=30;break}if(t>>>=4,o-=4,N=8+(15&t),0===g.wbits)g.wbits=N;else if(N>g.wbits){A.msg=\"invalid window size\",g.mode=30;break}g.dmax=1<<g.wbits,A.adler=g.check=1,g.mode=512&t?10:12,t=0,o=0;break;case 2:for(;o<16;){if(0===i)break A;i--,t+=B[Q++]<<o,o+=8}if(g.flags=t,(255&g.flags)!==LI){A.msg=\"unknown compression method\",g.mode=30;break}if(57344&g.flags){A.msg=\"unknown header flags set\",g.mode=30;break}g.head&&(g.head.text=t>>8&1),512&g.flags&&(k[0]=255&t,k[1]=t>>>8&255,g.check=AA(g.check,k,2,0)),t=0,o=0,g.mode=3;case 3:for(;o<32;){if(0===i)break A;i--,t+=B[Q++]<<o,o+=8}g.head&&(g.head.time=t),512&g.flags&&(k[0]=255&t,k[1]=t>>>8&255,k[2]=t>>>16&255,k[3]=t>>>24&255,g.check=AA(g.check,k,4,0)),t=0,o=0,g.mode=4;case 4:for(;o<16;){if(0===i)break A;i--,t+=B[Q++]<<o,o+=8}g.head&&(g.head.xflags=255&t,g.head.os=t>>8),512&g.flags&&(k[0]=255&t,k[1]=t>>>8&255,g.check=AA(g.check,k,2,0)),t=0,o=0,g.mode=5;case 5:if(1024&g.flags){for(;o<16;){if(0===i)break A;i--,t+=B[Q++]<<o,o+=8}g.length=t,g.head&&(g.head.extra_len=t),512&g.flags&&(k[0]=255&t,k[1]=t>>>8&255,g.check=AA(g.check,k,2,0)),t=0,o=0}else g.head&&(g.head.extra=null);g.mode=6;case 6:if(1024&g.flags&&(r=g.length,r>i&&(r=i),r&&(g.head&&(N=g.head.extra_len-g.length,g.head.extra||(g.head.extra=new Uint8Array(g.head.extra_len)),g.head.extra.set(B.subarray(Q,Q+r),N)),512&g.flags&&(g.check=AA(g.check,B,r,Q)),i-=r,Q+=r,g.length-=r),g.length))break A;g.length=0,g.mode=7;case 7:if(2048&g.flags){if(0===i)break A;r=0;do{N=B[Q+r++],g.head&&N&&g.length<65536&&(g.head.name+=String.fromCharCode(N))}while(N&&r<i);if(512&g.flags&&(g.check=AA(g.check,B,r,Q)),i-=r,Q+=r,N)break A}else g.head&&(g.head.name=null);g.length=0,g.mode=8;case 8:if(4096&g.flags){if(0===i)break A;r=0;do{N=B[Q+r++],g.head&&N&&g.length<65536&&(g.head.comment+=String.fromCharCode(N))}while(N&&r<i);if(512&g.flags&&(g.check=AA(g.check,B,r,Q)),i-=r,Q+=r,N)break A}else g.head&&(g.head.comment=null);g.mode=9;case 9:if(512&g.flags){for(;o<16;){if(0===i)break A;i--,t+=B[Q++]<<o,o+=8}if(t!==(65535&g.check)){A.msg=\"header crc mismatch\",g.mode=30;break}t=0,o=0}g.head&&(g.head.hcrc=g.flags>>9&1,g.head.done=!0),A.adler=g.check=0,g.mode=12;break;case 10:for(;o<32;){if(0===i)break A;i--,t+=B[Q++]<<o,o+=8}A.adler=g.check=UI(t),t=0,o=0,g.mode=11;case 11:if(0===g.havedict)return A.next_out=E,A.avail_out=e,A.next_in=Q,A.avail_in=i,g.hold=t,g.bits=o,dI;A.adler=g.check=1,g.mode=12;case 12:if(I===GI||I===SI)break A;case 13:if(g.last){t>>>=7&o,o-=7&o,g.mode=27;break}for(;o<3;){if(0===i)break A;i--,t+=B[Q++]<<o,o+=8}switch(g.last=1&t,t>>>=1,o-=1,3&t){case 0:g.mode=14;break;case 1:if(mI(g),g.mode=20,I===SI){t>>>=2,o-=2;break A}break;case 2:g.mode=17;break;case 3:A.msg=\"invalid block type\",g.mode=30}t>>>=2,o-=2;break;case 14:for(t>>>=7&o,o-=7&o;o<32;){if(0===i)break A;i--,t+=B[Q++]<<o,o+=8}if((65535&t)!=(t>>>16^65535)){A.msg=\"invalid stored block lengths\",g.mode=30;break}if(g.length=65535&t,t=0,o=0,g.mode=15,I===SI)break A;case 15:g.mode=16;case 16:if(r=g.length,r){if(r>i&&(r=i),r>e&&(r=e),0===r)break A;C.set(B.subarray(Q,Q+r),E),i-=r,Q+=r,e-=r,E+=r,g.length-=r;break}g.mode=12;break;case 17:for(;o<14;){if(0===i)break A;i--,t+=B[Q++]<<o,o+=8}if(g.nlen=257+(31&t),t>>>=5,o-=5,g.ndist=1+(31&t),t>>>=5,o-=5,g.ncode=4+(15&t),t>>>=4,o-=4,g.nlen>286||g.ndist>30){A.msg=\"too many length or distance symbols\",g.mode=30;break}g.have=0,g.mode=18;case 18:for(;g.have<g.ncode;){for(;o<3;){if(0===i)break A;i--,t+=B[Q++]<<o,o+=8}g.lens[L[g.have++]]=7&t,t>>>=3,o-=3}for(;g.have<19;)g.lens[L[g.have++]]=0;if(g.lencode=g.lendyn,g.lenbits=7,F={bits:g.lenbits},d=wI(0,g.lens,0,19,g.lencode,0,g.work,F),g.lenbits=F.bits,d){A.msg=\"invalid code lengths set\",g.mode=30;break}g.have=0,g.mode=19;case 19:for(;g.have<g.nlen+g.ndist;){for(;l=g.lencode[t&(1<<g.lenbits)-1],h=l>>>24,w=l>>>16&255,y=65535&l,!(h<=o);){if(0===i)break A;i--,t+=B[Q++]<<o,o+=8}if(y<16)t>>>=h,o-=h,g.lens[g.have++]=y;else{if(16===y){for(R=h+2;o<R;){if(0===i)break A;i--,t+=B[Q++]<<o,o+=8}if(t>>>=h,o-=h,0===g.have){A.msg=\"invalid bit length repeat\",g.mode=30;break}N=g.lens[g.have-1],r=3+(3&t),t>>>=2,o-=2}else if(17===y){for(R=h+3;o<R;){if(0===i)break A;i--,t+=B[Q++]<<o,o+=8}t>>>=h,o-=h,N=0,r=3+(7&t),t>>>=3,o-=3}else{for(R=h+7;o<R;){if(0===i)break A;i--,t+=B[Q++]<<o,o+=8}t>>>=h,o-=h,N=0,r=11+(127&t),t>>>=7,o-=7}if(g.have+r>g.nlen+g.ndist){A.msg=\"invalid bit length repeat\",g.mode=30;break}for(;r--;)g.lens[g.have++]=N}}if(30===g.mode)break;if(0===g.lens[256]){A.msg=\"invalid code -- missing end-of-block\",g.mode=30;break}if(g.lenbits=9,F={bits:g.lenbits},d=wI(1,g.lens,0,g.nlen,g.lencode,0,g.work,F),g.lenbits=F.bits,d){A.msg=\"invalid literal/lengths set\",g.mode=30;break}if(g.distbits=6,g.distcode=g.distdyn,F={bits:g.distbits},d=wI(2,g.lens,g.nlen,g.ndist,g.distcode,0,g.work,F),g.distbits=F.bits,d){A.msg=\"invalid distances set\",g.mode=30;break}if(g.mode=20,I===SI)break A;case 20:g.mode=21;case 21:if(i>=6&&e>=258){A.next_out=E,A.avail_out=e,A.next_in=Q,A.avail_in=i,g.hold=t,g.bits=o,sI(A,s),E=A.next_out,C=A.output,e=A.avail_out,Q=A.next_in,B=A.input,i=A.avail_in,t=g.hold,o=g.bits,12===g.mode&&(g.back=-1);break}for(g.back=0;l=g.lencode[t&(1<<g.lenbits)-1],h=l>>>24,w=l>>>16&255,y=65535&l,!(h<=o);){if(0===i)break A;i--,t+=B[Q++]<<o,o+=8}if(w&&0==(240&w)){for(G=h,S=w,c=y;l=g.lencode[c+((t&(1<<G+S)-1)>>G)],h=l>>>24,w=l>>>16&255,y=65535&l,!(G+h<=o);){if(0===i)break A;i--,t+=B[Q++]<<o,o+=8}t>>>=G,o-=G,g.back+=G}if(t>>>=h,o-=h,g.back+=h,g.length=y,0===w){g.mode=26;break}if(32&w){g.back=-1,g.mode=12;break}if(64&w){A.msg=\"invalid literal/length code\",g.mode=30;break}g.extra=15&w,g.mode=22;case 22:if(g.extra){for(R=g.extra;o<R;){if(0===i)break A;i--,t+=B[Q++]<<o,o+=8}g.length+=t&(1<<g.extra)-1,t>>>=g.extra,o-=g.extra,g.back+=g.extra}g.was=g.length,g.mode=23;case 23:for(;l=g.distcode[t&(1<<g.distbits)-1],h=l>>>24,w=l>>>16&255,y=65535&l,!(h<=o);){if(0===i)break A;i--,t+=B[Q++]<<o,o+=8}if(0==(240&w)){for(G=h,S=w,c=y;l=g.distcode[c+((t&(1<<G+S)-1)>>G)],h=l>>>24,w=l>>>16&255,y=65535&l,!(G+h<=o);){if(0===i)break A;i--,t+=B[Q++]<<o,o+=8}t>>>=G,o-=G,g.back+=G}if(t>>>=h,o-=h,g.back+=h,64&w){A.msg=\"invalid distance code\",g.mode=30;break}g.offset=y,g.extra=15&w,g.mode=24;case 24:if(g.extra){for(R=g.extra;o<R;){if(0===i)break A;i--,t+=B[Q++]<<o,o+=8}g.offset+=t&(1<<g.extra)-1,t>>>=g.extra,o-=g.extra,g.back+=g.extra}if(g.offset>g.dmax){A.msg=\"invalid distance too far back\",g.mode=30;break}g.mode=25;case 25:if(0===e)break A;if(r=s-e,g.offset>r){if(r=g.offset-r,r>g.whave&&g.sane){A.msg=\"invalid distance too far back\",g.mode=30;break}r>g.wnext?(r-=g.wnext,D=g.wsize-r):D=g.wnext-r,r>g.length&&(r=g.length),n=g.window}else n=C,D=E-g.offset,r=g.length;r>e&&(r=e),e-=r,g.length-=r;do{C[E++]=n[D++]}while(--r);0===g.length&&(g.mode=21);break;case 26:if(0===e)break A;C[E++]=g.length,e--,g.mode=21;break;case 27:if(g.wrap){for(;o<32;){if(0===i)break A;i--,t|=B[Q++]<<o,o+=8}if(s-=e,A.total_out+=s,g.total+=s,s&&(A.adler=g.check=g.flags?AA(g.check,C,s,E-s):X(g.check,C,s,E-s)),s=e,(g.flags?t:UI(t))!==g.check){A.msg=\"incorrect data check\",g.mode=30;break}t=0,o=0}g.mode=28;case 28:if(g.wrap&&g.flags){for(;o<32;){if(0===i)break A;i--,t+=B[Q++]<<o,o+=8}if(t!==(4294967295&g.total)){A.msg=\"incorrect length check\",g.mode=30;break}t=0,o=0}g.mode=29;case 29:d=NI;break A;case 30:d=kI;break A;case 31:return FI;default:return lI}return A.next_out=E,A.avail_out=e,A.next_in=Q,A.avail_in=i,g.hold=t,g.bits=o,(g.wsize||s!==A.avail_out&&g.mode<30&&(g.mode<27||I!==yI))&&qI(A,A.output,A.next_out,s-A.avail_out),a-=A.avail_in,s-=A.avail_out,A.total_in+=a,A.total_out+=s,g.total+=s,g.wrap&&s&&(A.adler=g.check=g.flags?AA(g.check,C,s,A.next_out-s):X(g.check,C,s,A.next_out-s)),A.data_type=g.bits+(g.last?64:0)+(12===g.mode?128:0)+(20===g.mode||15===g.mode?256:0),(0===a&&0===s||I===yI)&&d===cI&&(d=RI),d},inflateEnd:A=>{if(!A||!A.state)return lI;let I=A.state;return I.window&&(I.window=null),A.state=null,cI},inflateGetHeader:(A,I)=>{if(!A||!A.state)return lI;const g=A.state;return 0==(2&g.wrap)?lI:(g.head=I,I.done=!1,cI)},inflateSetDictionary:(A,I)=>{const g=I.length;let B,C,Q;return A&&A.state?(B=A.state,0!==B.wrap&&11!==B.mode?lI:11===B.mode&&(C=1,C=X(C,I,g,0),C!==B.check)?kI:(Q=qI(A,I,g,g),Q?(B.mode=31,FI):(B.havedict=1,cI))):lI},inflateInfo:\"pako inflate (from Nodeca project)\"};var xI=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name=\"\",this.comment=\"\",this.hcrc=0,this.done=!1};const OI=Object.prototype.toString,{Z_NO_FLUSH:TI,Z_FINISH:_I,Z_OK:ZI,Z_STREAM_END:PI,Z_NEED_DICT:vI,Z_STREAM_ERROR:jI,Z_DATA_ERROR:WI,Z_MEM_ERROR:VI}=gA;function zI(A){this.options=vA({chunkSize:65536,windowBits:15,to:\"\"},A||{});const I=this.options;I.raw&&I.windowBits>=0&&I.windowBits<16&&(I.windowBits=-I.windowBits,0===I.windowBits&&(I.windowBits=-15)),!(I.windowBits>=0&&I.windowBits<16)||A&&A.windowBits||(I.windowBits+=32),I.windowBits>15&&I.windowBits<48&&0==(15&I.windowBits)&&(I.windowBits|=15),this.err=0,this.msg=\"\",this.ended=!1,this.chunks=[],this.strm=new AI,this.strm.avail_out=0;let g=bI.inflateInit2(this.strm,I.windowBits);if(g!==ZI)throw new Error(IA[g]);if(this.header=new xI,bI.inflateGetHeader(this.strm,this.header),I.dictionary&&(\"string\"==typeof I.dictionary?I.dictionary=zA(I.dictionary):\"[object ArrayBuffer]\"===OI.call(I.dictionary)&&(I.dictionary=new Uint8Array(I.dictionary)),I.raw&&(g=bI.inflateSetDictionary(this.strm,I.dictionary),g!==ZI)))throw new Error(IA[g])}function XI(A,I){const g=new zI(I);if(g.push(A),g.err)throw g.msg||IA[g.err];return g.result}zI.prototype.push=function(A,I){const g=this.strm,B=this.options.chunkSize,C=this.options.dictionary;let Q,E,i;if(this.ended)return!1;for(E=I===~~I?I:!0===I?_I:TI,\"[object ArrayBuffer]\"===OI.call(A)?g.input=new Uint8Array(A):g.input=A,g.next_in=0,g.avail_in=g.input.length;;){for(0===g.avail_out&&(g.output=new Uint8Array(B),g.next_out=0,g.avail_out=B),Q=bI.inflate(g,E),Q===vI&&C&&(Q=bI.inflateSetDictionary(g,C),Q===ZI?Q=bI.inflate(g,E):Q===WI&&(Q=vI));g.avail_in>0&&Q===PI&&g.state.wrap>0&&0!==A[g.next_in];)bI.inflateReset(g),Q=bI.inflate(g,E);switch(Q){case jI:case WI:case vI:case VI:return this.onEnd(Q),this.ended=!0,!1}if(i=g.avail_out,g.next_out&&(0===g.avail_out||Q===PI))if(\"string\"===this.options.to){let A=$A(g.output,g.next_out),I=g.next_out-A,C=XA(g.output,A);g.next_out=I,g.avail_out=B-I,I&&g.output.set(g.output.subarray(A,A+I),0),this.onData(C)}else this.onData(g.output.length===g.next_out?g.output:g.output.subarray(0,g.next_out));if(Q!==ZI||0!==i){if(Q===PI)return Q=bI.inflateEnd(this.strm),this.onEnd(Q),this.ended=!0,!0;if(0===g.avail_in)break}}return!0},zI.prototype.onData=function(A){this.chunks.push(A)},zI.prototype.onEnd=function(A){A===ZI&&(\"string\"===this.options.to?this.result=this.chunks.join(\"\"):this.result=jA(this.chunks)),this.chunks=[],this.err=A,this.msg=this.strm.msg};var $I={Inflate:zI,inflate:XI,inflateRaw:function(A,I){return(I=I||{}).raw=!0,XI(A,I)},ungzip:XI,constants:gA};const{Inflate:Ag,inflate:Ig,inflateRaw:gg,ungzip:Bg}=$I;var Cg=Ig;var Qg=Object.freeze({__proto__:null,default:class extends i{decodeBlock(A){return Cg(new Uint8Array(A)).buffer}}});var Eg,ig=Object.freeze({__proto__:null,default:class extends i{decodeBlock(A){const I=new DataView(A),g=[];for(let B=0;B<A.byteLength;++B){let A=I.getInt8(B);if(A<0){const C=I.getUint8(B+1);A=-A;for(let I=0;I<=A;++I)g.push(C);B+=1}else{for(let C=0;C<=A;++C)g.push(I.getUint8(B+C+1));B+=A+1}}return new Uint8Array(g).buffer}}}),eg={exports:{}};Eg=eg,\n/* Copyright 2015-2021 Esri. Licensed under the Apache License, Version 2.0 (the \"License\"); you may not use this file except in compliance with the License. You may obtain a copy of the License at http://www.apache.org/licenses/LICENSE-2.0 @preserve */\nfunction(){var A,I,g,B,C,Q,E,i,e,t,o,a,s,r,D,n,h=(A={defaultNoDataValue:-34027999387901484e22,decode:function(Q,E){var i=(E=E||{}).encodedMaskData||null===E.encodedMaskData,e=C(Q,E.inputOffset||0,i),t=null!==E.noDataValue?E.noDataValue:A.defaultNoDataValue,o=I(e,E.pixelType||Float32Array,E.encodedMaskData,t,E.returnMask),a={width:e.width,height:e.height,pixelData:o.resultPixels,minValue:o.minValue,maxValue:e.pixels.maxValue,noDataValue:t};return o.resultMask&&(a.maskData=o.resultMask),E.returnEncodedMask&&e.mask&&(a.encodedMaskData=e.mask.bitset?e.mask.bitset:null),E.returnFileInfo&&(a.fileInfo=g(e),E.computeUsedBitDepths&&(a.fileInfo.bitDepths=B(e))),a}},I=function(A,I,g,B,C){var E,i,e,t=0,o=A.pixels.numBlocksX,a=A.pixels.numBlocksY,s=Math.floor(A.width/o),r=Math.floor(A.height/a),D=2*A.maxZError,n=Number.MAX_VALUE;g=g||(A.mask?A.mask.bitset:null),i=new I(A.width*A.height),C&&g&&(e=new Uint8Array(A.width*A.height));for(var h,w,y=new Float32Array(s*r),G=0;G<=a;G++){var S=G!==a?r:A.height%a;if(0!==S)for(var c=0;c<=o;c++){var N=c!==o?s:A.width%o;if(0!==N){var d,l,k,F,R=G*A.width*r+c*s,L=A.width-N,U=A.pixels.blocks[t];if(U.encoding<2?(0===U.encoding?d=U.rawData:(Q(U.stuffedData,U.bitsPerPixel,U.numValidPixels,U.offset,D,y,A.pixels.maxValue),d=y),l=0):k=2===U.encoding?0:U.offset,g)for(w=0;w<S;w++){for(7&R&&(F=g[R>>3],F<<=7&R),h=0;h<N;h++)7&R||(F=g[R>>3]),128&F?(e&&(e[R]=1),n=n>(E=U.encoding<2?d[l++]:k)?E:n,i[R++]=E):(e&&(e[R]=0),i[R++]=B),F<<=1;R+=L}else if(U.encoding<2)for(w=0;w<S;w++){for(h=0;h<N;h++)n=n>(E=d[l++])?E:n,i[R++]=E;R+=L}else for(n=n>k?k:n,w=0;w<S;w++){for(h=0;h<N;h++)i[R++]=k;R+=L}if(1===U.encoding&&l!==U.numValidPixels)throw\"Block and Mask do not match\";t++}}}return{resultPixels:i,resultMask:e,minValue:n}},g=function(A){return{fileIdentifierString:A.fileIdentifierString,fileVersion:A.fileVersion,imageType:A.imageType,height:A.height,width:A.width,maxZError:A.maxZError,eofOffset:A.eofOffset,mask:A.mask?{numBlocksX:A.mask.numBlocksX,numBlocksY:A.mask.numBlocksY,numBytes:A.mask.numBytes,maxValue:A.mask.maxValue}:null,pixels:{numBlocksX:A.pixels.numBlocksX,numBlocksY:A.pixels.numBlocksY,numBytes:A.pixels.numBytes,maxValue:A.pixels.maxValue,noDataValue:A.noDataValue}}},B=function(A){for(var I=A.pixels.numBlocksX*A.pixels.numBlocksY,g={},B=0;B<I;B++){var C=A.pixels.blocks[B];0===C.encoding?g.float32=!0:1===C.encoding?g[C.bitsPerPixel]=!0:g[0]=!0}return Object.keys(g)},C=function(A,I,g){var B={},C=new Uint8Array(A,I,10);if(B.fileIdentifierString=String.fromCharCode.apply(null,C),\"CntZImage\"!==B.fileIdentifierString.trim())throw\"Unexpected file identifier string: \"+B.fileIdentifierString;I+=10;var Q=new DataView(A,I,24);if(B.fileVersion=Q.getInt32(0,!0),B.imageType=Q.getInt32(4,!0),B.height=Q.getUint32(8,!0),B.width=Q.getUint32(12,!0),B.maxZError=Q.getFloat64(16,!0),I+=24,!g)if(Q=new DataView(A,I,16),B.mask={},B.mask.numBlocksY=Q.getUint32(0,!0),B.mask.numBlocksX=Q.getUint32(4,!0),B.mask.numBytes=Q.getUint32(8,!0),B.mask.maxValue=Q.getFloat32(12,!0),I+=16,B.mask.numBytes>0){var E=new Uint8Array(Math.ceil(B.width*B.height/8)),i=(Q=new DataView(A,I,B.mask.numBytes)).getInt16(0,!0),e=2,t=0;do{if(i>0)for(;i--;)E[t++]=Q.getUint8(e++);else{var o=Q.getUint8(e++);for(i=-i;i--;)E[t++]=o}i=Q.getInt16(e,!0),e+=2}while(e<B.mask.numBytes);if(-32768!==i||t<E.length)throw\"Unexpected end of mask RLE encoding\";B.mask.bitset=E,I+=B.mask.numBytes}else 0==(B.mask.numBytes|B.mask.numBlocksY|B.mask.maxValue)&&(B.mask.bitset=new Uint8Array(Math.ceil(B.width*B.height/8)));Q=new DataView(A,I,16),B.pixels={},B.pixels.numBlocksY=Q.getUint32(0,!0),B.pixels.numBlocksX=Q.getUint32(4,!0),B.pixels.numBytes=Q.getUint32(8,!0),B.pixels.maxValue=Q.getFloat32(12,!0),I+=16;var a=B.pixels.numBlocksX,s=B.pixels.numBlocksY,r=a+(B.width%a>0?1:0),D=s+(B.height%s>0?1:0);B.pixels.blocks=new Array(r*D);for(var n=0,h=0;h<D;h++)for(var w=0;w<r;w++){var y=0,G=A.byteLength-I;Q=new DataView(A,I,Math.min(10,G));var S={};B.pixels.blocks[n++]=S;var c=Q.getUint8(0);if(y++,S.encoding=63&c,S.encoding>3)throw\"Invalid block encoding (\"+S.encoding+\")\";if(2!==S.encoding){if(0!==c&&2!==c){if(c>>=6,S.offsetType=c,2===c)S.offset=Q.getInt8(1),y++;else if(1===c)S.offset=Q.getInt16(1,!0),y+=2;else{if(0!==c)throw\"Invalid block offset type\";S.offset=Q.getFloat32(1,!0),y+=4}if(1===S.encoding)if(c=Q.getUint8(y),y++,S.bitsPerPixel=63&c,c>>=6,S.numValidPixelsType=c,2===c)S.numValidPixels=Q.getUint8(y),y++;else if(1===c)S.numValidPixels=Q.getUint16(y,!0),y+=2;else{if(0!==c)throw\"Invalid valid pixel count type\";S.numValidPixels=Q.getUint32(y,!0),y+=4}}var N;if(I+=y,3!==S.encoding)if(0===S.encoding){var d=(B.pixels.numBytes-1)/4;if(d!==Math.floor(d))throw\"uncompressed block has invalid length\";N=new ArrayBuffer(4*d),new Uint8Array(N).set(new Uint8Array(A,I,4*d));var l=new Float32Array(N);S.rawData=l,I+=4*d}else if(1===S.encoding){var k=Math.ceil(S.numValidPixels*S.bitsPerPixel/8),F=Math.ceil(k/4);N=new ArrayBuffer(4*F),new Uint8Array(N).set(new Uint8Array(A,I,k)),S.stuffedData=new Uint32Array(N),I+=k}}else I++}return B.eofOffset=I,B},Q=function(A,I,g,B,C,Q,E){var i,e,t,o=(1<<I)-1,a=0,s=0,r=Math.ceil((E-B)/C),D=4*A.length-Math.ceil(I*g/8);for(A[A.length-1]<<=8*D,i=0;i<g;i++){if(0===s&&(t=A[a++],s=32),s>=I)e=t>>>s-I&o,s-=I;else{var n=I-s;e=(t&o)<<n&o,e+=(t=A[a++])>>>(s=32-n)}Q[i]=e<r?B+e*C:E}return Q},A),w=(E=function(A,I,g,B,C,Q,E,i){var e,t,o,a,s,r=(1<<g)-1,D=0,n=0,h=4*A.length-Math.ceil(g*B/8);if(A[A.length-1]<<=8*h,C)for(e=0;e<B;e++)0===n&&(o=A[D++],n=32),n>=g?(t=o>>>n-g&r,n-=g):(t=(o&r)<<(a=g-n)&r,t+=(o=A[D++])>>>(n=32-a)),I[e]=C[t];else for(s=Math.ceil((i-Q)/E),e=0;e<B;e++)0===n&&(o=A[D++],n=32),n>=g?(t=o>>>n-g&r,n-=g):(t=(o&r)<<(a=g-n)&r,t+=(o=A[D++])>>>(n=32-a)),I[e]=t<s?Q+t*E:i},i=function(A,I,g,B,C,Q){var E,i=(1<<I)-1,e=0,t=0,o=0,a=0,s=0,r=[],D=4*A.length-Math.ceil(I*g/8);A[A.length-1]<<=8*D;var n=Math.ceil((Q-B)/C);for(t=0;t<g;t++)0===a&&(E=A[e++],a=32),a>=I?(s=E>>>a-I&i,a-=I):(s=(E&i)<<(o=I-a)&i,s+=(E=A[e++])>>>(a=32-o)),r[t]=s<n?B+s*C:Q;return r.unshift(B),r},e=function(A,I,g,B,C,Q,E,i){var e,t,o,a,s=(1<<g)-1,r=0,D=0,n=0;if(C)for(e=0;e<B;e++)0===D&&(o=A[r++],D=32,n=0),D>=g?(t=o>>>n&s,D-=g,n+=g):(t=o>>>n&s,D=32-(a=g-D),t|=((o=A[r++])&(1<<a)-1)<<g-a,n=a),I[e]=C[t];else{var h=Math.ceil((i-Q)/E);for(e=0;e<B;e++)0===D&&(o=A[r++],D=32,n=0),D>=g?(t=o>>>n&s,D-=g,n+=g):(t=o>>>n&s,D=32-(a=g-D),t|=((o=A[r++])&(1<<a)-1)<<g-a,n=a),I[e]=t<h?Q+t*E:i}return I},t=function(A,I,g,B,C,Q){var E,i=(1<<I)-1,e=0,t=0,o=0,a=0,s=0,r=0,D=[],n=Math.ceil((Q-B)/C);for(t=0;t<g;t++)0===a&&(E=A[e++],a=32,r=0),a>=I?(s=E>>>r&i,a-=I,r+=I):(s=E>>>r&i,a=32-(o=I-a),s|=((E=A[e++])&(1<<o)-1)<<I-o,r=o),D[t]=s<n?B+s*C:Q;return D.unshift(B),D},o=function(A,I,g,B){var C,Q,E,i,e=(1<<g)-1,t=0,o=0,a=4*A.length-Math.ceil(g*B/8);for(A[A.length-1]<<=8*a,C=0;C<B;C++)0===o&&(E=A[t++],o=32),o>=g?(Q=E>>>o-g&e,o-=g):(Q=(E&e)<<(i=g-o)&e,Q+=(E=A[t++])>>>(o=32-i)),I[C]=Q;return I},a=function(A,I,g,B){var C,Q,E,i,e=(1<<g)-1,t=0,o=0,a=0;for(C=0;C<B;C++)0===o&&(E=A[t++],o=32,a=0),o>=g?(Q=E>>>a&e,o-=g,a+=g):(Q=E>>>a&e,o=32-(i=g-o),Q|=((E=A[t++])&(1<<i)-1)<<g-i,a=i),I[C]=Q;return I},s={HUFFMAN_LUT_BITS_MAX:12,computeChecksumFletcher32:function(A){for(var I=65535,g=65535,B=A.length,C=Math.floor(B/2),Q=0;C;){var E=C>=359?359:C;C-=E;do{I+=A[Q++]<<8,g+=I+=A[Q++]}while(--E);I=(65535&I)+(I>>>16),g=(65535&g)+(g>>>16)}return 1&B&&(g+=I+=A[Q]<<8),((g=(65535&g)+(g>>>16))<<16|(I=(65535&I)+(I>>>16)))>>>0},readHeaderInfo:function(A,I){var g=I.ptr,B=new Uint8Array(A,g,6),C={};if(C.fileIdentifierString=String.fromCharCode.apply(null,B),0!==C.fileIdentifierString.lastIndexOf(\"Lerc2\",0))throw\"Unexpected file identifier string (expect Lerc2 ): \"+C.fileIdentifierString;g+=6;var Q,E=new DataView(A,g,8),i=E.getInt32(0,!0);if(C.fileVersion=i,g+=4,i>=3&&(C.checksum=E.getUint32(4,!0),g+=4),E=new DataView(A,g,12),C.height=E.getUint32(0,!0),C.width=E.getUint32(4,!0),g+=8,i>=4?(C.numDims=E.getUint32(8,!0),g+=4):C.numDims=1,E=new DataView(A,g,40),C.numValidPixel=E.getUint32(0,!0),C.microBlockSize=E.getInt32(4,!0),C.blobSize=E.getInt32(8,!0),C.imageType=E.getInt32(12,!0),C.maxZError=E.getFloat64(16,!0),C.zMin=E.getFloat64(24,!0),C.zMax=E.getFloat64(32,!0),g+=40,I.headerInfo=C,I.ptr=g,i>=3&&(Q=i>=4?52:48,this.computeChecksumFletcher32(new Uint8Array(A,g-Q,C.blobSize-14))!==C.checksum))throw\"Checksum failed.\";return!0},checkMinMaxRanges:function(A,I){var g=I.headerInfo,B=this.getDataTypeArray(g.imageType),C=g.numDims*this.getDataTypeSize(g.imageType),Q=this.readSubArray(A,I.ptr,B,C),E=this.readSubArray(A,I.ptr+C,B,C);I.ptr+=2*C;var i,e=!0;for(i=0;i<g.numDims;i++)if(Q[i]!==E[i]){e=!1;break}return g.minValues=Q,g.maxValues=E,e},readSubArray:function(A,I,g,B){var C;if(g===Uint8Array)C=new Uint8Array(A,I,B);else{var Q=new ArrayBuffer(B);new Uint8Array(Q).set(new Uint8Array(A,I,B)),C=new g(Q)}return C},readMask:function(A,I){var g,B,C=I.ptr,Q=I.headerInfo,E=Q.width*Q.height,i=Q.numValidPixel,e=new DataView(A,C,4),t={};if(t.numBytes=e.getUint32(0,!0),C+=4,(0===i||E===i)&&0!==t.numBytes)throw\"invalid mask\";if(0===i)g=new Uint8Array(Math.ceil(E/8)),t.bitset=g,B=new Uint8Array(E),I.pixels.resultMask=B,C+=t.numBytes;else if(t.numBytes>0){g=new Uint8Array(Math.ceil(E/8));var o=(e=new DataView(A,C,t.numBytes)).getInt16(0,!0),a=2,s=0,r=0;do{if(o>0)for(;o--;)g[s++]=e.getUint8(a++);else for(r=e.getUint8(a++),o=-o;o--;)g[s++]=r;o=e.getInt16(a,!0),a+=2}while(a<t.numBytes);if(-32768!==o||s<g.length)throw\"Unexpected end of mask RLE encoding\";B=new Uint8Array(E);var D=0,n=0;for(n=0;n<E;n++)7&n?(D=g[n>>3],D<<=7&n):D=g[n>>3],128&D&&(B[n]=1);I.pixels.resultMask=B,t.bitset=g,C+=t.numBytes}return I.ptr=C,I.mask=t,!0},readDataOneSweep:function(A,I,g,B){var C,Q=I.ptr,E=I.headerInfo,i=E.numDims,e=E.width*E.height,t=E.imageType,o=E.numValidPixel*s.getDataTypeSize(t)*i,a=I.pixels.resultMask;if(g===Uint8Array)C=new Uint8Array(A,Q,o);else{var r=new ArrayBuffer(o);new Uint8Array(r).set(new Uint8Array(A,Q,o)),C=new g(r)}if(C.length===e*i)I.pixels.resultPixels=B?s.swapDimensionOrder(C,e,i,g,!0):C;else{I.pixels.resultPixels=new g(e*i);var D=0,n=0,h=0,w=0;if(i>1){if(B){for(n=0;n<e;n++)if(a[n])for(w=n,h=0;h<i;h++,w+=e)I.pixels.resultPixels[w]=C[D++]}else for(n=0;n<e;n++)if(a[n])for(w=n*i,h=0;h<i;h++)I.pixels.resultPixels[w+h]=C[D++]}else for(n=0;n<e;n++)a[n]&&(I.pixels.resultPixels[n]=C[D++])}return Q+=o,I.ptr=Q,!0},readHuffmanTree:function(A,I){var g=this.HUFFMAN_LUT_BITS_MAX,B=new DataView(A,I.ptr,16);if(I.ptr+=16,B.getInt32(0,!0)<2)throw\"unsupported Huffman version\";var C=B.getInt32(4,!0),Q=B.getInt32(8,!0),E=B.getInt32(12,!0);if(Q>=E)return!1;var i=new Uint32Array(E-Q);s.decodeBits(A,I,i);var e,t,o,a,D=[];for(e=Q;e<E;e++)D[t=e-(e<C?0:C)]={first:i[e-Q],second:null};var n=A.byteLength-I.ptr,h=Math.ceil(n/4),w=new ArrayBuffer(4*h);new Uint8Array(w).set(new Uint8Array(A,I.ptr,n));var y,G=new Uint32Array(w),S=0,c=0;for(y=G[0],e=Q;e<E;e++)(a=D[t=e-(e<C?0:C)].first)>0&&(D[t].second=y<<S>>>32-a,32-S>=a?32===(S+=a)&&(S=0,y=G[++c]):(S+=a-32,y=G[++c],D[t].second|=y>>>32-S));var N=0,d=0,l=new r;for(e=0;e<D.length;e++)void 0!==D[e]&&(N=Math.max(N,D[e].first));d=N>=g?g:N;var k,F,R,L,U,f=[];for(e=Q;e<E;e++)if((a=D[t=e-(e<C?0:C)].first)>0)if(k=[a,t],a<=d)for(F=D[t].second<<d-a,R=1<<d-a,o=0;o<R;o++)f[F|o]=k;else for(F=D[t].second,U=l,L=a-1;L>=0;L--)F>>>L&1?(U.right||(U.right=new r),U=U.right):(U.left||(U.left=new r),U=U.left),0!==L||U.val||(U.val=k[1]);return{decodeLut:f,numBitsLUTQick:d,numBitsLUT:N,tree:l,stuffedData:G,srcPtr:c,bitPos:S}},readHuffman:function(A,I,g,B){var C,Q,E,i,e,t,o,a,r,D=I.headerInfo.numDims,n=I.headerInfo.height,h=I.headerInfo.width,w=h*n,y=this.readHuffmanTree(A,I),G=y.decodeLut,S=y.tree,c=y.stuffedData,N=y.srcPtr,d=y.bitPos,l=y.numBitsLUTQick,k=y.numBitsLUT,F=0===I.headerInfo.imageType?128:0,R=I.pixels.resultMask,L=0;d>0&&(N++,d=0);var U,f=c[N],Y=1===I.encodeMode,K=new g(w*D),u=K;if(D<2||Y){for(U=0;U<D;U++)if(D>1&&(u=new g(K.buffer,w*U,w),L=0),I.headerInfo.numValidPixel===h*n)for(a=0,t=0;t<n;t++)for(o=0;o<h;o++,a++){if(Q=0,e=i=f<<d>>>32-l,32-d<l&&(e=i|=c[N+1]>>>64-d-l),G[e])Q=G[e][1],d+=G[e][0];else for(e=i=f<<d>>>32-k,32-d<k&&(e=i|=c[N+1]>>>64-d-k),C=S,r=0;r<k;r++)if(!(C=i>>>k-r-1&1?C.right:C.left).left&&!C.right){Q=C.val,d=d+r+1;break}d>=32&&(d-=32,f=c[++N]),E=Q-F,Y?(E+=o>0?L:t>0?u[a-h]:L,E&=255,u[a]=E,L=E):u[a]=E}else for(a=0,t=0;t<n;t++)for(o=0;o<h;o++,a++)if(R[a]){if(Q=0,e=i=f<<d>>>32-l,32-d<l&&(e=i|=c[N+1]>>>64-d-l),G[e])Q=G[e][1],d+=G[e][0];else for(e=i=f<<d>>>32-k,32-d<k&&(e=i|=c[N+1]>>>64-d-k),C=S,r=0;r<k;r++)if(!(C=i>>>k-r-1&1?C.right:C.left).left&&!C.right){Q=C.val,d=d+r+1;break}d>=32&&(d-=32,f=c[++N]),E=Q-F,Y?(o>0&&R[a-1]?E+=L:t>0&&R[a-h]?E+=u[a-h]:E+=L,E&=255,u[a]=E,L=E):u[a]=E}}else for(a=0,t=0;t<n;t++)for(o=0;o<h;o++)if(a=t*h+o,!R||R[a])for(U=0;U<D;U++,a+=w){if(Q=0,e=i=f<<d>>>32-l,32-d<l&&(e=i|=c[N+1]>>>64-d-l),G[e])Q=G[e][1],d+=G[e][0];else for(e=i=f<<d>>>32-k,32-d<k&&(e=i|=c[N+1]>>>64-d-k),C=S,r=0;r<k;r++)if(!(C=i>>>k-r-1&1?C.right:C.left).left&&!C.right){Q=C.val,d=d+r+1;break}d>=32&&(d-=32,f=c[++N]),E=Q-F,u[a]=E}I.ptr=I.ptr+4*(N+1)+(d>0?4:0),I.pixels.resultPixels=K,D>1&&!B&&(I.pixels.resultPixels=s.swapDimensionOrder(K,w,D,g))},decodeBits:function(A,I,g,B,C){var Q=I.headerInfo,s=Q.fileVersion,r=0,D=A.byteLength-I.ptr>=5?5:A.byteLength-I.ptr,n=new DataView(A,I.ptr,D),h=n.getUint8(0);r++;var w=h>>6,y=0===w?4:3-w,G=(32&h)>0,S=31&h,c=0;if(1===y)c=n.getUint8(r),r++;else if(2===y)c=n.getUint16(r,!0),r+=2;else{if(4!==y)throw\"Invalid valid pixel count type\";c=n.getUint32(r,!0),r+=4}var N,d,l,k,F,R,L,U,f,Y=2*Q.maxZError,K=Q.numDims>1?Q.maxValues[C]:Q.zMax;if(G){for(I.counter.lut++,U=n.getUint8(r),r++,k=Math.ceil((U-1)*S/8),F=Math.ceil(k/4),d=new ArrayBuffer(4*F),l=new Uint8Array(d),I.ptr+=r,l.set(new Uint8Array(A,I.ptr,k)),L=new Uint32Array(d),I.ptr+=k,f=0;U-1>>>f;)f++;k=Math.ceil(c*f/8),F=Math.ceil(k/4),d=new ArrayBuffer(4*F),(l=new Uint8Array(d)).set(new Uint8Array(A,I.ptr,k)),N=new Uint32Array(d),I.ptr+=k,R=s>=3?t(L,S,U-1,B,Y,K):i(L,S,U-1,B,Y,K),s>=3?e(N,g,f,c,R):E(N,g,f,c,R)}else I.counter.bitstuffer++,f=S,I.ptr+=r,f>0&&(k=Math.ceil(c*f/8),F=Math.ceil(k/4),d=new ArrayBuffer(4*F),(l=new Uint8Array(d)).set(new Uint8Array(A,I.ptr,k)),N=new Uint32Array(d),I.ptr+=k,s>=3?null==B?a(N,g,f,c):e(N,g,f,c,!1,B,Y,K):null==B?o(N,g,f,c):E(N,g,f,c,!1,B,Y,K))},readTiles:function(A,I,g,B){var C=I.headerInfo,Q=C.width,E=C.height,i=Q*E,e=C.microBlockSize,t=C.imageType,o=s.getDataTypeSize(t),a=Math.ceil(Q/e),r=Math.ceil(E/e);I.pixels.numBlocksY=r,I.pixels.numBlocksX=a,I.pixels.ptr=0;var D,n,h,w,y,G,S,c,N,d,l=0,k=0,F=0,R=0,L=0,U=0,f=0,Y=0,K=0,u=0,M=0,J=0,H=0,p=0,m=0,q=new g(e*e),b=E%e||e,x=Q%e||e,O=C.numDims,T=I.pixels.resultMask,_=I.pixels.resultPixels,Z=C.fileVersion>=5?14:15,P=C.zMax;for(F=0;F<r;F++)for(L=F!==r-1?e:b,R=0;R<a;R++)for(u=F*Q*e+R*e,M=Q-(U=R!==a-1?e:x),c=0;c<O;c++){if(O>1?(d=_,u=F*Q*e+R*e,_=new g(I.pixels.resultPixels.buffer,i*c*o,i),P=C.maxValues[c]):d=null,f=A.byteLength-I.ptr,n={},m=0,Y=(D=new DataView(A,I.ptr,Math.min(10,f))).getUint8(0),m++,N=C.fileVersion>=5?4&Y:0,K=Y>>6&255,(Y>>2&Z)!=(R*e>>3&Z))throw\"integrity issue\";if(N&&0===c)throw\"integrity issue\";if((y=3&Y)>3)throw I.ptr+=m,\"Invalid block encoding (\"+y+\")\";if(2!==y)if(0===y){if(N)throw\"integrity issue\";if(I.counter.uncompressed++,I.ptr+=m,J=(J=L*U*o)<(H=A.byteLength-I.ptr)?J:H,h=new ArrayBuffer(J%o==0?J:J+o-J%o),new Uint8Array(h).set(new Uint8Array(A,I.ptr,J)),w=new g(h),p=0,T)for(l=0;l<L;l++){for(k=0;k<U;k++)T[u]&&(_[u]=w[p++]),u++;u+=M}else for(l=0;l<L;l++){for(k=0;k<U;k++)_[u++]=w[p++];u+=M}I.ptr+=p*o}else if(G=s.getDataTypeUsed(N&&t<6?4:t,K),S=s.getOnePixel(n,m,G,D),m+=s.getDataTypeSize(G),3===y)if(I.ptr+=m,I.counter.constantoffset++,T)for(l=0;l<L;l++){for(k=0;k<U;k++)T[u]&&(_[u]=N?Math.min(P,d[u]+S):S),u++;u+=M}else for(l=0;l<L;l++){for(k=0;k<U;k++)_[u]=N?Math.min(P,d[u]+S):S,u++;u+=M}else if(I.ptr+=m,s.decodeBits(A,I,q,S,c),m=0,N)if(T)for(l=0;l<L;l++){for(k=0;k<U;k++)T[u]&&(_[u]=q[m++]+d[u]),u++;u+=M}else for(l=0;l<L;l++){for(k=0;k<U;k++)_[u]=q[m++]+d[u],u++;u+=M}else if(T)for(l=0;l<L;l++){for(k=0;k<U;k++)T[u]&&(_[u]=q[m++]),u++;u+=M}else for(l=0;l<L;l++){for(k=0;k<U;k++)_[u++]=q[m++];u+=M}else{if(N)if(T)for(l=0;l<L;l++)for(k=0;k<U;k++)T[u]&&(_[u]=d[u]),u++;else for(l=0;l<L;l++)for(k=0;k<U;k++)_[u]=d[u],u++;I.counter.constant++,I.ptr+=m}}O>1&&!B&&(I.pixels.resultPixels=s.swapDimensionOrder(I.pixels.resultPixels,i,O,g))},formatFileInfo:function(A){return{fileIdentifierString:A.headerInfo.fileIdentifierString,fileVersion:A.headerInfo.fileVersion,imageType:A.headerInfo.imageType,height:A.headerInfo.height,width:A.headerInfo.width,numValidPixel:A.headerInfo.numValidPixel,microBlockSize:A.headerInfo.microBlockSize,blobSize:A.headerInfo.blobSize,maxZError:A.headerInfo.maxZError,pixelType:s.getPixelType(A.headerInfo.imageType),eofOffset:A.eofOffset,mask:A.mask?{numBytes:A.mask.numBytes}:null,pixels:{numBlocksX:A.pixels.numBlocksX,numBlocksY:A.pixels.numBlocksY,maxValue:A.headerInfo.zMax,minValue:A.headerInfo.zMin,noDataValue:A.noDataValue}}},constructConstantSurface:function(A,I){var g=A.headerInfo.zMax,B=A.headerInfo.zMin,C=A.headerInfo.maxValues,Q=A.headerInfo.numDims,E=A.headerInfo.height*A.headerInfo.width,i=0,e=0,t=0,o=A.pixels.resultMask,a=A.pixels.resultPixels;if(o)if(Q>1){if(I)for(i=0;i<Q;i++)for(t=i*E,g=C[i],e=0;e<E;e++)o[e]&&(a[t+e]=g);else for(e=0;e<E;e++)if(o[e])for(t=e*Q,i=0;i<Q;i++)a[t+Q]=C[i]}else for(e=0;e<E;e++)o[e]&&(a[e]=g);else if(Q>1&&B!==g)if(I)for(i=0;i<Q;i++)for(t=i*E,g=C[i],e=0;e<E;e++)a[t+e]=g;else for(e=0;e<E;e++)for(t=e*Q,i=0;i<Q;i++)a[t+i]=C[i];else for(e=0;e<E*Q;e++)a[e]=g},getDataTypeArray:function(A){var I;switch(A){case 0:I=Int8Array;break;case 1:I=Uint8Array;break;case 2:I=Int16Array;break;case 3:I=Uint16Array;break;case 4:I=Int32Array;break;case 5:I=Uint32Array;break;case 6:default:I=Float32Array;break;case 7:I=Float64Array}return I},getPixelType:function(A){var I;switch(A){case 0:I=\"S8\";break;case 1:I=\"U8\";break;case 2:I=\"S16\";break;case 3:I=\"U16\";break;case 4:I=\"S32\";break;case 5:I=\"U32\";break;case 6:default:I=\"F32\";break;case 7:I=\"F64\"}return I},isValidPixelValue:function(A,I){if(null==I)return!1;var g;switch(A){case 0:g=I>=-128&&I<=127;break;case 1:g=I>=0&&I<=255;break;case 2:g=I>=-32768&&I<=32767;break;case 3:g=I>=0&&I<=65536;break;case 4:g=I>=-2147483648&&I<=2147483647;break;case 5:g=I>=0&&I<=4294967296;break;case 6:g=I>=-34027999387901484e22&&I<=34027999387901484e22;break;case 7:g=I>=-17976931348623157e292&&I<=17976931348623157e292;break;default:g=!1}return g},getDataTypeSize:function(A){var I=0;switch(A){case 0:case 1:I=1;break;case 2:case 3:I=2;break;case 4:case 5:case 6:I=4;break;case 7:I=8;break;default:I=A}return I},getDataTypeUsed:function(A,I){var g=A;switch(A){case 2:case 4:g=A-I;break;case 3:case 5:g=A-2*I;break;case 6:g=0===I?A:1===I?2:1;break;case 7:g=0===I?A:A-2*I+1;break;default:g=A}return g},getOnePixel:function(A,I,g,B){var C=0;switch(g){case 0:C=B.getInt8(I);break;case 1:C=B.getUint8(I);break;case 2:C=B.getInt16(I,!0);break;case 3:C=B.getUint16(I,!0);break;case 4:C=B.getInt32(I,!0);break;case 5:C=B.getUInt32(I,!0);break;case 6:C=B.getFloat32(I,!0);break;case 7:C=B.getFloat64(I,!0);break;default:throw\"the decoder does not understand this pixel type\"}return C},swapDimensionOrder:function(A,I,g,B,C){var Q=0,E=0,i=0,e=0,t=A;if(g>1)if(t=new B(I*g),C)for(Q=0;Q<I;Q++)for(e=Q,i=0;i<g;i++,e+=I)t[e]=A[E++];else for(Q=0;Q<I;Q++)for(e=Q,i=0;i<g;i++,e+=I)t[E++]=A[e];return t}},r=function(A,I,g){this.val=A,this.left=I,this.right=g},{decode:function(A,I){var g=(I=I||{}).noDataValue,B=0,C={};C.ptr=I.inputOffset||0,C.pixels={},s.readHeaderInfo(A,C);var Q=C.headerInfo,E=Q.fileVersion,i=s.getDataTypeArray(Q.imageType);if(E>5)throw\"unsupported lerc version 2.\"+E;s.readMask(A,C),Q.numValidPixel===Q.width*Q.height||C.pixels.resultMask||(C.pixels.resultMask=I.maskData);var e=Q.width*Q.height;C.pixels.resultPixels=new i(e*Q.numDims),C.counter={onesweep:0,uncompressed:0,lut:0,bitstuffer:0,constant:0,constantoffset:0};var t,o=!I.returnPixelInterleavedDims;if(0!==Q.numValidPixel)if(Q.zMax===Q.zMin)s.constructConstantSurface(C,o);else if(E>=4&&s.checkMinMaxRanges(A,C))s.constructConstantSurface(C,o);else{var a=new DataView(A,C.ptr,2),r=a.getUint8(0);if(C.ptr++,r)s.readDataOneSweep(A,C,i,o);else if(E>1&&Q.imageType<=1&&Math.abs(Q.maxZError-.5)<1e-5){var D=a.getUint8(1);if(C.ptr++,C.encodeMode=D,D>2||E<4&&D>1)throw\"Invalid Huffman flag \"+D;D?s.readHuffman(A,C,i,o):s.readTiles(A,C,i,o)}else s.readTiles(A,C,i,o)}C.eofOffset=C.ptr,I.inputOffset?(t=C.headerInfo.blobSize+I.inputOffset-C.ptr,Math.abs(t)>=1&&(C.eofOffset=I.inputOffset+C.headerInfo.blobSize)):(t=C.headerInfo.blobSize-C.ptr,Math.abs(t)>=1&&(C.eofOffset=C.headerInfo.blobSize));var n={width:Q.width,height:Q.height,pixelData:C.pixels.resultPixels,minValue:Q.zMin,maxValue:Q.zMax,validPixelCount:Q.numValidPixel,dimCount:Q.numDims,dimStats:{minValues:Q.minValues,maxValues:Q.maxValues},maskData:C.pixels.resultMask};if(C.pixels.resultMask&&s.isValidPixelValue(Q.imageType,g)){var h=C.pixels.resultMask;for(B=0;B<e;B++)h[B]||(n.pixelData[B]=g);n.noDataValue=g}return C.noDataValue=g,I.returnFileInfo&&(n.fileInfo=s.formatFileInfo(C)),n},getBandCount:function(A){for(var I=0,g=0,B={ptr:0,pixels:{}};g<A.byteLength-58;)s.readHeaderInfo(A,B),g+=B.headerInfo.blobSize,I++,B.ptr=g;return I}}),y=(D=new ArrayBuffer(4),n=new Uint8Array(D),new Uint32Array(D)[0]=1,1===n[0]),G={decode:function(A,I){if(!y)throw\"Big endian system is not supported.\";var g,B,C=(I=I||{}).inputOffset||0,Q=new Uint8Array(A,C,10),E=String.fromCharCode.apply(null,Q);if(\"CntZImage\"===E.trim())g=h,B=1;else{if(\"Lerc2\"!==E.substring(0,5))throw\"Unexpected file identifier string: \"+E;g=w,B=2}for(var i,e,t,o,a,s,r=0,D=A.byteLength-10,n=[],G={width:0,height:0,pixels:[],pixelType:I.pixelType,mask:null,statistics:[]},S=0;C<D;){var c=g.decode(A,{inputOffset:C,encodedMaskData:i,maskData:t,returnMask:0===r,returnEncodedMask:0===r,returnFileInfo:!0,returnPixelInterleavedDims:I.returnPixelInterleavedDims,pixelType:I.pixelType||null,noDataValue:I.noDataValue||null});C=c.fileInfo.eofOffset,t=c.maskData,0===r&&(i=c.encodedMaskData,G.width=c.width,G.height=c.height,G.dimCount=c.dimCount||1,G.pixelType=c.pixelType||c.fileInfo.pixelType,G.mask=t),B>1&&(t&&n.push(t),c.fileInfo.mask&&c.fileInfo.mask.numBytes>0&&S++),r++,G.pixels.push(c.pixelData),G.statistics.push({minValue:c.minValue,maxValue:c.maxValue,noDataValue:c.noDataValue,dimStats:c.dimStats})}if(B>1&&S>1){for(s=G.width*G.height,G.bandMasks=n,(t=new Uint8Array(s)).set(n[0]),o=1;o<n.length;o++)for(e=n[o],a=0;a<s;a++)t[a]=t[a]&e[a];G.maskData=t}return G}};Eg.exports?Eg.exports=G:this.Lerc=G}();var tg=eg.exports;let og,ag,sg;const rg={env:{emscripten_notify_memory_growth:A=>{sg=new Uint8Array(ag.exports.memory.buffer)}}};const Dg=\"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AikACDcACCAHIDo3AAAgEUEZSA0BIARBGGohBANAIAIpABAhOiAEIAIpABg3AAggBCA6NwAAIAIpACAhOiAEIAIpACg3ABggBCA6NwAQIAJBIGohAiAEQSBqIgQgCkkNAAsMAQsCQAJAIAUoAswCIhEgBUHgAWogJUEHcUEMbGoiDygCACICaiIHIBxLDQAgCSAPKAIEIgogAmoiBmogG0sNACAGQSBqIBQgCWtNDQELIAUgDygCCDYCoAEgBSAPKQIANwOYASAJIBQgBUGYAWogBUHMAmogHCALIBcgIhAgIQYMAQsgAiAJaiEEIA8oAgghFSARKQAAITogCSARKQAINwAIIAkgOjcAAAJAIAJBEUkNACARKQAQITogCSARKQAYNwAYIAkgOjcAECACQRBrQRFIDQAgEUEQaiECIAlBIGohEgNAIAIpABAhOiASIAIpABg3AAggEiA6NwAAIAIpACAhOiASIAIpACg3ABggEiA6NwAQIAJBIGohAiASQSBqIhIgBEkNAAsLIAQgFWshAiAFIAc2AswCIAQgC2sgFUkEQCAVIAQgF2tLDQwgIiAiIAIgC2siD2oiByAKak8EQCAKRQ0CIAQgByAK/AoAAAwCC0EAIA9rIgIEQCAEIAcgAvwKAAALIAogD2ohCiAEIA9rIQQgCyECCyAVQRBPBEAgAikAACE6IAQgAikACDcACCAEIDo3AAAgCkERSA0BIAQgCmohByAEQRBqIQQDQCACKQAQITogBCACKQAYNwAIIAQgOjcAACACKQAgITogBCACKQAoNwAYIAQgOjcAECACQSBqIQIgBEEgaiIEIAdJDQALDAELAkAgFUEHTQRAIAQgAi0AADoAACAEIAItAAE6AAEgBCACLQACOgACIAQgAi0AAzoAAyAEIAIgFUECdCIHQeAaaigCAGoiAigAADYABCACIAdBgBtqKAIAayECDAELIAQgAikAADcAAAsgCkEJSQ0AIAQgCmohDyAEQQhqIgcgAkEIaiICa0EPTARAA0AgByACKQAANwAAIAJBCGohAiAHQQhqIgcgD0kNAAwCCwALIAIpAAAhOiAHIAIpAAg3AAggByA6NwAAIApBGUgNACAEQRhqIQQDQCACKQAQITogBCACKQAYNwAIIAQgOjcAACACKQAgITogBCACKQAoNwAYIAQgOjcAECACQSBqIQIgBEEgaiIEIA9JDQALCyAGQYh/SwRAIAYhAwwLCyAFQeABaiAlQQdxQQxsaiICIA02AgggAiAMNgIEIAIgEDYCAAsgBiAJaiEJICVBAWohJSAQIC1qIAxqIS0MAQsLIAUoArABIAUoArQBRw0HIAUoAqwBQSBHDQcgDiAoayEQA0ACQCAOIBBMBEBBACECA0AgAkEDRg0CIDIgAkECdCIDaiADICZqKAIANgIAIAJBAWohAgwACwALIAVB4AFqIBBBB3FBDGxqIQoCfwJAIAgoAoTsAUECRgRAIAUoAswCIg8gCigCACIEaiIHIAgoAoDsASICSwRAIAIgD0cEQCACIA9rIgIgFCAJa0sNCyAJIA8gAhAfIAogBCACayIENgIAIAIgCWohCQsgBSAWNgLMAiAIQQA2AoTsAQJAAkACQCAEQYCABEoNACAJIAooAgQiDSAEaiIGaiAbSw0AIAZBIGogFCAJa00NAQsgBSAKKAIINgJQIAUgCikCADcDSCAJIBQgBUHIAGogBUHMAmogGSALIBcgIhAgIQYMAQsgBCAWaiEHIAQgCWohDCAKKAIIIQogFikAACE6IAkgFikACDcACCAJIDo3AAACQCAEQRFJDQAgHikAACE6IAkgHikACDcAGCAJIDo3ABAgBEEQa0ERSA0AIAlBIGohAiAeIQQDQCAEKQAQITogAiAEKQAYNwAIIAIgOjcAACAEKQAgITogAiAEKQAoNwAYIAIgOjcAECAEQSBqIQQgAkEgaiICIAxJDQALCyAMIAprIQIgBSAHNgLMAiAMIAtrIApJBEAgCiAMIBdrSw0PICIgIiACIAtrIgdqIgQgDWpPBEAgDUUNAiAMIAQgDfwKAAAMAgtBACAHayICBEAgDCAEIAL8CgAACyAHIA1qIQ0gDCAHayEMIAshAgsgCkEQTwRAIAIpAAAhOiAMIAIpAAg3AAggDCA6NwAAIA1BEUgNASAMIA1qIQcgDEEQaiEEA0AgAikAECE6IAQgAikAGDcACCAEIDo3AAAgAikAICE6IAQgAikAKDcAGCAEIDo3ABAgAkEgaiECIARBIGoiBCAHSQ0ACwwBCwJAIApBB00EQCAMIAItAAA6AAAgDCACLQABOgABIAwgAi0AAjoAAiAMIAItAAM6AAMgDCACIApBAnQiBEHgGmooAgBqIgIoAAA2AAQgAiAEQYAbaigCAGshAgwBCyAMIAIpAAA3AAALIA1BCUkNACAMIA1qIQcgDEEIaiIEIAJBCGoiAmtBD0wEQANAIAQgAikAADcAACACQQhqIQIgBEEIaiIEIAdJDQAMAgsACyACKQAAITogBCACKQAINwAIIAQgOjcAACANQRlIDQAgDEEYaiEEA0AgAikAECE6IAQgAikAGDcACCAEIDo3AAAgAikAICE6IAQgAikAKDcAGCAEIDo3ABAgAkEgaiECIARBIGoiBCAHSQ0ACwsgBkGJf08EQCAGIQMMDgsgGSEcIAYgCWoMAwsgB0EgayECAkACQCAHIBxLDQAgCSAKKAIEIhIgBGoiDGogAksNACAMQSBqIBQgCWtNDQELIAUgCigCCDYCYCAFIAopAgA3A1ggCSAUIAIgBUHYAGogBUHMAmogHCALIBcgIhAhIQwMAgsgBCAJaiEGIAooAgghCiAPKQAAITogCSAPKQAINwAIIAkgOjcAAAJAIARBEUkNACAPKQAQITogCSAPKQAYNwAYIAkgOjcAECAEQRBrQRFIDQAgD0EQaiECIAlBIGohBANAIAIpABAhOiAEIAIpABg3AAggBCA6NwAAIAIpACAhOiAEIAIpACg3ABggBCA6NwAQIAJBIGohAiAEQSBqIgQgBkkNAAsLIAYgCmshAiAFIAc2AswCIAYgC2sgCkkEQCAKIAYgF2tLDQ0gIiAiIAIgC2siB2oiBCASak8EQCASRQ0DIAYgBCAS/AoAAAwDC0EAIAdrIgIEQCAGIAQgAvwKAAALIAcgEmohEiAGIAdrIQYgCyECCyAKQRBPBEAgAikAACE6IAYgAikACDcACCAGIDo3AAAgEkERSA0CIAYgEmohByAGQRBqIQQDQCACKQAQITogBCACKQAYNwAIIAQgOjcAACACKQAgITogBCACKQAoNwAYIAQgOjcAECACQSBqIQIgBEEgaiIEIAdJDQALDAILAkAgCkEHTQRAIAYgAi0AADoAACAGIAItAAE6AAEgBiACLQACOgACIAYgAi0AAzoAAyAGIAIgCkECdCIEQeAaaigCAGoiAigAADYABCACIARBgBtqKAIAayECDAELIAYgAikAADcAAAsgEkEJSQ0BIAYgEmohByAGQQhqIgQgAkEIaiICa0EPTARAA0AgBCACKQAANwAAIAJBCGohAiAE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\",ng={BYTE:1,ASCII:2,SHORT:3,LONG:4,RATIONAL:5,SBYTE:6,UNDEFINED:7,SSHORT:8,SLONG:9,SRATIONAL:10,FLOAT:11,DOUBLE:12,IFD:13,LONG8:16,SLONG8:17,IFD8:18},hg={NewSubfileType:{tag:254,type:ng.LONG,eager:!0},SubfileType:{tag:255,type:ng.SHORT,eager:!0},ImageWidth:{tag:256,type:ng.SHORT,eager:!0},ImageLength:{tag:257,type:ng.SHORT,eager:!0},BitsPerSample:{tag:258,type:ng.SHORT,isArray:!0,eager:!0},Compression:{tag:259,type:ng.SHORT,eager:!0},PhotometricInterpretation:{tag:262,type:ng.SHORT,eager:!0},Threshholding:{tag:263,type:ng.SHORT},CellWidth:{tag:264,type:ng.SHORT},CellLength:{tag:265,type:ng.SHORT},FillOrder:{tag:266,type:ng.SHORT},DocumentName:{tag:269,type:ng.ASCII},ImageDescription:{tag:270,type:ng.ASCII},Make:{tag:271,type:ng.ASCII},Model:{tag:272,type:ng.ASCII},StripOffsets:{tag:273,type:ng.SHORT,isArray:!0},Orientation:{tag:274,type:ng.SHORT},SamplesPerPixel:{tag:277,type:ng.SHORT,eager:!0},RowsPerStrip:{tag:278,type:ng.SHORT,eager:!0},StripByteCounts:{tag:279,type:ng.LONG,isArray:!0},MinSampleValue:{tag:280,type:ng.SHORT,isArray:!0},MaxSampleValue:{tag:281,type:ng.SHORT,isArray:!0},XResolution:{tag:282,type:ng.RATIONAL},YResolution:{tag:283,type:ng.RATIONAL},PlanarConfiguration:{tag:284,type:ng.SHORT,eager:!0},PageName:{tag:285,type:ng.ASCII},XPosition:{tag:286,type:ng.RATIONAL},YPosition:{tag:287,type:ng.RATIONAL},FreeOffsets:{tag:288,type:ng.LONG},FreeByteCounts:{tag:289,type:ng.LONG},GrayResponseUnit:{tag:290,type:ng.SHORT},GrayResponseCurve:{tag:291,type:ng.SHORT,isArray:!0},T4Options:{tag:292,type:ng.LONG},T6Options:{tag:293,type:ng.LONG},ResolutionUnit:{tag:296,type:ng.SHORT},PageNumber:{tag:297,type:ng.SHORT,isArray:!0},TransferFunction:{tag:301,type:ng.SHORT,isArray:!0},Software:{tag:305,type:ng.ASCII},DateTime:{tag:306,type:ng.ASCII},Artist:{tag:315,type:ng.ASCII},HostComputer:{tag:316,type:ng.ASCII},Predictor:{tag:317,type:ng.SHORT},WhitePoint:{tag:318,type:ng.RATIONAL,isArray:!0},PrimaryChromaticities:{tag:319,type:ng.RATIONAL,isArray:!0},ColorMap:{tag:320,type:ng.SHORT,isArray:!0},HalftoneHints:{tag:321,type:ng.SHORT,isArray:!0},TileWidth:{tag:322,type:ng.SHORT,eager:!0},TileLength:{tag:323,type:ng.SHORT,eager:!0},TileOffsets:{tag:324,type:ng.LONG,isArray:!0},TileByteCounts:{tag:325,type:ng.SHORT,isArray:!0},InkSet:{tag:332,type:ng.SHORT},InkNames:{tag:333,type:ng.ASCII},NumberOfInks:{tag:334,type:ng.SHORT},DotRange:{tag:336,type:ng.BYTE,isArray:!0},TargetPrinter:{tag:337,type:ng.ASCII},ExtraSamples:{tag:338,type:ng.BYTE,isArray:!0,eager:!0},SampleFormat:{tag:339,type:ng.SHORT,isArray:!0,eager:!0},SMinSampleValue:{tag:340,isArray:!0},SMaxSampleValue:{tag:341,isArray:!0},TransferRange:{tag:342,type:ng.SHORT,isArray:!0},JPEGProc:{tag:512,type:ng.SHORT},JPEGInterchangeFormat:{tag:513,type:ng.LONG},JPEGInterchangeFormatLngth:{tag:514,type:ng.LONG},JPEGRestartInterval:{tag:515,type:ng.SHORT},JPEGLosslessPredictors:{tag:517,type:ng.SHORT,isArray:!0},JPEGPointTransforms:{tag:518,type:ng.SHORT,isArray:!0},JPEGQTables:{tag:519,type:ng.LONG,isArray:!0},JPEGDCTables:{tag:520,type:ng.LONG,isArray:!0},JPEGACTables:{tag:521,type:ng.LONG,isArray:!0},YCbCrCoefficients:{tag:529,type:ng.RATIONAL,isArray:!0},YCbCrSubSampling:{tag:530,type:ng.SHORT,isArray:!0},YCbCrPositioning:{tag:531,type:ng.SHORT},ReferenceBlackWhite:{tag:532,type:ng.LONG,isArray:!0},Copyright:{tag:33432,type:ng.ASCII},BadFaxLines:{tag:326},CleanFaxData:{tag:327},ClipPath:{tag:343},ConsecutiveBadFaxLines:{tag:328},Decode:{tag:433},DefaultImageColor:{tag:434},Indexed:{tag:346},JPEGTables:{tag:347,isArray:!0,eager:!0},StripRowCounts:{tag:559,isArray:!0},SubIFDs:{tag:330,isArray:!0},XClipPathUnits:{tag:344},YClipPathUnits:{tag:345},ApertureValue:{tag:37378},ColorSpace:{tag:40961},DateTimeDigitized:{tag:36868},DateTimeOriginal:{tag:36867},ExifIFD:{tag:34665,name:\"Exif IFD\",type:ng.LONG},ExifVersion:{tag:36864},ExposureTime:{tag:33434},FileSource:{tag:41728},Flash:{tag:37385},FlashpixVersion:{tag:40960},FNumber:{tag:33437},ImageUniqueID:{tag:42016},LightSource:{tag:37384},MakerNote:{tag:37500},ShutterSpeedValue:{tag:37377},UserComment:{tag:37510},IPTC:{tag:33723},CZ_LSMINFO:{tag:34412},ICCProfile:{tag:34675,name:\"ICC Profile\"},XMP:{tag:700},GDAL_METADATA:{tag:42112},GDAL_NODATA:{tag:42113,type:ng.ASCII,eager:!0},Photoshop:{tag:34377},ModelPixelScale:{tag:33550,type:ng.DOUBLE,isArray:!0,eager:!0},ModelTiepoint:{tag:33922,type:ng.DOUBLE,isArray:!0,eager:!0},ModelTransformation:{tag:34264,type:ng.DOUBLE,isArray:!0,eager:!0},GeoKeyDirectory:{tag:34735,type:ng.SHORT,isArray:!0,eager:!0},GeoDoubleParams:{tag:34736,type:ng.DOUBLE,isArray:!0,eager:!0},GeoAsciiParams:{tag:34737,type:ng.ASCII,eager:!0},LercParameters:{tag:50674,eager:!0}},wg={},yg={};function Gg(A,I,g,B=!1,C=!1){wg[I]=A,yg[A]={tag:A,name:I,type:\"string\"==typeof g?ng[g]:g,isArray:B,eager:C}}for(const[A,I]of Object.entries(hg)){const g=I;Gg(g.tag,g.name||A,g.type,g.isArray,g.eager)}const Sg=1,cg=0,Ng=1,dg=2,lg={1024:\"GTModelTypeGeoKey\",1025:\"GTRasterTypeGeoKey\",1026:\"GTCitationGeoKey\",2048:\"GeographicTypeGeoKey\",2049:\"GeogCitationGeoKey\",2050:\"GeogGeodeticDatumGeoKey\",2051:\"GeogPrimeMeridianGeoKey\",2052:\"GeogLinearUnitsGeoKey\",2053:\"GeogLinearUnitSizeGeoKey\",2054:\"GeogAngularUnitsGeoKey\",2055:\"GeogAngularUnitSizeGeoKey\",2056:\"GeogEllipsoidGeoKey\",2057:\"GeogSemiMajorAxisGeoKey\",2058:\"GeogSemiMinorAxisGeoKey\",2059:\"GeogInvFlatteningGeoKey\",2060:\"GeogAzimuthUnitsGeoKey\",2061:\"GeogPrimeMeridianLongGeoKey\",2062:\"GeogTOWGS84GeoKey\",3072:\"ProjectedCSTypeGeoKey\",3073:\"PCSCitationGeoKey\",3074:\"ProjectionGeoKey\",3075:\"ProjCoordTransGeoKey\",3076:\"ProjLinearUnitsGeoKey\",3077:\"ProjLinearUnitSizeGeoKey\",3078:\"ProjStdParallel1GeoKey\",3079:\"ProjStdParallel2GeoKey\",3080:\"ProjNatOriginLongGeoKey\",3081:\"ProjNatOriginLatGeoKey\",3082:\"ProjFalseEastingGeoKey\",3083:\"ProjFalseNorthingGeoKey\",3084:\"ProjFalseOriginLongGeoKey\",3085:\"ProjFalseOriginLatGeoKey\",3086:\"ProjFalseOriginEastingGeoKey\",3087:\"ProjFalseOriginNorthingGeoKey\",3088:\"ProjCenterLongGeoKey\",3089:\"ProjCenterLatGeoKey\",3090:\"ProjCenterEastingGeoKey\",3091:\"ProjCenterNorthingGeoKey\",3092:\"ProjScaleAtNatOriginGeoKey\",3093:\"ProjScaleAtCenterGeoKey\",3094:\"ProjAzimuthAngleGeoKey\",3095:\"ProjStraightVertPoleLongGeoKey\",3096:\"ProjRectifiedGridAngleGeoKey\",4096:\"VerticalCSTypeGeoKey\",4097:\"VerticalCitationGeoKey\",4098:\"VerticalDatumGeoKey\",4099:\"VerticalUnitsGeoKey\"},kg={};for(const[A,I]of Object.entries(lg))kg[I]=parseInt(A,10);const Fg=new class{init(){return og||(og=\"undefined\"!=typeof fetch?fetch(`data:application/wasm;base64,${Dg}`).then((A=>A.arrayBuffer())).then((A=>WebAssembly.instantiate(A,rg))).then(this._init):WebAssembly.instantiate(Buffer.from(Dg,\"base64\"),rg).then(this._init),og)}_init(A){ag=A.instance,rg.env.emscripten_notify_memory_growth(0)}decode(A,I=0){if(!ag)throw new Error(\"ZSTDDecoder: Await .init() before decoding.\");const g=A.byteLength,B=ag.exports.malloc(g);sg.set(A,B),I=I||Number(ag.exports.ZSTD_findDecompressedSize(B,g));const C=ag.exports.malloc(I),Q=ag.exports.ZSTD_decompress(C,I,B,g),E=sg.slice(C,C+Q);return ag.exports.free(B),ag.exports.free(C),E}};var Rg=Object.freeze({__proto__:null,zstd:Fg,default:class extends i{decodeBlock(A){const I=this.parameters.LercParameters?.[Sg];let g=A;switch(I){case cg:break;case Ng:g=Cg(new Uint8Array(g)).buffer;break;case dg:g=Fg.decode(new Uint8Array(g)).buffer;break;default:throw new Error(`Unsupported LERC additional compression method identifier: ${I}`)}return tg.decode(g,{returnPixelInterleavedDims:1===this.parameters.planarConfiguration}).pixels[0].buffer}}});let Lg,Ug,fg,Yg;const Kg={env:{emscripten_notify_memory_growth:A=>{fg=new Uint8Array(Ug.exports.memory.buffer),Yg=new DataView(fg.buffer)}}};const ug=\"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QQhyIQBBACEDA0AgACADTQ0DIANBQGshAwwACwALQWwhCiAOIA5B/ABqIA5B+ABqIAUgBhAGIgJBiH9LDQEgDigCeCIDIARLDQEgACAOIA4oAnwgByAIIAMgDRAlIAEgADYCACACIQoMAQtBbCEKCyAOQYABaiQAIAoLcAEEfyAAQgA3AgAgAgRAIAFBCmohBiABKAIEIQRBACECQQAhAQNAIAEgBHZFBEAgAiAGIAFBA3RqLQAAIgUgAiAFSxshAiABQQFqIQEgAyAFQRZLaiEDDAELCyAAIAI2AgQgACADQQggBGt0NgIACwuuAQEEfyABIAIoAgQiAyABKAIEaiIENgIEIAAgA0ECdEGwGWooAgAgASgCAEEAIARrdnE2AgACQCAEQSFPBEAgAUGwGjYCCAwBCyABKAIIIgMgASgCEE8EQCABEAwMAQsgAyABKAIMIgVGDQAgASADIAMgBWsgBEEDdiIGIAMgBmsgBUkbIgNrIgU2AgggASAEIANBA3RrNgIEIAEgBSgAADYCAAsgACACQQhqNgIEC40CAgN/AX4gACACaiEEAkACQCACQQhOBEAgACABayICQXlIDQELA0AgACAETw0CIAAgAS0AADoAACAAQQFqIQAgAUEBaiEBDAALAAsCQAJAIAJBb0sNACAAIARBIGsiAksNACABKQAAIQYgACABKQAINwAIIAAgBjcAACACIABrIgVBEU4EQCAAQRBqIQAgASEDA0AgAykAECEGIAAgAykAGDcACCAAIAY3AAAgAykAICEGIAAgAykAKDcAGCAAIAY3ABAgA0EgaiEDIABBIGoiACACSQ0ACwsgASAFaiEBDAELIAAhAgsDQCACIARPDQEgAiABLQAAOgAAIAJBAWohAiABQQFqIQEMAAsACwvfAQEGf0G6fyEKAkAgAigCBCIIIAIoAgAiCWoiDSABIABrSw0AQWwhCiAJIAQgAygCACILa0sNACAAIAlqIgQgAigCCCIMayECIAAgAUEgayIBIAsgCUEAEDMgAyAJIAtqNgIAAkACQCAEIAVrIAxPBEAgAiEFDAELIAwgBCAGa0sNAiAHIAcgAiAFayIDaiICIAhqTwRAIAhFDQIgBCACIAj8CgAADAILQQAgA2siAARAIAQgAiAA/AoAAAsgAyAIaiEIIAQgA2shBAsgBCABIAUgCEEBEDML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\",Mg=new class{init(){return Lg||(Lg=\"undefined\"!=typeof fetch?fetch(`data:application/wasm;base64,${ug}`).then((A=>A.arrayBuffer())).then((A=>WebAssembly.instantiate(A,Kg))).then(this._init):WebAssembly.instantiate(Buffer.from(ug,\"base64\"),Kg).then(this._init),Lg)}_init(A){Ug=A.instance,Kg.env.emscripten_notify_memory_growth(0)}decode(A,I=0){if(!Ug)throw new Error(\"ZSTDDecoder: Await .init() before decoding.\");const g=A.byteLength,B=Ug.exports.malloc(g);if(fg.set(A,B),0===I&&(I=Number(Ug.exports.ZSTD_findDecompressedSize(B,g))),-1===I){Ug.exports.free(B);const I=[];for(const g of this.decodeStreaming([A]))I.push(g);if(1===I.length)return I[0];const g=I.reduce(((A,I)=>A+I.byteLength),0),C=new Uint8Array(g);let Q=0;for(const A of I)C.set(A,Q),Q+=A.byteLength;return C}const C=Ug.exports.malloc(I),Q=Ug.exports.ZSTD_decompress(C,I,B,g),E=fg.slice(C,C+Q);return Ug.exports.free(B),Ug.exports.free(C),E}*decodeStreaming(A){if(!Ug)throw new Error(\"ZSTDDecoder: Await .init() before decoding.\");const I=Ug.exports.ZSTD_DStreamInSize(),g=Ug.exports.malloc(I),B=Ug.exports.ZSTD_DStreamOutSize(),C=Ug.exports.malloc(B),Q=Ug.exports.ZSTD_createDCtx(),E=Ug.exports.malloc(12),i=Ug.exports.malloc(12);let e=0;for(const I of A){const A=Ug.exports.malloc(I.byteLength);for(fg.set(I,A),Yg.setInt32(E,A,!0),Yg.setInt32(E+4,I.byteLength,!0),Yg.setInt32(E+4+4,0,!0);Yg.getUint32(E+4+4,!0)<Yg.getUint32(E+4,!0);){Yg.setInt32(i,C,!0),Yg.setInt32(i+4,B,!0),Yg.setInt32(i+4+4,0,!0),e=Ug.exports.ZSTD_decompressStream(Q,i,E);const A=Yg.getUint32(i+4+4,!0);yield fg.slice(C,C+A)}Ug.exports.free(A)}if(Ug.exports.ZSTD_freeDCtx(Q),Ug.exports.free(g),Ug.exports.free(C),Ug.exports.free(E),Ug.exports.free(i),0!==e)throw new Error(\"Incomplete stream, more data expected.\")}};var Jg=Object.freeze({__proto__:null,zstd:Mg,default:class extends i{decodeBlock(A){return Mg.decode(new Uint8Array(A)).buffer}}});var Hg=Object.freeze({__proto__:null,default:class extends i{constructor(A){if(super(A),\"undefined\"==typeof createImageBitmap)throw new Error(\"Cannot decode WebImage as `createImageBitmap` is not available\");if(\"undefined\"==typeof document&&\"undefined\"==typeof OffscreenCanvas)throw new Error(\"Cannot decode WebImage as neither `document` nor `OffscreenCanvas` is not available\")}async decodeBlock(A){const I=new Blob([A]),g=await createImageBitmap(I);let B;\"undefined\"!=typeof document?(B=document.createElement(\"canvas\"),B.width=g.width,B.height=g.height):B=new OffscreenCanvas(g.width,g.height);const C=B.getContext(\"2d\");C.drawImage(g,0,0);const Q=C.getImageData(0,0,g.width,g.height).data,E=this.parameters.samplesPerPixel||4;if(4===E)return Q.buffer;if(3===E){const A=new Uint8ClampedArray(g.width*g.height*3);for(let I=0,g=0;I<A.length;I+=3,g+=4)A[I]=Q[g],A[I+1]=Q[g+1],A[I+2]=Q[g+2];return A.buffer}throw new Error(`Unsupported SamplesPerPixel value: ${E}`)}}});";
		return new qB("undefined" != typeof Buffer ? "data:application/javascript;base64," + Buffer.from(A, "binary").toString("base64") : URL.createObjectURL(new Blob([A], { type: "application/javascript" })));
	}
	const OB = "undefined" != typeof navigator && navigator.hardwareConcurrency || 2;
	var TB = class {
		constructor(A) {
			this.worker = A, this.worker.addEventListener("message", (A) => this._onWorkerMessage(A)), this.jobIdCounter = 0, this.jobs = /* @__PURE__ */ new Map();
		}
		newJobId() {
			return this.jobIdCounter++;
		}
		getJobCount() {
			return this.jobs.size;
		}
		_onWorkerMessage(A) {
			const { jobId: g, error: I, ...t } = A.data, i = this.jobs.get(g);
			this.jobs.delete(g), I ? i.reject(new Error(I)) : i.resolve(t);
		}
		submitJob(A, g) {
			const I = this.newJobId();
			let t, i;
			const B = new Promise((A, g) => {
				t = A, i = g;
			});
			return this.jobs.set(I, {
				resolve: t,
				reject: i
			}), g ? this.worker.postMessage({
				...A,
				jobId: I
			}, g) : this.worker.postMessage({
				...A,
				jobId: I
			}), B;
		}
		terminate() {
			this.worker.terminate();
		}
	};
	const PB = new FinalizationRegistry((A) => {
		A.terminate();
	});
	var jB = class {
		constructor(A = OB, g = vB) {
			this.workerWrappers = null, A && (this.workerWrappers = (async () => {
				const I = [];
				for (let t = 0; t < A; t++) {
					const A = g(), t = new TB(A);
					I.push(t), PB.register(t, A, t);
				}
				return I;
			})());
		}
		bindParameters(A, g) {
			return { decode: async (I) => {
				if (function(A) {
					if (!RB.has(A)) throw new Error(`Unknown compression method identifier: ${A}`);
					return RB.get(A).preferWorker;
				}(A) && this.workerWrappers) {
					const { decoded: t } = await (await this.workerWrappers).reduce((A, g) => A.getJobCount() < g.getJobCount() ? A : g).submitJob({
						compression: A,
						decoderParameters: g,
						buffer: I
					}, [I]);
					return t;
				}
				return (await pB(A, g)).decode(I);
			} };
		}
		async destroy() {
			this.workerWrappers && ((await this.workerWrappers).forEach((A) => {
				A.terminate();
			}), this.workerWrappers = null);
		}
	};
	function ZB(A) {
		if (void 0 !== Object.fromEntries) return Object.fromEntries(A);
		const g = {};
		for (const [I, t] of A) g[I.toLowerCase()] = t;
		return g;
	}
	function zB(A) {
		return ZB(A.split("\r\n").map((A) => {
			const g = A.split(":").map((A) => A.trim());
			return g[0] = g[0].toLowerCase(), g;
		}));
	}
	function VB(A) {
		let g = NaN, I = NaN, t = NaN;
		return A && ([, g, I, t] = (A.match(/bytes (\d+)-(\d+)\/(\d+)/) || []).map(Number)), {
			start: g,
			end: I,
			total: t
		};
	}
	var WB = class {
		async fetch(A, g) {
			return Promise.all(A.map(async (A) => (await this.fetchSlice(A, g)).data));
		}
		async fetchSlice(A, g) {
			throw new Error(`fetching of slice ${A} not possible, not implemented`);
		}
		get fileSize() {
			return null;
		}
		async close() {}
	}, XB = class extends Map {
		constructor(A = {}) {
			if (super(), !(A.maxSize && A.maxSize > 0)) throw new TypeError("`maxSize` must be a number greater than 0");
			if ("number" == typeof A.maxAge && 0 === A.maxAge) throw new TypeError("`maxAge` must be a number greater than 0");
			this.maxSize = A.maxSize, this.maxAge = A.maxAge || Number.POSITIVE_INFINITY, this.onEviction = A.onEviction, this.cache = /* @__PURE__ */ new Map(), this.oldCache = /* @__PURE__ */ new Map(), this._size = 0;
		}
		_emitEvictions(A) {
			if ("function" == typeof this.onEviction) for (const [g, I] of A) this.onEviction(g, I.value);
		}
		_deleteIfExpired(A, g) {
			return "number" == typeof g.expiry && g.expiry <= Date.now() && ("function" == typeof this.onEviction && this.onEviction(A, g.value), this.delete(A));
		}
		_getOrDeleteIfExpired(A, g) {
			if (!1 === this._deleteIfExpired(A, g)) return g.value;
		}
		_getItemValue(A, g) {
			return g.expiry ? this._getOrDeleteIfExpired(A, g) : g.value;
		}
		_peek(A, g) {
			const I = g.get(A);
			return this._getItemValue(A, I);
		}
		_set(A, g) {
			this.cache.set(A, g), this._size++, this._size >= this.maxSize && (this._size = 0, this._emitEvictions(this.oldCache), this.oldCache = this.cache, this.cache = /* @__PURE__ */ new Map());
		}
		_moveToRecent(A, g) {
			this.oldCache.delete(A), this._set(A, g);
		}
		*_entriesAscending() {
			for (const A of this.oldCache) {
				const [g, I] = A;
				this.cache.has(g) || !1 === this._deleteIfExpired(g, I) && (yield A);
			}
			for (const A of this.cache) {
				const [g, I] = A;
				!1 === this._deleteIfExpired(g, I) && (yield A);
			}
		}
		get(A) {
			if (this.cache.has(A)) {
				const g = this.cache.get(A);
				return this._getItemValue(A, g);
			}
			if (this.oldCache.has(A)) {
				const g = this.oldCache.get(A);
				if (!1 === this._deleteIfExpired(A, g)) return this._moveToRecent(A, g), g.value;
			}
		}
		set(A, g, { maxAge: I = this.maxAge } = {}) {
			const t = "number" == typeof I && I !== Number.POSITIVE_INFINITY ? Date.now() + I : void 0;
			return this.cache.has(A) ? this.cache.set(A, {
				value: g,
				expiry: t
			}) : this._set(A, {
				value: g,
				expiry: t
			}), this;
		}
		has(A) {
			return this.cache.has(A) ? !this._deleteIfExpired(A, this.cache.get(A)) : !!this.oldCache.has(A) && !this._deleteIfExpired(A, this.oldCache.get(A));
		}
		peek(A) {
			return this.cache.has(A) ? this._peek(A, this.cache) : this.oldCache.has(A) ? this._peek(A, this.oldCache) : void 0;
		}
		delete(A) {
			const g = this.cache.delete(A);
			return g && this._size--, this.oldCache.delete(A) || g;
		}
		clear() {
			this.cache.clear(), this.oldCache.clear(), this._size = 0;
		}
		resize(A) {
			if (!(A && A > 0)) throw new TypeError("`maxSize` must be a number greater than 0");
			const g = [...this._entriesAscending()], I = g.length - A;
			I < 0 ? (this.cache = new Map(g), this.oldCache = /* @__PURE__ */ new Map(), this._size = g.length) : (I > 0 && this._emitEvictions(g.slice(0, I)), this.oldCache = new Map(g.slice(I)), this.cache = /* @__PURE__ */ new Map(), this._size = 0), this.maxSize = A;
		}
		*keys() {
			for (const [A] of this) yield A;
		}
		*values() {
			for (const [, A] of this) yield A;
		}
		*[Symbol.iterator]() {
			for (const A of this.cache) {
				const [g, I] = A;
				!1 === this._deleteIfExpired(g, I) && (yield [g, I.value]);
			}
			for (const A of this.oldCache) {
				const [g, I] = A;
				this.cache.has(g) || !1 === this._deleteIfExpired(g, I) && (yield [g, I.value]);
			}
		}
		*entriesDescending() {
			let A = [...this.cache];
			for (let g = A.length - 1; g >= 0; --g) {
				const [I, t] = A[g];
				!1 === this._deleteIfExpired(I, t) && (yield [I, t.value]);
			}
			A = [...this.oldCache];
			for (let g = A.length - 1; g >= 0; --g) {
				const [I, t] = A[g];
				this.cache.has(I) || !1 === this._deleteIfExpired(I, t) && (yield [I, t.value]);
			}
		}
		*entriesAscending() {
			for (const [A, g] of this._entriesAscending()) yield [A, g.value];
		}
		get size() {
			if (!this._size) return this.oldCache.size;
			let A = 0;
			for (const g of this.oldCache.keys()) this.cache.has(g) || A++;
			return Math.min(this._size + A, this.maxSize);
		}
		entries() {
			return this.entriesAscending();
		}
		forEach(A, g = this) {
			for (const [I, t] of this.entriesAscending()) A.call(g, t, I, this);
		}
		get [Symbol.toStringTag]() {
			return JSON.stringify([...this.entriesAscending()]);
		}
	}, $B = class A extends Error {
		constructor(...g) {
			super(...g), Error.captureStackTrace && Error.captureStackTrace(this, A), this.name = "AbortError", this.signal = void 0;
		}
	};
	const AC = class extends Error {
		constructor(A, g) {
			super(g), this.errors = A, this.message = g, this.name = "AggregateError";
		}
	};
	var gC = class {
		constructor(A, g, I) {
			this.offset = A, this.length = g, this.data = I;
		}
		get top() {
			return this.offset + this.length;
		}
	}, IC = class {
		constructor(A, g, I) {
			this.offset = A, this.length = g, this.blockIds = I;
		}
	}, tC = class extends WB {
		constructor(A, { blockSize: g = 65536, cacheSize: I = 100 } = {}) {
			super(), this.source = A, this.blockSize = g, this.blockCache = new XB({
				maxSize: I,
				onEviction: (A, g) => {
					this.evictedBlocks.set(A, g);
				}
			}), this.evictedBlocks = /* @__PURE__ */ new Map(), this.blockRequests = /* @__PURE__ */ new Map(), this.blockIdsToFetch = /* @__PURE__ */ new Set(), this.abortedBlockIds = /* @__PURE__ */ new Set();
		}
		get fileSize() {
			return this.source.fileSize;
		}
		async fetch(A, g) {
			const I = [], t = [], i = [];
			this.evictedBlocks.clear();
			for (const { offset: E, length: o } of A) {
				let A = E + o;
				const { fileSize: g } = this;
				null !== g && (A = Math.min(A, g));
				for (let B = Math.floor(E / this.blockSize) * this.blockSize; B < A; B += this.blockSize) {
					const A = Math.floor(B / this.blockSize);
					this.blockCache.has(A) || this.blockRequests.has(A) || (this.blockIdsToFetch.add(A), t.push(A)), this.blockRequests.has(A) && I.push(this.blockRequests.get(A)), i.push(A);
				}
			}
			await async function() {
				return new Promise((A) => setTimeout(A, void 0));
			}(), this.fetchBlocks(g);
			const B = [];
			for (const E of t) this.blockRequests.has(E) && B.push(this.blockRequests.get(E));
			await Promise.allSettled(I), await Promise.allSettled(B);
			const C = [], e = i.filter((A) => this.abortedBlockIds.has(A) || !this.blockCache.has(A));
			if (e.forEach((A) => this.blockIdsToFetch.add(A)), e.length > 0 && g && !g.aborted) {
				this.fetchBlocks();
				for (const A of e) {
					const g = this.blockRequests.get(A);
					if (!g) throw new Error(`Block ${A} is not in the block requests`);
					C.push(g);
				}
				await Promise.allSettled(C);
			}
			if (g && g.aborted) throw new $B("Request was aborted");
			const Q = i.map((A) => this.blockCache.get(A) || this.evictedBlocks.get(A)), a = Q.filter((A) => !A);
			if (a.length) throw new AC(a, "Request failed");
			const s = new Map(function(A, g) {
				const I = Array.isArray(A) ? A : Array.from(A), t = Array.isArray(g) ? g : Array.from(g);
				return I.map((A, g) => [A, t[g]]);
			}(i, Q));
			return this.readSliceData(A, s);
		}
		fetchBlocks(A) {
			if (this.blockIdsToFetch.size > 0) {
				const g = this.groupBlocks(this.blockIdsToFetch), I = g.map(async (g) => ({
					...g,
					...await this.source.fetchSlice(g, A)
				}));
				for (let t = 0; t < g.length; ++t) {
					const i = g[t];
					for (const g of i.blockIds) this.blockRequests.set(g, (async () => {
						try {
							const A = (await Promise.all(I))[t], i = g * this.blockSize, B = i - A.offset, C = Math.min(B + this.blockSize, A.data.byteLength), e = A.data.slice(B, C), Q = new gC(i, e.byteLength, e);
							this.blockCache.set(g, Q), this.abortedBlockIds.delete(g);
						} catch (mI) {
							if (!(mI instanceof $B && "AbortError" === mI.name)) throw mI;
							mI.signal = A, this.blockCache.delete(g), this.abortedBlockIds.add(g);
						} finally {
							this.blockRequests.delete(g);
						}
					})());
				}
				this.blockIdsToFetch.clear();
			}
		}
		groupBlocks(A) {
			const g = Array.from(A).sort((A, g) => A - g);
			if (0 === g.length) return [];
			let I = [], t = null;
			const i = [];
			for (const B of g) null === t || t + 1 === B ? (I.push(B), t = B) : (i.push(new IC(I[0] * this.blockSize, I.length * this.blockSize, I)), I = [B], t = B);
			return i.push(new IC(I[0] * this.blockSize, I.length * this.blockSize, I)), i;
		}
		readSliceData(A, g) {
			return A.map((A) => {
				let I = A.offset + A.length;
				null !== this.fileSize && (I = Math.min(this.fileSize, I));
				const t = Math.floor(A.offset / this.blockSize), i = Math.floor((I - 1) / this.blockSize), B = new ArrayBuffer(A.length), C = new Uint8Array(B);
				for (let e = t; e <= i; ++e) {
					const t = g.get(e);
					if (!t) continue;
					const i = t.offset - A.offset;
					let B, Q = 0, a = 0;
					i < 0 ? Q = -i : i > 0 && (a = i), B = t.top - I < 0 ? t.length - Q : I - t.offset - Q;
					const s = new Uint8Array(t.data, Q, B);
					C.set(s, a);
				}
				return B;
			});
		}
	}, iC = class {
		constructor(A) {
			this.url = A;
		}
		async request(A) {
			throw new Error("request is not implemented");
		}
	}, BC = class extends WB {
		constructor(A, { headers: g, maxRanges: I = 0, allowFullFile: t } = {}) {
			super(), this.client = A, this.headers = g, this.maxRanges = I, this.allowFullFile = t, this._fileSize = null;
		}
		async fetch(A, g) {
			return this.maxRanges >= A.length ? this.fetchSlices(A, g).then((A) => A.map((A) => A.data)) : (this.maxRanges > 0 && A.length, Promise.all(A.map(async (A) => (await this.fetchSlice(A, g)).data)));
		}
		async fetchSlices(A, g) {
			const I = await this.client.request({
				headers: {
					...this.headers,
					Range: `bytes=${A.map(({ offset: A, length: g }) => `${A}-${A + g - 1}`).join(",")}`
				},
				signal: g
			});
			if (I.ok) {
				if (206 === I.status) {
					const { type: t, params: i } = function(A) {
						if (!A) return {
							type: null,
							params: {}
						};
						const [g, ...I] = A.split(";").map((A) => A.trim());
						return {
							type: g,
							params: ZB(I.map((A) => A.split("=")))
						};
					}(I.getHeader("content-type"));
					if ("multipart/byteranges" === t) {
						const A = function(A, g) {
							let I = -1;
							const t = new TextDecoder("ascii"), i = [], B = `--${g}`, C = `${B}--`;
							for (let e = 0; e < 10; ++e) t.decode(new Uint8Array(A, e, B.length)) === B && (I = e);
							if (-1 === I) throw new Error("Could not find initial boundary");
							for (; I < A.byteLength;) {
								const g = t.decode(new Uint8Array(A, I, Math.min(B.length + 1024, A.byteLength - I)));
								if (0 === g.length || g.startsWith(C)) break;
								if (!g.startsWith(B)) throw new Error("Part does not start with boundary");
								const e = g.substr(B.length + 2);
								if (0 === e.length) break;
								const Q = e.indexOf("\r\n\r\n"), a = zB(e.substr(0, Q)), { start: s, end: E, total: o } = VB(a["content-range"]), r = I + B.length + Q + 4, n = E + 1 - s;
								i.push({
									headers: a,
									data: A.slice(r, r + n),
									offset: s,
									length: n,
									fileSize: o
								}), I = r + n + 4;
							}
							return i;
						}(await I.getData(), i.boundary);
						return this._fileSize = A[0].fileSize || null, A;
					}
					const B = await I.getData(), { start: C, end: e, total: Q } = VB(I.getHeader("content-range"));
					this._fileSize = Q || null;
					const a = [{
						data: B,
						offset: C,
						length: e + 1 - C
					}];
					if (A.length > 1) {
						const I = await Promise.all(A.slice(1).map((A) => this.fetchSlice(A, g)));
						return a.concat(I);
					}
					return a;
				}
				{
					if (!this.allowFullFile) throw new Error("Server responded with full file");
					const A = await I.getData();
					return this._fileSize = A.byteLength, [{
						data: A,
						offset: 0,
						length: A.byteLength
					}];
				}
			}
			throw new Error("Error fetching data.");
		}
		async fetchSlice(A, g) {
			const { offset: I, length: t } = A, i = await this.client.request({
				headers: {
					...this.headers,
					Range: `bytes=${I}-${I + t - 1}`
				},
				signal: g
			});
			if (i.ok) {
				if (206 === i.status) {
					const A = await i.getData(), { total: g } = VB(i.getHeader("content-range"));
					return this._fileSize = g || null, {
						data: A,
						offset: I,
						length: t
					};
				}
				{
					if (!this.allowFullFile) throw new Error("Server responded with full file");
					const A = await i.getData();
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
	function CC(A, g) {
		switch (A) {
			case FA.BYTE:
			case FA.ASCII:
			case FA.UNDEFINED: return new Uint8Array(g);
			case FA.SBYTE: return new Int8Array(g);
			case FA.SHORT: return new Uint16Array(g);
			case FA.SSHORT: return new Int16Array(g);
			case FA.LONG:
			case FA.IFD: return new Uint32Array(g);
			case FA.SLONG: return new Int32Array(g);
			case FA.LONG8:
			case FA.IFD8:
			case FA.SLONG8: return new Array(g);
			case FA.RATIONAL: return new Uint32Array(2 * g);
			case FA.SRATIONAL: return new Int32Array(2 * g);
			case FA.FLOAT: return new Float32Array(g);
			case FA.DOUBLE: return new Float64Array(g);
			default: throw new RangeError(`Invalid field type: ${A}`);
		}
	}
	function eC(A, g) {
		switch (g) {
			case FA.BYTE:
			case FA.ASCII:
			case FA.UNDEFINED: return A.readUint8;
			case FA.SBYTE: return A.readInt8;
			case FA.SHORT: return A.readUint16;
			case FA.SSHORT: return A.readInt16;
			case FA.LONG:
			case FA.IFD: return A.readUint32;
			case FA.SLONG: return A.readInt32;
			case FA.LONG8:
			case FA.IFD8: return A.readUint64;
			case FA.SLONG8: return A.readInt64;
			case FA.RATIONAL: return A.readUint32;
			case FA.SRATIONAL: return A.readInt32;
			case FA.FLOAT: return A.readFloat32;
			case FA.DOUBLE: return A.readFloat64;
			default: throw new RangeError(`Invalid field type: ${g}`);
		}
	}
	function QC(A = null, g, I, t, i, B, C = !1) {
		const e = GA(t), Q = A || CC(t, i), a = t === FA.RATIONAL || t === FA.SRATIONAL;
		if (a) for (let s = 0; s < i; s += 2) Q[s] = g.call(I, B + s * e), Q[s + 1] = g.call(I, B + (s * e + 4));
		else for (let s = 0; s < i; ++s) Q[s] = g.call(I, B + s * e);
		return t === FA.ASCII ? new TextDecoder("utf-8").decode(Q) : 1 !== i || C || a ? Q : Q[0];
	}
	JA();
	var aC = class {
		constructor(A, g, I, t, i) {
			this.source = A, this.arrayOffset = g, this.littleEndian = I, this.fieldType = t, this.length = i, this.data = CC(t, i), this.itemSize = GA(t), this.maskBitmap = new Uint8Array(Math.ceil(i / 8)), this.fetchIndexPromises = /* @__PURE__ */ new Map(), this.fullFetchPromise = null;
		}
		async loadAll() {
			return this.fullFetchPromise || (this.fullFetchPromise = this.source.fetch([{
				offset: this.arrayOffset,
				length: this.itemSize * this.length
			}]).then((A) => {
				const g = new xB(A[0], this.arrayOffset, !0, !1), I = QC(this.data, eC(g, this.fieldType), g, this.fieldType, this.length, this.arrayOffset, !0);
				return this.maskBitmap.fill(255), this.fetchIndexPromises.clear(), I;
			})), this.fullFetchPromise;
		}
		async get(A) {
			if (A < 0 || A >= this.data.length) throw new RangeError(`Index ${A} out of bounds for length ${this.data.length}`);
			const g = Math.floor(A / 8), I = 1 << A % 8, t = this.arrayOffset + A * this.itemSize;
			if (0 === (this.maskBitmap[g] & I)) {
				if (!this.fetchIndexPromises.has(A)) {
					const i = this.source.fetch([{
						offset: t,
						length: this.itemSize
					}]).then((i) => {
						const B = new xB(i[0], this.arrayOffset + A * this.itemSize, !0, !1), C = eC(B, this.fieldType).call(B, t);
						return this.data[A] = C, this.maskBitmap[g] |= I, this.fetchIndexPromises.delete(A), C;
					});
					this.fetchIndexPromises.set(A, i);
				}
				return this.fetchIndexPromises.get(A);
			}
			return this.data[A];
		}
	}, sC = class {
		constructor(A, g, I, t) {
			this.actualizedFields = A, this.deferredFields = g, this.deferredFieldsBeingResolved = /* @__PURE__ */ new Map(), this.deferredArrays = I, this.nextIFDByteOffset = t;
		}
		hasTag(A) {
			const g = kA(A);
			return this.actualizedFields.has(g) || this.deferredFields.has(g) || this.deferredArrays.has(g);
		}
		getValue(A) {
			const g = kA(A);
			if (this.deferredFields.has(g) || this.deferredArrays.has(g)) {
				const A = LA[g]?.name || `Tag${g}`;
				throw new Error(`Field '${A}' (${g}) is deferred. Use loadValue() to load it asynchronously.`);
			}
			if (this.actualizedFields.has(g)) return this.actualizedFields.get(g);
		}
		async loadValue(A) {
			const g = kA(A);
			if (this.actualizedFields.has(g)) return this.actualizedFields.get(g);
			if (this.deferredFieldsBeingResolved.has(g)) return this.deferredFieldsBeingResolved.get(g);
			const I = this.deferredFields.get(g);
			if (I) {
				this.deferredFields.delete(g);
				const A = (async () => {
					try {
						const A = await I();
						return this.actualizedFields.set(g, A), A;
					} finally {
						this.deferredFieldsBeingResolved.delete(g);
					}
				})();
				return this.deferredFieldsBeingResolved.set(g, A), A;
			}
			const t = this.deferredArrays.get(g);
			return t ? t.loadAll() : void 0;
		}
		async loadValueIndexed(A, g) {
			const I = kA(A);
			if (this.actualizedFields.has(I)) return this.actualizedFields.get(I)[g];
			if (this.deferredArrays.has(I)) return this.deferredArrays.get(I).get(g);
			if (this.hasTag(I)) {
				const A = await this.loadValue(I);
				if (A && "number" != typeof A) return A[g];
			}
		}
		parseGeoKeyDirectory() {
			const A = this.getValue("GeoKeyDirectory");
			if (!A) return null;
			const g = {};
			for (let I = 4; I <= 4 * A[3]; I += 4) {
				const t = bA[A[I]], i = A[I + 1] || null, B = A[I + 2], C = A[I + 3];
				let e = null;
				if (i) {
					if (e = this.getValue(i), null == e) throw new Error(`Could not get value of geoKey '${t}'.`);
					"string" == typeof e ? e = e.substring(C, C + B - 1) : e.subarray && (e = e.subarray(C, C + B), 1 === B && (e = e[0]));
				} else e = C;
				g[t] = e;
			}
			return g;
		}
		toObject() {
			const A = {};
			for (const [g, I] of this.actualizedFields.entries()) {
				const t = "number" == typeof g ? LA[g] : void 0;
				A[t ? t.name : `Tag${g}`] = I;
			}
			return A;
		}
	}, EC = class {
		constructor(A, g, I, t = !1) {
			this.source = A, this.littleEndian = g, this.bigTiff = I, this.eager = t;
		}
		async getSlice(A, g) {
			const I = this.bigTiff ? 4048 : 1024;
			return new xB((await this.source.fetch([{
				offset: A,
				length: void 0 !== g ? g : I
			}]))[0], A, this.littleEndian, this.bigTiff);
		}
		async parseFileDirectoryAt(A) {
			const g = this.bigTiff ? 20 : 12, I = this.bigTiff ? 8 : 2;
			let t = await this.getSlice(A);
			const i = this.bigTiff ? t.readUint64(A) : t.readUint16(A), B = i * (g + (this.bigTiff ? 16 : 6));
			t.covers(A, B) || (t = await this.getSlice(A, B));
			const C = /* @__PURE__ */ new Map(), e = /* @__PURE__ */ new Map(), Q = /* @__PURE__ */ new Map();
			let a = A + (this.bigTiff ? 8 : 2);
			for (let E = 0; E < i; a += g, ++E) {
				const A = t.readUint16(a), g = t.readUint16(a + 2), I = this.bigTiff ? t.readUint64(a + 4) : t.readUint32(a + 4);
				let i = null, B = null, s = null;
				const E = GA(g), o = a + (this.bigTiff ? 12 : 8), r = LA[A]?.isArray, n = LA[A]?.eager || this.eager;
				if (E * I <= (this.bigTiff ? 8 : 4)) i = QC(CC(g, I), eC(t, g), t, g, I, o, r);
				else {
					const A = t.readOffset(o), C = GA(g) * I;
					if (t.covers(A, C)) i = QC(CC(g, I), eC(t, g), t, g, I, A, r);
					else if (n) {
						const t = await this.getSlice(A, C);
						i = QC(CC(g, I), eC(t, g), t, g, I, A, r);
					} else r ? s = new aC(this.source, A, this.littleEndian, g, I) : B = async () => {
						const t = await this.getSlice(A, C);
						return QC(CC(g, I), eC(t, g), t, g, I, A, r);
					};
				}
				null !== i ? C.set(A, i) : null !== B ? e.set(A, B) : null !== s && Q.set(A, s);
			}
			return new sC(C, e, Q, t.readOffset(A + I + g * i));
		}
	};
	function oC(A, g, I, t) {
		let i = null, B = null;
		const C = GA(g);
		switch (g) {
			case FA.BYTE:
			case FA.ASCII:
			case FA.UNDEFINED:
				i = new Uint8Array(I), B = A.readUint8;
				break;
			case FA.SBYTE:
				i = new Int8Array(I), B = A.readInt8;
				break;
			case FA.SHORT:
				i = new Uint16Array(I), B = A.readUint16;
				break;
			case FA.SSHORT:
				i = new Int16Array(I), B = A.readInt16;
				break;
			case FA.LONG:
			case FA.IFD:
				i = new Uint32Array(I), B = A.readUint32;
				break;
			case FA.SLONG:
				i = new Int32Array(I), B = A.readInt32;
				break;
			case FA.LONG8:
			case FA.IFD8:
				i = new Array(I), B = A.readUint64;
				break;
			case FA.SLONG8:
				i = new Array(I), B = A.readInt64;
				break;
			case FA.RATIONAL:
				i = new Uint32Array(2 * I), B = A.readUint32;
				break;
			case FA.SRATIONAL:
				i = new Int32Array(2 * I), B = A.readInt32;
				break;
			case FA.FLOAT:
				i = new Float32Array(I), B = A.readFloat32;
				break;
			case FA.DOUBLE: i = new Float64Array(I), B = A.readFloat64;
		}
		if (null === i || null === B) throw new RangeError(`Invalid field type: ${g}`);
		if (g !== FA.RATIONAL && g !== FA.SRATIONAL) for (let e = 0; e < I; ++e) i[e] = B.call(A, t + e * C);
		else for (let e = 0; e < I; e += 2) i[e] = B.call(A, t + e * C), i[e + 1] = B.call(A, t + (e * C + 4));
		return g === FA.ASCII ? new TextDecoder("utf-8").decode(i) : i;
	}
	JA();
	var rC = class extends Error {
		constructor(A) {
			super(`No image at index ${A}`), this.index = A;
		}
	}, nC = class {
		async getImage(A = 0) {
			throw new Error("Not implemented");
		}
		async getImageCount() {
			throw new Error("Not implemented");
		}
		async readRasters(A = {}) {
			const { window: g, width: I, height: t } = A;
			let { resX: i, resY: B, bbox: C } = A;
			const e = await this.getImage();
			let Q = e;
			const a = await this.getImageCount(), s = e.getBoundingBox();
			if (g && C) throw new Error("Both \"bbox\" and \"window\" passed.");
			if (I || t) {
				if (g) {
					const [A, I] = e.getOrigin(), [t, i] = e.getResolution();
					C = [
						A + g[0] * t,
						I + g[1] * i,
						A + g[2] * t,
						I + g[3] * i
					];
				}
				const A = C || s;
				if (I) {
					if (i) throw new Error("Both width and resX passed");
					i = (A[2] - A[0]) / I;
				}
				if (t) {
					if (B) throw new Error("Both width and resY passed");
					B = (A[3] - A[1]) / t;
				}
			}
			if (i || B) {
				const A = [];
				for (let g = 0; g < a; ++g) {
					const I = await this.getImage(g), t = I.fileDirectory.getValue("SubfileType"), i = I.fileDirectory.getValue("NewSubfileType");
					(0 === g || 2 === t || 1 & (i || 0)) && A.push(I);
				}
				A.sort((A, g) => A.getWidth() - g.getWidth());
				for (let g = 0; g < A.length; ++g) {
					const I = A[g], t = (s[2] - s[0]) / I.getWidth(), C = (s[3] - s[1]) / I.getHeight();
					if (Q = I, i && i > t || B && B > C) break;
				}
			}
			let E = g;
			if (C) {
				const [A, g] = e.getOrigin(), [I, t] = Q.getResolution(e);
				E = [
					Math.round((C[0] - A) / I),
					Math.round((C[1] - g) / t),
					Math.round((C[2] - A) / I),
					Math.round((C[3] - g) / t)
				], E = [
					Math.min(E[0], E[2]),
					Math.min(E[1], E[3]),
					Math.max(E[0], E[2]),
					Math.max(E[1], E[3])
				];
			}
			return Q.readRasters({
				...A,
				window: E
			});
		}
	}, hC = class A extends nC {
		constructor(A, g, I, t, i = {}) {
			super(), this.source = A, this.parser = new EC(A, g, I, !1), this.littleEndian = g, this.bigTiff = I, this.firstIFDOffset = t, this.cache = i.cache || !1, this.ifdRequests = [], this.ghostValues = null;
		}
		async getSlice(A, g) {
			const I = this.bigTiff ? 4048 : 1024;
			return new xB((await this.source.fetch([{
				offset: A,
				length: void 0 !== g ? g : I
			}]))[0], A, this.littleEndian, this.bigTiff);
		}
		async requestIFD(A) {
			if (this.ifdRequests[A]) return this.ifdRequests[A];
			if (0 === A) return this.ifdRequests[A] = this.parser.parseFileDirectoryAt(this.firstIFDOffset), this.ifdRequests[A];
			if (!this.ifdRequests[A - 1]) try {
				this.ifdRequests[A - 1] = this.requestIFD(A - 1);
			} catch (g) {
				if (g instanceof rC) throw new rC(A);
				throw g;
			}
			return this.ifdRequests[A] = (async () => {
				const g = this.ifdRequests[A - 1];
				if (!g) throw new Error("Previous IFD request missing");
				const I = await g;
				if (0 === I.nextIFDByteOffset) throw new rC(A);
				return this.parser.parseFileDirectoryAt(I.nextIFDByteOffset);
			})(), this.ifdRequests[A];
		}
		async getImage(A = 0) {
			return new JB(await this.requestIFD(A), this.littleEndian, this.cache, this.source);
		}
		async getImageCount() {
			let A = 0, g = !0;
			for (; g;) try {
				await this.requestIFD(A), ++A;
			} catch (I) {
				if (!(I instanceof rC)) throw I;
				g = !1;
			}
			return A;
		}
		async getGhostValues() {
			const A = this.bigTiff ? 16 : 8;
			if (null !== this.ghostValues) return this.ghostValues;
			let g = await this.getSlice(A, 130);
			if ("GDAL_STRUCTURAL_METADATA_SIZE=" === oC(g, FA.ASCII, 30, A)) {
				const I = oC(g, FA.ASCII, 130, A).split("\n")[0], t = Number(I.split("=")[1].split(" ")[0]) + I.length;
				t > 130 && (g = await this.getSlice(A, t));
				const i = oC(g, FA.ASCII, t, A), B = {};
				i.split("\n").filter((A) => A.length > 0).map((A) => A.split("=")).forEach(([A, g]) => {
					B[A] = g;
				}), this.ghostValues = B;
			}
			return this.ghostValues;
		}
		static async fromSource(g, I, t) {
			const i = (await g.fetch([{
				offset: 0,
				length: 1024
			}], t))[0], B = new HB(i), C = B.getUint16(0, !1);
			let e;
			if (18761 === C) e = !0;
			else {
				if (19789 !== C) throw new TypeError("Invalid byte order value.");
				e = !1;
			}
			const Q = B.getUint16(2, e);
			let a;
			if (42 === Q) a = !1;
			else {
				if (43 !== Q) throw new TypeError("Invalid magic number.");
				if (a = !0, 8 !== B.getUint16(4, e)) throw new Error("Unsupported offset byte-size.");
			}
			const s = a ? B.getUint64(8, e) : B.getUint32(4, e);
			return new A(g, e, a, s, I);
		}
		close() {
			return "function" == typeof this.source.close && this.source.close();
		}
	};
	const lC = Object.freeze({
		"cor-real": Object.freeze([
			"red",
			"green",
			"blue"
		]),
		vegetacao: Object.freeze(["red", "nir"]),
		agua: Object.freeze([
			"red",
			"green",
			"blue",
			"nir"
		]),
		queimada: Object.freeze([
			"swir22",
			"nir",
			"red"
		]),
		radar: Object.freeze(["vv"]),
		"radar-hh": Object.freeze(["hh"]),
		"radar-cruzada": Object.freeze(["vh"]),
		"cor-real-cbers": Object.freeze([
			"red",
			"green",
			"blue"
		]),
		"hospedada-cor": Object.freeze([
			"red",
			"green",
			"blue"
		]),
		"hospedada-infravermelho": Object.freeze([
			"nir",
			"red",
			"green"
		]),
		"hospedada-vegetacao": Object.freeze(["red", "nir"]),
		"hospedada-agua": Object.freeze([
			"red",
			"green",
			"blue",
			"nir"
		])
	}), cC = Object.freeze({
		vv: "vh",
		hh: "hv"
	}), wC = Object.freeze({
		radar: "calibracao",
		"radar-hh": "calibracao",
		"radar-cruzada": "cruzada",
		"cor-real-cbers": "realce",
		"hospedada-cor": "hospedada",
		"hospedada-infravermelho": "hospedada",
		"hospedada-vegetacao": "hospedada",
		"hospedada-agua": "hospedada"
	}), DC = Object.freeze([-25, 0]), dC = Object.freeze([-30, -5]), yC = Object.freeze([.02, .98]), fC = (A) => 1e-4 * A - .1;
	function SC(A, g, I) {
		const t = /* @__PURE__ */ new Uint8ClampedArray(65536);
		for (let i = 1; i < 65536; i += 1) {
			const B = Math.min(1, Math.max(0, (fC(i) - A) / (g - A)));
			t[i] = Math.round(255 * B ** (1 / I));
		}
		return t;
	}
	let uC = null, GC = null;
	const NC = () => uC ?? (uC = SC(0, .3, 2.2)), kC = Object.freeze([
		[
			-.2,
			214,
			207,
			189
		],
		[
			.1,
			227,
			211,
			161
		],
		[
			.3,
			201,
			194,
			122
		],
		[
			.5,
			143,
			179,
			92
		],
		[
			.7,
			63,
			138,
			58
		],
		[
			.85,
			29,
			90,
			38
		]
	]), FC = [
		31,
		111,
		209
	];
	function MC(A, g) {
		const I = A + g;
		return I > 1e-6 || I < -1e-6 ? (A - g) / I : 0;
	}
	const RC = (A, g) => MC(fC(A), fC(g)), UC = (A, g, I) => function(A, g, I, t) {
		let i = 0;
		for (; i < g.length - 1 && A > g[i + 1][0];) i += 1;
		const B = g[i], C = g[Math.min(i + 1, g.length - 1)], e = C === B ? 0 : Math.min(1, Math.max(0, (A - B[0]) / (C[0] - B[0])));
		I[t] = B[1] + (C[1] - B[1]) * e, I[t + 1] = B[2] + (C[2] - B[2]) * e, I[t + 2] = B[3] + (C[3] - B[3]) * e, I[t + 3] = 255;
	}(A, kC, g, I);
	function LC(A, g, I, t, i, B) {
		const C = 96 + .55 * (.299 * A + .587 * g + .114 * I), e = Math.min(1, Math.max(0, t / .3));
		i[B] = C + (FC[0] - C) * e, i[B + 1] = C + (FC[1] - C) * e, i[B + 2] = C + (FC[2] - C) * e, i[B + 3] = 255;
	}
	const pC = Object.freeze({
		"cor-real"(A, g, I) {
			if (!A[0] || !A[1] || !A[2]) return !1;
			const t = NC();
			return g[I] = t[A[0]], g[I + 1] = t[A[1]], g[I + 2] = t[A[2]], g[I + 3] = 255, !0;
		},
		vegetacao: (A, g, I) => !(!A[0] || !A[1] || (UC(RC(A[1], A[0]), g, I), 0)),
		agua(A, g, I) {
			if (!(A[0] && A[1] && A[2] && A[3])) return !1;
			const t = NC();
			return LC(t[A[0]], t[A[1]], t[A[2]], RC(A[1], A[3]), g, I), !0;
		},
		queimada(A, g, I) {
			if (!A[0] || !A[1] || !A[2]) return !1;
			const t = GC ?? (GC = SC(0, .4, 1.5));
			return g[I] = t[A[0]], g[I + 1] = t[A[1]], g[I + 2] = t[A[2]], g[I + 3] = 255, !0;
		}
	});
	function mC(A) {
		const [g, I] = DC, t = 255 / (I - g);
		return (I, i, B) => {
			if (!(I[0] > 0)) return !1;
			const C = (20 * Math.log10(I[0]) - A - g) * t;
			return i[B] = C, i[B + 1] = C, i[B + 2] = C, i[B + 3] = 255, !0;
		};
	}
	function YC(A, g) {
		let I = 0, t = A.length - 1;
		if (!(g > A[0])) return 0;
		if (g >= A[t]) return t - 1;
		for (; t - I > 1;) {
			const i = I + t >> 1;
			A[i] <= g ? I = i : t = i;
		}
		return I;
	}
	const KC = (A) => Array.isArray(A) && A.every((g, I) => Number.isFinite(g) && (0 === I || g > A[I - 1]));
	function bC(A, g) {
		const I = Math.max(0, A - 1) / 254;
		return I * I * g;
	}
	function _C(A, g) {
		const I = lC[A];
		if (!function(A, g, I) {
			const t = g.map((g) => A?.amostras?.[g]);
			return !!t.every((A) => Number.isInteger(A) && A >= 0) && ("direta" === A.codificacao?.tipo ? !I : "raiz" === A.codificacao?.tipo && A.realce?.gama > 0 && t.every((g) => A.codificacao.teto?.[g] > 0 && Number.isFinite(A.realce.lo?.[g]) && Number.isFinite(A.realce.hi?.[g]) && A.realce.hi[g] > A.realce.lo[g]));
		}(g, I, "hospedada-vegetacao" === A || "hospedada-agua" === A)) return null;
		const t = (A) => {
			return t = g.codificacao.teto[g.amostras[I[A]]], Float32Array.from({ length: 256 }, (A, g) => bC(g, t));
			var t;
		};
		if ("hospedada-vegetacao" === A) {
			const A = t(0), g = t(1);
			return (I, t, i) => (UC(MC(g[I[1]], A[I[0]]), t, i), !0);
		}
		const i = [
			0,
			1,
			2
		].map((A) => function({ codificacao: A, realce: g }, I) {
			if ("direta" === A.tipo) return Uint8ClampedArray.from({ length: 256 }, (A, g) => g);
			const t = g.lo[I], i = g.hi[I] - t;
			return Uint8ClampedArray.from({ length: 256 }, (B, C) => 255 * Math.min(1, Math.max(0, (bC(C, A.teto[I]) - t) / i)) ** (1 / g.gama));
		}(g, g.amostras[I[A]]));
		if ("hospedada-agua" === A) {
			const A = t(1), g = t(3);
			return (I, t, B) => (LC(i[0][I[0]], i[1][I[1]], i[2][I[2]], MC(A[I[1]], g[I[3]]), t, B), !0);
		}
		return (A, g, I) => (g[I] = i[0][A[0]], g[I + 1] = i[1][A[1]], g[I + 2] = i[2][A[2]], g[I + 3] = 255, !0);
	}
	const JC = Object.freeze({
		radar: (A) => Number.isFinite(A?.k) ? mC(A.k) : null,
		"radar-hh": (A) => Number.isFinite(A?.k) ? mC(A.k) : null,
		"radar-cruzada": (A) => {
			return Number.isFinite(A?.k) && (g = A?.ruido, Boolean(g) && KC(g.linhas) && g.linhas.length >= 1 && Array.isArray(g.colunas) && Array.isArray(g.valores) && g.colunas.length === g.linhas.length && g.valores.length === g.linhas.length && g.colunas.every((A, I) => KC(A) && A.length >= 2 && Array.isArray(g.valores[I]) && g.valores[I].length === A.length && g.valores[I].every((A) => Number.isFinite(A) && A >= 0))) && Object.values(cC).includes(A?.banda) ? function({ k: A, ruido: g }) {
				const [I, t] = dC, i = 255 / (t - I), B = function({ linhas: A, colunas: g, valores: I }) {
					const t = (A, t) => {
						const i = g[A], B = YC(i, t), C = Math.min(1, Math.max(0, (t - i[B]) / (i[B + 1] - i[B])));
						return I[A][B] * (1 - C) + I[A][B + 1] * C;
					};
					return (g, I) => {
						if (!Number.isFinite(g) || !Number.isFinite(I)) return NaN;
						if (1 === A.length) return t(0, g);
						const i = YC(A, I), B = Math.min(1, Math.max(0, (I - A[i]) / (A[i + 1] - A[i])));
						return t(i, g) * (1 - B) + t(i + 1, g) * B;
					};
				}(g);
				return (g, t, C, e, Q) => {
					if (!(g[0] > 0)) return !1;
					const a = B(e, Q);
					if (!Number.isFinite(a)) return !1;
					const s = ((A, g, I) => Math.max(0, A * A - g) / 10 ** (I / 10))(g[0], a, A), E = s > 0 ? (10 * Math.log10(s) - I) * i : 0;
					return t[C] = E, t[C + 1] = E, t[C + 2] = E, t[C + 3] = 255, !0;
				};
			}(A) : null;
			var g;
		},
		"cor-real-cbers": (A) => ((A) => Array.isArray(A?.lo) && Array.isArray(A?.hi) && 3 === A.lo.length && 3 === A.hi.length && A.lo.every((g, I) => Number.isFinite(g) && Number.isFinite(A.hi[I]) && A.hi[I] > g))(A) ? function({ lo: A, hi: g }) {
			const I = g.map((g, I) => 255 / (g - A[I]));
			return (g, t, i) => !!(g[0] && g[1] && g[2]) && (t[i] = (g[0] - A[0]) * I[0], t[i + 1] = (g[1] - A[1]) * I[1], t[i + 2] = (g[2] - A[2]) * I[2], t[i + 3] = 255, !0);
		}(A) : null,
		"hospedada-cor": (A) => _C("hospedada-cor", A),
		"hospedada-infravermelho": (A) => _C("hospedada-infravermelho", A),
		"hospedada-vegetacao": (A) => _C("hospedada-vegetacao", A),
		"hospedada-agua": (A) => _C("hospedada-agua", A)
	});
	function HC(A, g) {
		if (Object.hasOwn(pC, A)) return {
			bandas: lC[A],
			pintar: pC[A]
		};
		if (!Object.hasOwn(JC, A)) return null;
		const I = wC[A];
		if ("cruzada" === I) {
			const t = Object.values(cC).includes(g?.banda) ? g.banda : null;
			return {
				bandas: t ? Object.freeze([t]) : lC[A],
				parametro: I,
				pedeOPixel: !0,
				pintar: JC[A](g)
			};
		}
		return {
			bandas: lC[A],
			parametro: I,
			pintar: JC[A](g)
		};
	}
	var xC = 6378137, qC = .0066943799901413165, vC = 484813681109536e-20, OC = Math.PI / 2, TC = .017453292519943295, PC = 57.29577951308232, jC = Math.PI / 4, ZC = 2 * Math.PI, zC = 3.14159265359, VC = {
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
	}, WC = {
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
	}, XC = /[\s_\-\/\(\)]/g;
	function $C(A, g) {
		if (A[g]) return A[g];
		for (var I, t = Object.keys(A), i = g.toLowerCase().replace(XC, ""), B = -1; ++B < t.length;) if ((I = t[B]).toLowerCase().replace(XC, "") === i) return A[I];
	}
	function Ae(A) {
		var g, I, t, i = {}, B = A.split("+").map(function(A) {
			return A.trim();
		}).filter(function(A) {
			return A;
		}).reduce(function(A, g) {
			var I = g.split("=");
			return I.push(!0), A[I[0].toLowerCase()] = I[1], A;
		}, {}), C = {
			proj: "projName",
			datum: "datumCode",
			rf: function(A) {
				i.rf = parseFloat(A);
			},
			lat_0: function(A) {
				i.lat0 = A * TC;
			},
			lat_1: function(A) {
				i.lat1 = A * TC;
			},
			lat_2: function(A) {
				i.lat2 = A * TC;
			},
			lat_ts: function(A) {
				i.lat_ts = A * TC;
			},
			lon_0: function(A) {
				i.long0 = A * TC;
			},
			lon_1: function(A) {
				i.long1 = A * TC;
			},
			lon_2: function(A) {
				i.long2 = A * TC;
			},
			alpha: function(A) {
				i.alpha = parseFloat(A) * TC;
			},
			gamma: function(A) {
				i.rectified_grid_angle = parseFloat(A) * TC;
			},
			lonc: function(A) {
				i.longc = A * TC;
			},
			x_0: function(A) {
				i.x0 = parseFloat(A);
			},
			y_0: function(A) {
				i.y0 = parseFloat(A);
			},
			k_0: function(A) {
				i.k0 = parseFloat(A);
			},
			k: function(A) {
				i.k0 = parseFloat(A);
			},
			a: function(A) {
				i.a = parseFloat(A);
			},
			b: function(A) {
				i.b = parseFloat(A);
			},
			r: function(A) {
				i.a = i.b = parseFloat(A);
			},
			r_a: function() {
				i.R_A = !0;
			},
			zone: function(A) {
				i.zone = parseInt(A, 10);
			},
			south: function() {
				i.utmSouth = !0;
			},
			towgs84: function(A) {
				i.datum_params = A.split(",").map(function(A) {
					return parseFloat(A);
				});
			},
			to_meter: function(A) {
				i.to_meter = parseFloat(A);
			},
			units: function(A) {
				i.units = A;
				var g = $C(WC, A);
				g && (i.to_meter = g.to_meter);
			},
			from_greenwich: function(A) {
				i.from_greenwich = A * TC;
			},
			pm: function(A) {
				i.from_greenwich = ($C(VC, A) || parseFloat(A)) * TC;
			},
			nadgrids: function(A) {
				"@null" === A ? i.datumCode = "none" : i.nadgrids = A;
			},
			axis: function(A) {
				var g = "ewnsud";
				3 === A.length && -1 !== g.indexOf(A.substr(0, 1)) && -1 !== g.indexOf(A.substr(1, 1)) && -1 !== g.indexOf(A.substr(2, 1)) && (i.axis = A);
			},
			approx: function() {
				i.approx = !0;
			},
			over: function() {
				i.over = !0;
			}
		};
		for (g in B) I = B[g], g in C ? "function" == typeof (t = C[g]) ? t(I) : i[t] = I : i[g] = I;
		return "string" == typeof i.datumCode && "WGS84" !== i.datumCode && (i.datumCode = i.datumCode.toLowerCase()), i.projStr = A, i;
	}
	var ge = class {
		static getId(A) {
			const g = A.find((A) => Array.isArray(A) && "ID" === A[0]);
			return g && g.length >= 3 ? {
				authority: g[1],
				code: parseInt(g[2], 10)
			} : null;
		}
		static convertUnit(A, g = "unit") {
			if (!A || A.length < 3) return {
				type: g,
				name: "unknown",
				conversion_factor: null
			};
			const I = A[1], t = parseFloat(A[2]) || null, i = A.find((A) => Array.isArray(A) && "ID" === A[0]);
			return {
				type: g,
				name: I,
				conversion_factor: t,
				id: i ? {
					authority: i[1],
					code: parseInt(i[2], 10)
				} : null
			};
		}
		static convertAxis(A) {
			const g = A[1] || "Unknown";
			let I;
			const t = g.match(/^\((.)\)$/);
			if (t) {
				const A = t[1].toUpperCase();
				if ("E" === A) I = "east";
				else if ("N" === A) I = "north";
				else {
					if ("U" !== A) throw new Error(`Unknown axis abbreviation: ${A}`);
					I = "up";
				}
			} else I = A[2] ? A[2].toLowerCase() : "unknown";
			const i = A.find((A) => Array.isArray(A) && "ORDER" === A[0]), B = i ? parseInt(i[1], 10) : null, C = A.find((A) => Array.isArray(A) && ("LENGTHUNIT" === A[0] || "ANGLEUNIT" === A[0] || "SCALEUNIT" === A[0]));
			return {
				name: g,
				direction: I,
				unit: this.convertUnit(C),
				order: B
			};
		}
		static extractAxes(A) {
			return A.filter((A) => Array.isArray(A) && "AXIS" === A[0]).map((A) => this.convertAxis(A)).sort((A, g) => (A.order || 0) - (g.order || 0));
		}
		static convert(A, g = {}) {
			switch (A[0]) {
				case "PROJCRS":
					g.type = "ProjectedCRS", g.name = A[1], g.base_crs = A.find((A) => Array.isArray(A) && "BASEGEOGCRS" === A[0]) ? this.convert(A.find((A) => Array.isArray(A) && "BASEGEOGCRS" === A[0])) : null, g.conversion = A.find((A) => Array.isArray(A) && "CONVERSION" === A[0]) ? this.convert(A.find((A) => Array.isArray(A) && "CONVERSION" === A[0])) : null;
					const I = A.find((A) => Array.isArray(A) && "CS" === A[0]);
					I && (g.coordinate_system = {
						type: I[1],
						axis: this.extractAxes(A)
					});
					const t = A.find((A) => Array.isArray(A) && "LENGTHUNIT" === A[0]);
					if (t) {
						const A = this.convertUnit(t);
						g.coordinate_system.unit = A;
					}
					g.id = this.getId(A);
					break;
				case "BASEGEOGCRS":
				case "GEOGCRS":
					g.type = "GeographicCRS", g.name = A[1];
					const i = A.find((A) => Array.isArray(A) && ("DATUM" === A[0] || "ENSEMBLE" === A[0]));
					if (i) {
						const I = this.convert(i);
						"ENSEMBLE" === i[0] ? g.datum_ensemble = I : g.datum = I;
						const t = A.find((A) => Array.isArray(A) && "PRIMEM" === A[0]);
						t && "Greenwich" !== t[1] && (I.prime_meridian = {
							name: t[1],
							longitude: parseFloat(t[2])
						});
					}
					g.coordinate_system = {
						type: "ellipsoidal",
						axis: this.extractAxes(A)
					}, g.id = this.getId(A);
					break;
				case "DATUM":
					g.type = "GeodeticReferenceFrame", g.name = A[1], g.ellipsoid = A.find((A) => Array.isArray(A) && "ELLIPSOID" === A[0]) ? this.convert(A.find((A) => Array.isArray(A) && "ELLIPSOID" === A[0])) : null;
					break;
				case "ENSEMBLE":
					g.type = "DatumEnsemble", g.name = A[1], g.members = A.filter((A) => Array.isArray(A) && "MEMBER" === A[0]).map((A) => ({
						type: "DatumEnsembleMember",
						name: A[1],
						id: this.getId(A)
					}));
					const B = A.find((A) => Array.isArray(A) && "ENSEMBLEACCURACY" === A[0]);
					B && (g.accuracy = parseFloat(B[1]));
					const C = A.find((A) => Array.isArray(A) && "ELLIPSOID" === A[0]);
					C && (g.ellipsoid = this.convert(C)), g.id = this.getId(A);
					break;
				case "ELLIPSOID":
					g.type = "Ellipsoid", g.name = A[1], g.semi_major_axis = parseFloat(A[2]), g.inverse_flattening = parseFloat(A[3]), A.find((A) => Array.isArray(A) && "LENGTHUNIT" === A[0]) && this.convert(A.find((A) => Array.isArray(A) && "LENGTHUNIT" === A[0]), g);
					break;
				case "CONVERSION":
					g.type = "Conversion", g.name = A[1], g.method = A.find((A) => Array.isArray(A) && "METHOD" === A[0]) ? this.convert(A.find((A) => Array.isArray(A) && "METHOD" === A[0])) : null, g.parameters = A.filter((A) => Array.isArray(A) && "PARAMETER" === A[0]).map((A) => this.convert(A));
					break;
				case "METHOD":
					g.type = "Method", g.name = A[1], g.id = this.getId(A);
					break;
				case "PARAMETER":
					g.type = "Parameter", g.name = A[1], g.value = parseFloat(A[2]), g.unit = this.convertUnit(A.find((A) => Array.isArray(A) && ("LENGTHUNIT" === A[0] || "ANGLEUNIT" === A[0] || "SCALEUNIT" === A[0]))), g.id = this.getId(A);
					break;
				case "BOUNDCRS":
					g.type = "BoundCRS";
					const e = A.find((A) => Array.isArray(A) && "SOURCECRS" === A[0]);
					if (e) {
						const A = e.find((A) => Array.isArray(A));
						g.source_crs = A ? this.convert(A) : null;
					}
					const Q = A.find((A) => Array.isArray(A) && "TARGETCRS" === A[0]);
					if (Q) {
						const A = Q.find((A) => Array.isArray(A));
						g.target_crs = A ? this.convert(A) : null;
					}
					const a = A.find((A) => Array.isArray(A) && "ABRIDGEDTRANSFORMATION" === A[0]);
					g.transformation = a ? this.convert(a) : null;
					break;
				case "ABRIDGEDTRANSFORMATION":
					if (g.type = "Transformation", g.name = A[1], g.method = A.find((A) => Array.isArray(A) && "METHOD" === A[0]) ? this.convert(A.find((A) => Array.isArray(A) && "METHOD" === A[0])) : null, g.parameters = A.filter((A) => Array.isArray(A) && ("PARAMETER" === A[0] || "PARAMETERFILE" === A[0])).map((A) => "PARAMETER" === A[0] ? this.convert(A) : "PARAMETERFILE" === A[0] ? {
						name: A[1],
						value: A[2],
						id: {
							authority: "EPSG",
							code: 8656
						}
					} : void 0), 7 === g.parameters.length) {
						const A = g.parameters[6];
						"Scale difference" === A.name && (A.value = Math.round(0xe8d4a51000 * (A.value - 1)) / 1e6);
					}
					g.id = this.getId(A);
					break;
				case "AXIS":
					g.coordinate_system || (g.coordinate_system = {
						type: "unspecified",
						axis: []
					}), g.coordinate_system.axis.push(this.convertAxis(A));
					break;
				case "LENGTHUNIT":
					const s = this.convertUnit(A, "LinearUnit");
					g.coordinate_system && g.coordinate_system.axis && g.coordinate_system.axis.forEach((A) => {
						A.unit || (A.unit = s);
					}), s.conversion_factor && 1 !== s.conversion_factor && g.semi_major_axis && (g.semi_major_axis = {
						value: g.semi_major_axis,
						unit: s
					});
					break;
				default: g.keyword = A[0];
			}
			return g;
		}
	}, Ie = class extends ge {
		static convert(A, g = {}) {
			return super.convert(A, g), g.coordinate_system && "Cartesian" === g.coordinate_system.subtype && delete g.coordinate_system, g.usage && delete g.usage, g;
		}
	}, te = class extends ge {
		static convert(A, g = {}) {
			super.convert(A, g);
			const I = A.find((A) => Array.isArray(A) && "CS" === A[0]);
			I && (g.coordinate_system = {
				subtype: I[1],
				axis: this.extractAxes(A)
			});
			const t = A.find((A) => Array.isArray(A) && "USAGE" === A[0]);
			if (t) {
				const A = t.find((A) => Array.isArray(A) && "SCOPE" === A[0]), I = t.find((A) => Array.isArray(A) && "AREA" === A[0]), i = t.find((A) => Array.isArray(A) && "BBOX" === A[0]);
				g.usage = {}, A && (g.usage.scope = A[1]), I && (g.usage.area = I[1]), i && (g.usage.bbox = i.slice(1));
			}
			return g;
		}
	};
	var ie = 1, Be = /\s/, Ce = /[A-Za-z]/, ee = /[A-Za-z84_]/, Qe = /[,\]]/, ae = /[\d\.E\-\+]/;
	function se(A) {
		if ("string" != typeof A) throw new Error("not a string");
		this.text = A.trim(), this.level = 0, this.place = 0, this.root = null, this.stack = [], this.currentObject = null, this.state = ie;
	}
	function Ee(A, g, I) {
		Array.isArray(g) && (I.unshift(g), g = null);
		var t = g ? {} : A, i = I.reduce(function(A, g) {
			return oe(g, A), A;
		}, t);
		g && (A[g] = i);
	}
	function oe(A, g) {
		if (Array.isArray(A)) {
			var I = A.shift();
			if ("PARAMETER" === I && (I = A.shift()), 1 === A.length) return Array.isArray(A[0]) ? (g[I] = {}, void oe(A[0], g[I])) : void (g[I] = A[0]);
			if (A.length) if ("TOWGS84" !== I) {
				if ("AXIS" === I) return I in g || (g[I] = []), void g[I].push(A);
				var t;
				switch (Array.isArray(I) || (g[I] = {}), I) {
					case "UNIT":
					case "PRIMEM":
					case "VERT_DATUM":
						g[I] = {
							name: A[0].toLowerCase(),
							convert: A[1]
						}, 3 === A.length && oe(A[2], g[I]);
						return;
					case "SPHEROID":
					case "ELLIPSOID":
						g[I] = {
							name: A[0],
							a: A[1],
							rf: A[2]
						}, 4 === A.length && oe(A[3], g[I]);
						return;
					case "EDATUM":
					case "ENGINEERINGDATUM":
					case "LOCAL_DATUM":
					case "DATUM":
					case "VERT_CS":
					case "VERTCRS":
					case "VERTICALCRS":
						A[0] = ["name", A[0]], Ee(g, I, A);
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
						A[0] = ["name", A[0]], Ee(g, I, A), g[I].type = I;
						return;
					default:
						for (t = -1; ++t < A.length;) if (!Array.isArray(A[t])) return oe(A, g[I]);
						return Ee(g, I, A);
				}
			} else g[I] = A;
			else g[I] = !0;
		} else g[A] = !0;
	}
	function re(A) {
		return .017453292519943295 * A;
	}
	function ne(A) {
		const g = (A.projName || "").toLowerCase().replace(/_/g, " ");
		A.long0 || !A.longc || "albers conic equal area" !== g && "lambert azimuthal equal area" !== g || (A.long0 = A.longc), A.lat_ts || !A.lat1 || "stereographic south pole" !== g && "polar stereographic (variant b)" !== g ? A.lat_ts || !A.lat0 || "polar stereographic" !== g && "polar stereographic (variant a)" !== g || (A.lat_ts = A.lat0, A.lat0 = re(A.lat0 > 0 ? 90 : -90), delete A.lat1) : (A.lat0 = re(A.lat1 > 0 ? 90 : -90), A.lat_ts = A.lat1, delete A.lat1);
	}
	function he(A) {
		let g = {
			units: null,
			to_meter: void 0
		};
		return "string" == typeof A ? (g.units = A.toLowerCase(), "metre" === g.units && (g.units = "meter"), "meter" === g.units && (g.to_meter = 1)) : A && A.name && (g.units = A.name.toLowerCase(), "metre" === g.units && (g.units = "meter"), g.to_meter = A.conversion_factor), g;
	}
	function le(A) {
		return "object" == typeof A ? A.value * A.unit.conversion_factor : A;
	}
	function ce(A, g) {
		A.ellipsoid.radius ? (g.a = A.ellipsoid.radius, g.rf = 0) : (g.a = le(A.ellipsoid.semi_major_axis), void 0 !== A.ellipsoid.inverse_flattening ? g.rf = A.ellipsoid.inverse_flattening : void 0 !== A.ellipsoid.semi_major_axis && void 0 !== A.ellipsoid.semi_minor_axis && (g.rf = g.a / (g.a - le(A.ellipsoid.semi_minor_axis))));
	}
	function we(A, g = {}) {
		return A && "object" == typeof A ? "BoundCRS" === A.type ? (we(A.source_crs, g), A.transformation && (A.transformation.method && "NTv2" === A.transformation.method.name ? g.nadgrids = A.transformation.parameters[0].value : g.datum_params = A.transformation.parameters.map((A) => A.value)), g) : (Object.keys(A).forEach((I) => {
			const t = A[I];
			if (null !== t) switch (I) {
				case "name":
					if (g.srsCode) break;
					g.name = t, g.srsCode = t;
					break;
				case "type":
					"GeographicCRS" === t ? g.projName = "longlat" : "ProjectedCRS" === t && A.conversion && A.conversion.method && (g.projName = A.conversion.method.name);
					break;
				case "datum":
				case "datum_ensemble":
					t.ellipsoid && (g.ellps = t.ellipsoid.name, ce(t, g)), t.prime_meridian && (g.from_greenwich = t.prime_meridian.longitude * Math.PI / 180);
					break;
				case "ellipsoid":
					g.ellps = t.name, ce(t, g);
					break;
				case "prime_meridian":
					g.long0 = (t.longitude || 0) * Math.PI / 180;
					break;
				case "coordinate_system":
					if (t.axis) {
						if (g.axis = t.axis.map((A) => {
							const g = A.direction;
							if ("east" === g) return "e";
							if ("north" === g) return "n";
							if ("west" === g) return "w";
							if ("south" === g) return "s";
							throw new Error(`Unknown axis direction: ${g}`);
						}).join("") + "u", t.unit) {
							const { units: A, to_meter: I } = he(t.unit);
							g.units = A, g.to_meter = I;
						} else if (t.axis[0] && t.axis[0].unit) {
							const { units: A, to_meter: I } = he(t.axis[0].unit);
							g.units = A, g.to_meter = I;
						}
					}
					break;
				case "id":
					t.authority && t.code && (g.title = t.authority + ":" + t.code);
					break;
				case "conversion":
					t.method && t.method.name && (g.projName = t.method.name), t.parameters && t.parameters.forEach((A) => {
						const I = A.name.toLowerCase().replace(/\s+/g, "_"), t = A.value;
						A.unit && A.unit.conversion_factor ? g[I] = t * A.unit.conversion_factor : "degree" === A.unit ? g[I] = t * Math.PI / 180 : g[I] = t;
					});
					break;
				case "unit":
					t.name && (g.units = t.name.toLowerCase(), "metre" === g.units && (g.units = "meter")), t.conversion_factor && (g.to_meter = t.conversion_factor);
					break;
				case "base_crs": we(t, g), g.datumCode = t.id ? t.id.authority + "_" + t.id.code : t.name;
			}
		}), void 0 !== g.latitude_of_false_origin && (g.lat0 = g.latitude_of_false_origin), void 0 !== g.longitude_of_false_origin && (g.long0 = g.longitude_of_false_origin), void 0 !== g.latitude_of_standard_parallel && (g.lat0 = g.latitude_of_standard_parallel, g.lat1 = g.latitude_of_standard_parallel), void 0 !== g.latitude_of_1st_standard_parallel && (g.lat1 = g.latitude_of_1st_standard_parallel), void 0 !== g.latitude_of_2nd_standard_parallel && (g.lat2 = g.latitude_of_2nd_standard_parallel), void 0 !== g.latitude_of_projection_centre && (g.lat0 = g.latitude_of_projection_centre), void 0 !== g.longitude_of_projection_centre && (g.longc = g.longitude_of_projection_centre), void 0 !== g.easting_at_false_origin && (g.x0 = g.easting_at_false_origin), void 0 !== g.northing_at_false_origin && (g.y0 = g.northing_at_false_origin), void 0 !== g.latitude_of_natural_origin && (g.lat0 = g.latitude_of_natural_origin), void 0 !== g.longitude_of_natural_origin && (g.long0 = g.longitude_of_natural_origin), void 0 !== g.longitude_of_origin && (g.long0 = g.longitude_of_origin), void 0 !== g.false_easting && (g.x0 = g.false_easting), g.easting_at_projection_centre && (g.x0 = g.easting_at_projection_centre), void 0 !== g.false_northing && (g.y0 = g.false_northing), g.northing_at_projection_centre && (g.y0 = g.northing_at_projection_centre), void 0 !== g.standard_parallel_1 && (g.lat1 = g.standard_parallel_1), void 0 !== g.standard_parallel_2 && (g.lat2 = g.standard_parallel_2), void 0 !== g.scale_factor_at_natural_origin && (g.k0 = g.scale_factor_at_natural_origin), void 0 !== g.scale_factor_at_projection_centre && (g.k0 = g.scale_factor_at_projection_centre), void 0 !== g.scale_factor_on_pseudo_standard_parallel && (g.k0 = g.scale_factor_on_pseudo_standard_parallel), void 0 !== g.azimuth && (g.alpha = g.azimuth), void 0 !== g.azimuth_at_projection_centre && (g.alpha = g.azimuth_at_projection_centre), g.angle_from_rectified_to_skew_grid && (g.rectified_grid_angle = g.angle_from_rectified_to_skew_grid), ne(g), g) : A;
	}
	se.prototype.readCharicter = function() {
		var A = this.text[this.place++];
		if (4 !== this.state) for (; Be.test(A);) {
			if (this.place >= this.text.length) return;
			A = this.text[this.place++];
		}
		switch (this.state) {
			case ie: return this.neutral(A);
			case 2: return this.keyword(A);
			case 4: return this.quoted(A);
			case 5: return this.afterquote(A);
			case 3: return this.number(A);
			case -1: return;
		}
	}, se.prototype.afterquote = function(A) {
		if ("\"" === A) return this.word += "\"", void (this.state = 4);
		if (Qe.test(A)) return this.word = this.word.trim(), void this.afterItem(A);
		throw new Error("havn't handled \"" + A + "\" in afterquote yet, index " + this.place);
	}, se.prototype.afterItem = function(A) {
		"," === A ? (null !== this.word && this.currentObject.push(this.word), this.word = null, this.state = ie) : "]" === A && (this.level--, null !== this.word && (this.currentObject.push(this.word), this.word = null), this.state = ie, this.currentObject = this.stack.pop(), this.currentObject || (this.state = -1));
	}, se.prototype.number = function(A) {
		if (!ae.test(A)) {
			if (Qe.test(A)) return this.word = parseFloat(this.word), void this.afterItem(A);
			throw new Error("havn't handled \"" + A + "\" in number yet, index " + this.place);
		}
		this.word += A;
	}, se.prototype.quoted = function(A) {
		"\"" !== A ? this.word += A : this.state = 5;
	}, se.prototype.keyword = function(A) {
		if (ee.test(A)) this.word += A;
		else {
			if ("[" === A) {
				var g = [];
				g.push(this.word), this.level++, null === this.root ? this.root = g : this.currentObject.push(g), this.stack.push(this.currentObject), this.currentObject = g, this.state = ie;
				return;
			}
			if (!Qe.test(A)) throw new Error("havn't handled \"" + A + "\" in keyword yet, index " + this.place);
			this.afterItem(A);
		}
	}, se.prototype.neutral = function(A) {
		if (Ce.test(A)) return this.word = A, void (this.state = 2);
		if ("\"" === A) return this.word = "", void (this.state = 4);
		if (ae.test(A)) return this.word = A, void (this.state = 3);
		if (!Qe.test(A)) throw new Error("havn't handled \"" + A + "\" in neutral yet, index " + this.place);
		this.afterItem(A);
	}, se.prototype.output = function() {
		for (; this.place < this.text.length;) this.readCharicter();
		if (-1 === this.state) return this.root;
		throw new Error("unable to parse string \"" + this.text + "\". State is " + this.state);
	};
	var De = [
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
	function de(A) {
		for (var g = Object.keys(A), I = 0, t = g.length; I < t; ++I) {
			var i = g[I];
			-1 !== De.indexOf(i) && ye(A[i]), "object" == typeof A[i] && de(A[i]);
		}
	}
	function ye(A) {
		if (A.AUTHORITY) {
			var g = Object.keys(A.AUTHORITY)[0];
			g && g in A.AUTHORITY && (A.title = g + ":" + A.AUTHORITY[g]);
		}
		if ("GEOGCS" === A.type ? A.projName = "longlat" : "LOCAL_CS" === A.type ? (A.projName = "identity", A.local = !0) : "object" == typeof A.PROJECTION ? A.projName = Object.keys(A.PROJECTION)[0] : A.projName = A.PROJECTION, A.AXIS) {
			for (var I = "", t = 0, i = A.AXIS.length; t < i; ++t) {
				var B = [A.AXIS[t][0].toLowerCase(), A.AXIS[t][1].toLowerCase()];
				-1 !== B[0].indexOf("north") || ("y" === B[0] || "lat" === B[0]) && "north" === B[1] ? I += "n" : -1 !== B[0].indexOf("south") || ("y" === B[0] || "lat" === B[0]) && "south" === B[1] ? I += "s" : -1 !== B[0].indexOf("east") || ("x" === B[0] || "lon" === B[0]) && "east" === B[1] ? I += "e" : -1 === B[0].indexOf("west") && ("x" !== B[0] && "lon" !== B[0] || "west" !== B[1]) || (I += "w");
			}
			2 === I.length && (I += "u"), 3 === I.length && (A.axis = I);
		}
		A.UNIT && (A.units = A.UNIT.name.toLowerCase(), "metre" === A.units && (A.units = "meter"), A.UNIT.convert && ("GEOGCS" === A.type ? A.DATUM && A.DATUM.SPHEROID && (A.to_meter = A.UNIT.convert * A.DATUM.SPHEROID.a) : A.to_meter = A.UNIT.convert));
		var C = A.GEOGCS;
		function e(g) {
			return g * (A.to_meter || 1);
		}
		"GEOGCS" === A.type && (C = A), C && (C.DATUM ? A.datumCode = C.DATUM.name.toLowerCase() : A.datumCode = C.name.toLowerCase(), "d_" === A.datumCode.slice(0, 2) && (A.datumCode = A.datumCode.slice(2)), "new_zealand_1949" === A.datumCode && (A.datumCode = "nzgd49"), "wgs_1984" !== A.datumCode && "world_geodetic_system_1984" !== A.datumCode || ("Mercator_Auxiliary_Sphere" === A.PROJECTION && (A.sphere = !0), A.datumCode = "wgs84"), "belge_1972" === A.datumCode && (A.datumCode = "rnb72"), C.DATUM && C.DATUM.SPHEROID && (A.ellps = C.DATUM.SPHEROID.name.replace("_19", "").replace(/[Cc]larke\_18/, "clrk"), "international" === A.ellps.toLowerCase().slice(0, 13) && (A.ellps = "intl"), A.a = C.DATUM.SPHEROID.a, A.rf = parseFloat(C.DATUM.SPHEROID.rf, 10)), C.DATUM && C.DATUM.TOWGS84 && (A.datum_params = C.DATUM.TOWGS84), ~A.datumCode.indexOf("osgb_1936") && (A.datumCode = "osgb36"), ~A.datumCode.indexOf("osni_1952") && (A.datumCode = "osni52"), (~A.datumCode.indexOf("tm65") || ~A.datumCode.indexOf("geodetic_datum_of_1965")) && (A.datumCode = "ire65"), "ch1903+" === A.datumCode && (A.datumCode = "ch1903"), ~A.datumCode.indexOf("israel") && (A.datumCode = "isr93")), A.b && !isFinite(A.b) && (A.b = A.a), A.rectified_grid_angle && (A.rectified_grid_angle = re(A.rectified_grid_angle)), [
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
				re
			],
			["longitude_of_center", "Longitude_Of_Center"],
			["longitude_of_center", "Longitude_of_center"],
			[
				"longc",
				"longitude_of_center",
				re
			],
			[
				"x0",
				"false_easting",
				e
			],
			[
				"y0",
				"false_northing",
				e
			],
			[
				"long0",
				"central_meridian",
				re
			],
			[
				"lat0",
				"latitude_of_origin",
				re
			],
			[
				"lat0",
				"standard_parallel_1",
				re
			],
			[
				"lat1",
				"standard_parallel_1",
				re
			],
			[
				"lat2",
				"standard_parallel_2",
				re
			],
			["azimuth", "Azimuth"],
			[
				"alpha",
				"azimuth",
				re
			],
			["srsCode", "name"]
		].forEach(function(g) {
			return function(A, g) {
				var I = g[0], t = g[1];
				!(I in A) && t in A && (A[I] = A[t], 3 === g.length && (A[I] = g[2](A[I])));
			}(A, g);
		}), ne(A);
	}
	function fe(A) {
		if ("object" == typeof A) return we(A);
		const g = function(A) {
			const g = A.toUpperCase();
			return g.includes("PROJCRS") || g.includes("GEOGCRS") || g.includes("BOUNDCRS") || g.includes("VERTCRS") || g.includes("LENGTHUNIT") || g.includes("ANGLEUNIT") || g.includes("SCALEUNIT") ? "WKT2" : (g.includes("PROJCS") || g.includes("GEOGCS") || g.includes("LOCAL_CS") || g.includes("VERT_CS") || g.includes("UNIT"), "WKT1");
		}(A);
		var I, t = new se(A).output();
		if ("WKT2" === g) return we(("2019" === function(A) {
			return A.find((A) => Array.isArray(A) && "USAGE" === A[0]) ? "2019" : (A.find((A) => Array.isArray(A) && "CS" === A[0]) || "BOUNDCRS" === A[0] || "PROJCRS" === A[0] || A[0], "2015");
		}(I = t) ? te : Ie).convert(I));
		var i = t[0], B = {};
		return oe(t, B), de(B), B[i];
	}
	function Se(A) {
		var g = this;
		if (2 === arguments.length) {
			var I = arguments[1];
			"string" == typeof I ? "+" === I.charAt(0) ? Se[A] = Ae(arguments[1]) : Se[A] = fe(arguments[1]) : I && "object" == typeof I && !("projName" in I) ? Se[A] = fe(arguments[1]) : (Se[A] = I, I || delete Se[A]);
		} else if (1 === arguments.length) {
			if (Array.isArray(A)) return A.map(function(A) {
				return Array.isArray(A) ? Se.apply(g, A) : Se(A);
			});
			if ("string" == typeof A) {
				if (A in Se) return Se[A];
			} else "EPSG" in A ? Se["EPSG:" + A.EPSG] = A : "ESRI" in A ? Se["ESRI:" + A.ESRI] = A : "IAU2000" in A ? Se["IAU2000:" + A.IAU2000] = A : console.log(A);
			return;
		}
	}
	(function(A) {
		A("EPSG:4326", "+title=WGS 84 (long/lat) +proj=longlat +ellps=WGS84 +datum=WGS84 +units=degrees"), A("EPSG:4269", "+title=NAD83 (long/lat) +proj=longlat +a=6378137.0 +b=6356752.31414036 +ellps=GRS80 +datum=NAD83 +units=degrees"), A("EPSG:3857", "+title=WGS 84 / Pseudo-Mercator +proj=merc +a=6378137 +b=6378137 +lat_ts=0.0 +lon_0=0.0 +x_0=0.0 +y_0=0 +k=1.0 +units=m +nadgrids=@null +no_defs");
		for (var g = 1; g <= 60; ++g) A("EPSG:" + (32600 + g), "+proj=utm +zone=" + g + " +datum=WGS84 +units=m"), A("EPSG:" + (32700 + g), "+proj=utm +zone=" + g + " +south +datum=WGS84 +units=m");
		A("EPSG:5041", "+title=WGS 84 / UPS North (E,N) +proj=stere +lat_0=90 +lon_0=0 +k=0.994 +x_0=2000000 +y_0=2000000 +datum=WGS84 +units=m"), A("EPSG:5042", "+title=WGS 84 / UPS South (E,N) +proj=stere +lat_0=-90 +lon_0=0 +k=0.994 +x_0=2000000 +y_0=2000000 +datum=WGS84 +units=m"), A.WGS84 = A["EPSG:4326"], A["EPSG:3785"] = A["EPSG:3857"], A.GOOGLE = A["EPSG:3857"], A["EPSG:900913"] = A["EPSG:3857"], A["EPSG:102113"] = A["EPSG:3857"];
	})(Se);
	var ue = [
		"3857",
		"900913",
		"3785",
		"102113"
	];
	function Ge(A, g) {
		var I, t;
		if (A = A || {}, !g) return A;
		for (t in g) void 0 !== (I = g[t]) && (A[t] = I);
		return A;
	}
	function Ne(A, g, I) {
		var t = A * g;
		return I / Math.sqrt(1 - t * t);
	}
	function ke(A) {
		return A < 0 ? -1 : 1;
	}
	function Fe(A, g) {
		return g || Math.abs(A) <= 3.14159265359 ? A : A - ke(A) * ZC;
	}
	function Me(A, g, I) {
		var t = A * I, i = .5 * A;
		return t = Math.pow((1 - t) / (1 + t), i), Math.tan(.5 * (OC - g)) / t;
	}
	function Re(A, g) {
		for (var I, t, i = .5 * A, B = OC - 2 * Math.atan(g), C = 0; C <= 15; C++) if (I = A * Math.sin(B), B += t = OC - 2 * Math.atan(g * Math.pow((1 - I) / (1 + I), i)) - B, Math.abs(t) <= 1e-10) return B;
		return -9999;
	}
	function Ue(A) {
		return A;
	}
	var Le = ["longlat", "identity"], pe = [{
		init: function() {
			var A = this.b / this.a;
			this.es = 1 - A * A, "x0" in this || (this.x0 = 0), "y0" in this || (this.y0 = 0), this.e = Math.sqrt(this.es), this.lat_ts ? this.sphere ? this.k0 = Math.cos(this.lat_ts) : this.k0 = Ne(this.e, Math.sin(this.lat_ts), Math.cos(this.lat_ts)) : this.k0 || (this.k ? this.k0 = this.k : this.k0 = 1);
		},
		forward: function(A) {
			var g, I, t = A.x, i = A.y;
			if (57.29577951308232 * i > 90 && 57.29577951308232 * i < -90 && 57.29577951308232 * t > 180 && 57.29577951308232 * t < -180) return null;
			if (Math.abs(Math.abs(i) - OC) <= 1e-10) return null;
			if (this.sphere) g = this.x0 + this.a * this.k0 * Fe(t - this.long0, this.over), I = this.y0 + this.a * this.k0 * Math.log(Math.tan(jC + .5 * i));
			else {
				var B = Math.sin(i), C = Me(this.e, i, B);
				g = this.x0 + this.a * this.k0 * Fe(t - this.long0, this.over), I = this.y0 - this.a * this.k0 * Math.log(C);
			}
			return A.x = g, A.y = I, A;
		},
		inverse: function(A) {
			var g, I, t = A.x - this.x0, i = A.y - this.y0;
			if (this.sphere) I = OC - 2 * Math.atan(Math.exp(-i / (this.a * this.k0)));
			else {
				var B = Math.exp(-i / (this.a * this.k0));
				if (-9999 === (I = Re(this.e, B))) return null;
			}
			return g = Fe(this.long0 + t / (this.a * this.k0), this.over), A.x = g, A.y = I, A;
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
		forward: Ue,
		inverse: Ue,
		names: Le
	}], me = {}, Ye = [];
	function Ke(A, g) {
		var I = Ye.length;
		return A.names ? (Ye[I] = A, A.names.forEach(function(A) {
			me[A.toLowerCase()] = I;
		}), this) : (console.log(g), !0);
	}
	function be(A) {
		return A.replace(/[-\(\)\s]+/g, " ").trim().replace(/ /g, "_");
	}
	var _e = {
		start: function() {
			pe.forEach(Ke);
		},
		add: Ke,
		get: function(A) {
			if (!A) return !1;
			var g = A.toLowerCase();
			return void 0 !== me[g] && Ye[me[g]] || (g = be(g)) in me && Ye[me[g]] ? Ye[me[g]] : void 0;
		}
	}, Je = {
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
	const He = Je.WGS84;
	var xe = {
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
	for (var qe in xe) {
		var ve = xe[qe];
		ve.datumName && (xe[ve.datumName] = ve);
	}
	var Oe = {};
	async function Te(A, g) {
		for (var I = [], t = await g.getImageCount(), i = t - 1; i >= 0; i--) {
			var B = await g.getImage(i), C = await B.readRasters(), e = [B.getWidth(), B.getHeight()], Q = B.getBoundingBox().map(je), a = [B.fileDirectory.ModelPixelScale[0], B.fileDirectory.ModelPixelScale[1]].map(je), s = Q[0] + (e[0] - 1) * a[0], E = Q[3] - (e[1] - 1) * a[1], o = C[0], r = C[1], n = [];
			for (let A = e[1] - 1; A >= 0; A--) for (let g = e[0] - 1; g >= 0; g--) {
				var h = A * e[0] + g;
				n.push([-Ze(r[h]), Ze(o[h])]);
			}
			I.push({
				del: a,
				lim: e,
				ll: [-s, E],
				cvs: n
			});
		}
		var l = {
			header: { nSubgrids: t },
			subgrids: I
		};
		return Oe[A] = l, l;
	}
	function Pe(A) {
		if (0 === A.length) return null;
		var g = "@" === A[0];
		return g && (A = A.slice(1)), "null" === A ? {
			name: "null",
			mandatory: !g,
			grid: null,
			isNull: !0
		} : {
			name: A,
			mandatory: !g,
			grid: Oe[A] || null,
			isNull: !1
		};
	}
	function je(A) {
		return A * Math.PI / 180;
	}
	function Ze(A) {
		return A / 3600 * Math.PI / 180;
	}
	function ze(A, g, I) {
		return String.fromCharCode.apply(null, new Uint8Array(A.buffer.slice(g, I)));
	}
	function Ve(A, g, I, t) {
		for (var i = 176, B = [], C = 0; C < g.nSubgrids; C++) {
			var e = Xe(A, i, I), Q = $e(A, i, e, I, t), a = Math.round(1 + (e.upperLongitude - e.lowerLongitude) / e.longitudeInterval), s = Math.round(1 + (e.upperLatitude - e.lowerLatitude) / e.latitudeInterval);
			B.push({
				ll: [Ze(e.lowerLongitude), Ze(e.lowerLatitude)],
				del: [Ze(e.longitudeInterval), Ze(e.latitudeInterval)],
				lim: [a, s],
				count: e.gridNodeCount,
				cvs: We(Q)
			});
			var E = 16;
			!1 === t && (E = 8), i += 176 + e.gridNodeCount * E;
		}
		return B;
	}
	function We(A) {
		return A.map(function(A) {
			return [Ze(A.longitudeShift), Ze(A.latitudeShift)];
		});
	}
	function Xe(A, g, I) {
		return {
			name: ze(A, g + 8, g + 16).trim(),
			parent: ze(A, g + 24, g + 24 + 8).trim(),
			lowerLatitude: A.getFloat64(g + 72, I),
			upperLatitude: A.getFloat64(g + 88, I),
			lowerLongitude: A.getFloat64(g + 104, I),
			upperLongitude: A.getFloat64(g + 120, I),
			latitudeInterval: A.getFloat64(g + 136, I),
			longitudeInterval: A.getFloat64(g + 152, I),
			gridNodeCount: A.getInt32(g + 168, I)
		};
	}
	function $e(A, g, I, t, i) {
		var B = g + 176, C = 16;
		!1 === i && (C = 8);
		for (var e = [], Q = 0; Q < I.gridNodeCount; Q++) {
			var a = {
				latitudeShift: A.getFloat32(B + Q * C, t),
				longitudeShift: A.getFloat32(B + Q * C + 4, t)
			};
			!1 !== i && (a.latitudeAccuracy = A.getFloat32(B + Q * C + 8, t), a.longitudeAccuracy = A.getFloat32(B + Q * C + 12, t)), e.push(a);
		}
		return e;
	}
	function AQ(A, g) {
		if (!(this instanceof AQ)) return new AQ(A);
		this.forward = null, this.inverse = null, this.init = null, this.name, this.names = null, this.title, g = g || function(A) {
			if (A) throw A;
		};
		var I = function(A) {
			if (!function(A) {
				return "string" == typeof A;
			}(A)) return "projName" in A ? A : fe(A);
			if (function(A) {
				return A in Se;
			}(A)) return Se[A];
			if (function(A) {
				return 0 !== A.indexOf("+") && -1 !== A.indexOf("[") || "object" == typeof A && !("srsCode" in A);
			}(A)) {
				var g = fe(A);
				if (function(A) {
					var g = $C(A, "authority");
					if (g) {
						var I = $C(g, "epsg");
						return I && ue.indexOf(I) > -1;
					}
				}(g)) return Se["EPSG:3857"];
				var I = function(A) {
					var g = $C(A, "extension");
					if (g) return $C(g, "proj4");
				}(g);
				return I ? Ae(I) : g;
			}
			return function(A) {
				return "+" === A[0];
			}(A) ? Ae(A) : void 0;
		}(A);
		if ("object" == typeof I) {
			var t = AQ.projections.get(I.projName);
			if (t) {
				if (I.datumCode && "none" !== I.datumCode) {
					var i = $C(xe, I.datumCode);
					i && (I.datum_params = I.datum_params || (i.towgs84 ? i.towgs84.split(",") : null), I.ellps = i.ellipse, I.datumName = i.datumName ? i.datumName : I.datumCode);
				}
				I.k0 = I.k0 || 1, I.axis = I.axis || "enu", I.ellps = I.ellps || "wgs84", I.lat1 = I.lat1 || I.lat0;
				var B, C, e, Q, a, s, E = function(A, g, I, t, i) {
					if (!A) {
						var B = $C(Je, t);
						B || (B = He), A = B.a, g = B.b, I = B.rf;
					}
					return I && !g && (g = (1 - 1 / I) * A), (0 === I || Math.abs(A - g) < 1e-10) && (i = !0, g = A), {
						a: A,
						b: g,
						rf: I,
						sphere: i
					};
				}(I.a, I.b, I.rf, I.ellps, I.sphere), o = (B = E.a, C = E.b, E.rf, a = ((e = B * B) - (Q = C * C)) / e, s = 0, I.R_A ? (e = (B *= 1 - a * (.16666666666666666 + a * (.04722222222222222 + .022156084656084655 * a))) * B, a = 0) : s = Math.sqrt(a), {
					es: a,
					e: s,
					ep2: (e - Q) / Q
				}), r = function(A) {
					return void 0 === A ? null : A.split(",").map(Pe);
				}(I.nadgrids), n = I.datum || function(A, g, I, t, i, B, C) {
					var e = {};
					return e.datum_type = void 0 === A || "none" === A ? 5 : 4, g && (e.datum_params = g.map(parseFloat), 0 === e.datum_params[0] && 0 === e.datum_params[1] && 0 === e.datum_params[2] || (e.datum_type = 1), e.datum_params.length > 3 && (0 === e.datum_params[3] && 0 === e.datum_params[4] && 0 === e.datum_params[5] && 0 === e.datum_params[6] || (e.datum_type = 2, e.datum_params[3] *= vC, e.datum_params[4] *= vC, e.datum_params[5] *= vC, e.datum_params[6] = e.datum_params[6] / 1e6 + 1))), C && (e.datum_type = 3, e.grids = C), e.a = I, e.b = t, e.es = i, e.ep2 = B, e;
				}(I.datumCode, I.datum_params, E.a, E.b, o.es, o.ep2, r);
				Ge(this, I), Ge(this, t), this.a = E.a, this.b = E.b, this.rf = E.rf, this.sphere = E.sphere, this.es = o.es, this.e = o.e, this.ep2 = o.ep2, this.datum = n, "init" in this && "function" == typeof this.init && this.init(), g(null, this);
			} else g("Could not get projection name from: " + A);
		} else g("Could not parse to valid json: " + A);
	}
	function gQ(A, g, I) {
		var t, i, B, C, e = A.x, Q = A.y, a = A.z ? A.z : 0;
		if (Q < -OC && Q > -1.001 * OC) Q = -OC;
		else if (Q > OC && Q < 1.001 * OC) Q = OC;
		else {
			if (Q < -OC) return {
				x: -1 / 0,
				y: -1 / 0,
				z: A.z
			};
			if (Q > OC) return {
				x: 1 / 0,
				y: 1 / 0,
				z: A.z
			};
		}
		return e > Math.PI && (e -= 2 * Math.PI), i = Math.sin(Q), C = Math.cos(Q), B = i * i, {
			x: ((t = I / Math.sqrt(1 - g * B)) + a) * C * Math.cos(e),
			y: (t + a) * C * Math.sin(e),
			z: (t * (1 - g) + a) * i
		};
	}
	function IQ(A, g, I, t) {
		var i, B, C, e, Q, a, s, E, o, r, n, h, l, c, w, D = A.x, d = A.y, y = A.z ? A.z : 0;
		if (i = Math.sqrt(D * D + d * d), B = Math.sqrt(D * D + d * d + y * y), i / I < 1e-12) {
			if (c = 0, B / I < 1e-12) return w = -t, {
				x: A.x,
				y: A.y,
				z: A.z
			};
		} else c = Math.atan2(d, D);
		C = y / B, E = (e = i / B) * (1 - g) * (Q = 1 / Math.sqrt(1 - g * (2 - g) * e * e)), o = C * Q, l = 0;
		do
			l++, a = g * (s = I / Math.sqrt(1 - g * o * o)) / (s + (w = i * E + y * o - s * (1 - g * o * o))), h = (n = C * (Q = 1 / Math.sqrt(1 - a * (2 - a) * e * e))) * E - (r = e * (1 - a) * Q) * o, E = r, o = n;
		while (h * h > 1e-24 && l < 30);
		return {
			x: c,
			y: Math.atan(n / Math.abs(r)),
			z: w
		};
	}
	function tQ(A) {
		return 1 === A || 2 === A;
	}
	function iQ(A, g, I) {
		if (null === A.grids || 0 === A.grids.length) return console.log("Grid shift grids not found"), -1;
		var t = {
			x: -I.x,
			y: I.y
		}, i = {
			x: NaN,
			y: NaN
		}, B = [];
		A: for (var C = 0; C < A.grids.length; C++) {
			var e = A.grids[C];
			if (B.push(e.name), e.isNull) {
				i = t;
				break;
			}
			if (null !== e.grid) for (var Q = e.grid.subgrids, a = 0, s = Q.length; a < s; a++) {
				var E = Q[a], o = (Math.abs(E.del[1]) + Math.abs(E.del[0])) / 1e4, r = E.ll[0] - o, n = E.ll[1] - o, h = E.ll[0] + (E.lim[0] - 1) * E.del[0] + o, l = E.ll[1] + (E.lim[1] - 1) * E.del[1] + o;
				if (!(n > t.y || r > t.x || l < t.y || h < t.x || (i = BQ(t, g, E), isNaN(i.x)))) break A;
			}
			else if (e.mandatory) return console.log("Unable to find mandatory grid '" + e.name + "'"), -1;
		}
		return isNaN(i.x) ? (console.log("Failed to find a grid shift table for location '" + -t.x * PC + " " + t.y * PC + " tried: '" + B + "'"), -1) : (I.x = -i.x, I.y = i.y, 0);
	}
	function BQ(A, g, I) {
		var t = {
			x: NaN,
			y: NaN
		};
		if (isNaN(A.x)) return t;
		var i = {
			x: A.x,
			y: A.y
		};
		i.x -= I.ll[0], i.y -= I.ll[1], i.x = Fe(i.x - Math.PI) + Math.PI;
		var B = CQ(i, I);
		if (g) {
			if (isNaN(B.x)) return t;
			B.x = i.x - B.x, B.y = i.y - B.y;
			var C, e, Q = 9;
			do {
				if (e = CQ(B, I), isNaN(e.x)) {
					console.log("Inverse grid shift iteration failed, presumably at grid edge.  Using first approximation.");
					break;
				}
				C = {
					x: i.x - (e.x + B.x),
					y: i.y - (e.y + B.y)
				}, B.x += C.x, B.y += C.y;
			} while (Q-- && Math.abs(C.x) > 1e-12 && Math.abs(C.y) > 1e-12);
			if (Q < 0) return console.log("Inverse grid shift iterator failed to converge."), t;
			t.x = Fe(B.x + I.ll[0]), t.y = B.y + I.ll[1];
		} else isNaN(B.x) || (t.x = A.x + B.x, t.y = A.y + B.y);
		return t;
	}
	function CQ(A, g) {
		var I, t = {
			x: A.x / g.del[0],
			y: A.y / g.del[1]
		}, i = Math.floor(t.x), B = Math.floor(t.y), C = t.x - 1 * i, e = t.y - 1 * B, Q = {
			x: NaN,
			y: NaN
		};
		if (i < 0 || i >= g.lim[0]) return Q;
		if (B < 0 || B >= g.lim[1]) return Q;
		I = B * g.lim[0] + i;
		var a = g.cvs[I][0], s = g.cvs[I][1];
		I++;
		var E = g.cvs[I][0], o = g.cvs[I][1];
		I += g.lim[0];
		var r = g.cvs[I][0], n = g.cvs[I][1];
		I--;
		var h = g.cvs[I][0], l = g.cvs[I][1], c = C * e, w = C * (1 - e), D = (1 - C) * (1 - e), d = (1 - C) * e;
		return Q.x = D * a + w * E + d * h + c * r, Q.y = D * s + w * o + d * l + c * n, Q;
	}
	function eQ(A, g, I) {
		var t, i, B, C = I.x, e = I.y, Q = I.z || 0, a = {};
		for (B = 0; B < 3; B++) if (!g || 2 !== B || void 0 !== I.z) switch (0 === B ? (t = C, i = -1 !== "ew".indexOf(A.axis[B]) ? "x" : "y") : 1 === B ? (t = e, i = -1 !== "ns".indexOf(A.axis[B]) ? "y" : "x") : (t = Q, i = "z"), A.axis[B]) {
			case "e":
			case "n":
				a[i] = t;
				break;
			case "w":
			case "s":
				a[i] = -t;
				break;
			case "u":
				void 0 !== I[i] && (a.z = t);
				break;
			case "d":
				void 0 !== I[i] && (a.z = -t);
				break;
			default: return null;
		}
		return a;
	}
	function QQ(A) {
		var g = {
			x: A[0],
			y: A[1]
		};
		return A.length > 2 && (g.z = A[2]), A.length > 3 && (g.m = A[3]), g;
	}
	function aQ(A) {
		if ("function" == typeof Number.isFinite) {
			if (Number.isFinite(A)) return;
			throw new TypeError("coordinates must be finite numbers");
		}
		if ("number" != typeof A || A != A || !isFinite(A)) throw new TypeError("coordinates must be finite numbers");
	}
	function sQ(A, g, I, t) {
		var i, B = void 0 !== (I = Array.isArray(I) ? QQ(I) : {
			x: I.x,
			y: I.y,
			z: I.z,
			m: I.m
		}).z;
		if (function(A) {
			aQ(A.x), aQ(A.y);
		}(I), A.datum && g.datum && function(A, g) {
			return (1 === A.datum.datum_type || 2 === A.datum.datum_type || 3 === A.datum.datum_type) && "WGS84" !== g.datumCode || (1 === g.datum.datum_type || 2 === g.datum.datum_type || 3 === g.datum.datum_type) && "WGS84" !== A.datumCode;
		}(A, g) && (I = sQ(A, i = new AQ("WGS84"), I, t), A = i), t && "enu" !== A.axis && (I = eQ(A, !1, I)), "longlat" === A.projName) I = {
			x: I.x * TC,
			y: I.y * TC,
			z: I.z || 0
		};
		else if (A.to_meter && (I = {
			x: I.x * A.to_meter,
			y: I.y * A.to_meter,
			z: I.z || 0
		}), !(I = A.inverse(I))) return;
		if (A.from_greenwich && (I.x += A.from_greenwich), I = function(A, g, I) {
			if (function(A, g) {
				return A.datum_type === g.datum_type && !(A.a !== g.a || Math.abs(A.es - g.es) > 5e-11) && (1 === A.datum_type ? A.datum_params[0] === g.datum_params[0] && A.datum_params[1] === g.datum_params[1] && A.datum_params[2] === g.datum_params[2] : 2 !== A.datum_type || A.datum_params[0] === g.datum_params[0] && A.datum_params[1] === g.datum_params[1] && A.datum_params[2] === g.datum_params[2] && A.datum_params[3] === g.datum_params[3] && A.datum_params[4] === g.datum_params[4] && A.datum_params[5] === g.datum_params[5] && A.datum_params[6] === g.datum_params[6]);
			}(A, g)) return I;
			if (5 === A.datum_type || 5 === g.datum_type) return I;
			var t = A.a, i = A.es;
			if (3 === A.datum_type) {
				if (0 !== iQ(A, !1, I)) return;
				t = xC, i = qC;
			}
			var B = g.a, C = g.b, e = g.es;
			return 3 === g.datum_type && (B = xC, C = 6356752.314, e = qC), i !== e || t !== B || tQ(A.datum_type) || tQ(g.datum_type) ? (I = gQ(I, i, t), tQ(A.datum_type) && (I = function(A, g, I) {
				if (1 === g) return {
					x: A.x + I[0],
					y: A.y + I[1],
					z: A.z + I[2]
				};
				if (2 === g) {
					var t = I[0], i = I[1], B = I[2], C = I[3], e = I[4], Q = I[5], a = I[6];
					return {
						x: a * (A.x - Q * A.y + e * A.z) + t,
						y: a * (Q * A.x + A.y - C * A.z) + i,
						z: a * (-e * A.x + C * A.y + A.z) + B
					};
				}
			}(I, A.datum_type, A.datum_params)), tQ(g.datum_type) && (I = function(A, g, I) {
				if (1 === g) return {
					x: A.x - I[0],
					y: A.y - I[1],
					z: A.z - I[2]
				};
				if (2 === g) {
					var t = I[0], i = I[1], B = I[2], C = I[3], e = I[4], Q = I[5], a = I[6], s = (A.x - t) / a, E = (A.y - i) / a, o = (A.z - B) / a;
					return {
						x: s + Q * E - e * o,
						y: -Q * s + E + C * o,
						z: e * s - C * E + o
					};
				}
			}(I, g.datum_type, g.datum_params)), I = IQ(I, e, B, C), 3 !== g.datum_type || 0 === iQ(g, !0, I) ? I : void 0) : I;
		}(A.datum, g.datum, I)) return g.from_greenwich && (I = {
			x: I.x - g.from_greenwich,
			y: I.y,
			z: I.z || 0
		}), "longlat" === g.projName ? I = {
			x: I.x * PC,
			y: I.y * PC,
			z: I.z || 0
		} : (I = g.forward(I), g.to_meter && (I = {
			x: I.x / g.to_meter,
			y: I.y / g.to_meter,
			z: I.z || 0
		})), t && "enu" !== g.axis ? eQ(g, !0, I) : (I && !B && delete I.z, I);
	}
	AQ.projections = _e, AQ.projections.start();
	var EQ = AQ("WGS84");
	function oQ(A, g, I, t) {
		var i, B, C;
		return Array.isArray(I) ? (i = sQ(A, g, I, t) || {
			x: NaN,
			y: NaN
		}, I.length > 2 ? void 0 !== A.name && "geocent" === A.name || void 0 !== g.name && "geocent" === g.name ? "number" == typeof i.z ? [
			i.x,
			i.y,
			i.z
		].concat(I.slice(3)) : [
			i.x,
			i.y,
			I[2]
		].concat(I.slice(3)) : [i.x, i.y].concat(I.slice(2)) : [i.x, i.y]) : (B = sQ(A, g, I, t), 2 === (C = Object.keys(I)).length || C.forEach(function(t) {
			if (void 0 !== A.name && "geocent" === A.name || void 0 !== g.name && "geocent" === g.name) {
				if ("x" === t || "y" === t || "z" === t) return;
			} else if ("x" === t || "y" === t) return;
			B[t] = I[t];
		}), B);
	}
	function rQ(A) {
		return A instanceof AQ ? A : "object" == typeof A && "oProj" in A ? A.oProj : AQ(A);
	}
	var nQ = "AJSAJS", hQ = "AFAFAF", lQ = 65, cQ = 73, wQ = 79, DQ = {
		forward: dQ,
		inverse: function(A) {
			var g = uQ(NQ(A.toUpperCase()));
			return g.lat && g.lon ? [
				g.lon,
				g.lat,
				g.lon,
				g.lat
			] : [
				g.left,
				g.bottom,
				g.right,
				g.top
			];
		},
		toPoint: yQ
	};
	function dQ(A, g) {
		return g = g || 5, function(A, g) {
			var I, t, i, B, C, e, Q, a, s, E, o, r = "00000" + A.easting, n = "00000" + A.northing;
			return A.zoneNumber + A.zoneLetter + (s = A.easting, E = A.northing, o = GQ(A.zoneNumber), I = Math.floor(s / 1e5), t = Math.floor(E / 1e5) % 20, B = nQ.charCodeAt(i = o - 1), C = hQ.charCodeAt(i), a = !1, (e = B + I - 1) > 90 && (e = e - 90 + lQ - 1, a = !0), (e === cQ || B < cQ && e > cQ || (e > cQ || B < cQ) && a) && e++, (e === wQ || B < wQ && e > wQ || (e > wQ || B < wQ) && a) && ++e === cQ && e++, e > 90 && (e = e - 90 + lQ - 1), (Q = C + t) > 86 ? (Q = Q - 86 + lQ - 1, a = !0) : a = !1, (Q === cQ || C < cQ && Q > cQ || (Q > cQ || C < cQ) && a) && Q++, (Q === wQ || C < wQ && Q > wQ || (Q > wQ || C < wQ) && a) && ++Q === cQ && Q++, Q > 86 && (Q = Q - 86 + lQ - 1), String.fromCharCode(e) + String.fromCharCode(Q)) + r.substr(r.length - 5, g) + n.substr(n.length - 5, g);
		}(function(A) {
			var g, I, t, i, B, C, e = A.lat, Q = A.lon, a = 6378137, s = .00669438, E = .9996, o = fQ(e), r = fQ(Q), n = Math.floor((Q + 180) / 6) + 1;
			180 === Q && (n = 60), e >= 56 && e < 64 && Q >= 3 && Q < 12 && (n = 32), e >= 72 && e < 84 && (Q >= 0 && Q < 9 ? n = 31 : Q >= 9 && Q < 21 ? n = 33 : Q >= 21 && Q < 33 ? n = 35 : Q >= 33 && Q < 42 && (n = 37)), C = fQ(6 * (n - 1) - 180 + 3), g = .006739496752268451, I = a / Math.sqrt(1 - s * Math.sin(o) * Math.sin(o)), t = Math.tan(o) * Math.tan(o), i = g * Math.cos(o) * Math.cos(o);
			var h, l, c = E * I * ((B = Math.cos(o) * (r - C)) + (1 - t + i) * B * B * B / 6 + (5 - 18 * t + t * t + 72 * i - 58 * g) * B * B * B * B * B / 120) + 5e5, w = E * (a * (.9983242984503243 * o - .002514607064228144 * Math.sin(2 * o) + 2639046602129982e-21 * Math.sin(4 * o) - 3.418046101696858e-9 * Math.sin(6 * o)) + I * Math.tan(o) * (B * B / 2 + (5 - t + 9 * i + 4 * i * i) * B * B * B * B / 24 + (61 - 58 * t + t * t + 600 * i - 2.2240339282485886) * B * B * B * B * B * B / 720));
			return e < 0 && (w += 1e7), {
				northing: Math.round(w),
				easting: Math.round(c),
				zoneNumber: n,
				zoneLetter: (h = e, l = "Z", 84 >= h && h >= 72 ? l = "X" : 72 > h && h >= 64 ? l = "W" : 64 > h && h >= 56 ? l = "V" : 56 > h && h >= 48 ? l = "U" : 48 > h && h >= 40 ? l = "T" : 40 > h && h >= 32 ? l = "S" : 32 > h && h >= 24 ? l = "R" : 24 > h && h >= 16 ? l = "Q" : 16 > h && h >= 8 ? l = "P" : 8 > h && h >= 0 ? l = "N" : 0 > h && h >= -8 ? l = "M" : -8 > h && h >= -16 ? l = "L" : -16 > h && h >= -24 ? l = "K" : -24 > h && h >= -32 ? l = "J" : -32 > h && h >= -40 ? l = "H" : -40 > h && h >= -48 ? l = "G" : -48 > h && h >= -56 ? l = "F" : -56 > h && h >= -64 ? l = "E" : -64 > h && h >= -72 ? l = "D" : -72 > h && h >= -80 && (l = "C"), l)
			};
		}({
			lat: A[1],
			lon: A[0]
		}), g);
	}
	function yQ(A) {
		var g = uQ(NQ(A.toUpperCase()));
		return g.lat && g.lon ? [g.lon, g.lat] : [(g.left + g.right) / 2, (g.top + g.bottom) / 2];
	}
	function fQ(A) {
		return A * (Math.PI / 180);
	}
	function SQ(A) {
		return A / Math.PI * 180;
	}
	function uQ(A) {
		var g = A.northing, I = A.easting, t = A.zoneLetter, i = A.zoneNumber;
		if (i < 0 || i > 60) return null;
		var B, C, e, Q, a, s, E, o, r, n = .9996, h = 6378137, l = .00669438, c = (1 - Math.sqrt(.99330562)) / (1 + Math.sqrt(.99330562)), w = I - 5e5, D = g;
		t < "N" && (D -= 1e7), E = 6 * (i - 1) - 180 + 3, B = .006739496752268451, r = (o = D / n / 6367449.145945056) + (3 * c / 2 - 27 * c * c * c / 32) * Math.sin(2 * o) + (21 * c * c / 16 - 55 * c * c * c * c / 32) * Math.sin(4 * o) + 151 * c * c * c / 96 * Math.sin(6 * o), C = h / Math.sqrt(1 - l * Math.sin(r) * Math.sin(r)), e = Math.tan(r) * Math.tan(r), Q = B * Math.cos(r) * Math.cos(r), a = .99330562 * h / Math.pow(1 - l * Math.sin(r) * Math.sin(r), 1.5), s = w / (C * n);
		var d = r - C * Math.tan(r) / a * (s * s / 2 - (5 + 3 * e + 10 * Q - 4 * Q * Q - 9 * B) * s * s * s * s / 24 + (61 + 90 * e + 298 * Q + 45 * e * e - 1.6983531815716497 - 3 * Q * Q) * s * s * s * s * s * s / 720);
		d = SQ(d);
		var y, f = (s - (1 + 2 * e + Q) * s * s * s / 6 + (5 - 2 * Q + 28 * e - 3 * Q * Q + 8 * B + 24 * e * e) * s * s * s * s * s / 120) / Math.cos(r);
		if (f = E + SQ(f), A.accuracy) {
			var S = uQ({
				northing: A.northing + A.accuracy,
				easting: A.easting + A.accuracy,
				zoneLetter: A.zoneLetter,
				zoneNumber: A.zoneNumber
			});
			y = {
				top: S.lat,
				right: S.lon,
				bottom: d,
				left: f
			};
		} else y = {
			lat: d,
			lon: f
		};
		return y;
	}
	function GQ(A) {
		var g = A % 6;
		return 0 === g && (g = 6), g;
	}
	function NQ(A) {
		if (A && 0 === A.length) throw "MGRSPoint coverting from nothing";
		for (var g, I = A.length, t = null, i = "", B = 0; !/[A-Z]/.test(g = A.charAt(B));) {
			if (B >= 2) throw "MGRSPoint bad conversion from: " + A;
			i += g, B++;
		}
		var C = parseInt(i, 10);
		if (0 === B || B + 3 > I) throw "MGRSPoint bad conversion from: " + A;
		var e = A.charAt(B++);
		if (e <= "A" || "B" === e || "Y" === e || e >= "Z" || "I" === e || "O" === e) throw "MGRSPoint zone letter " + e + " not handled: " + A;
		t = A.substring(B, B += 2);
		for (var Q = GQ(C), a = function(A, g) {
			for (var I = nQ.charCodeAt(g - 1), t = 1e5, i = !1; I !== A.charCodeAt(0);) {
				if (++I === cQ && I++, I === wQ && I++, I > 90) {
					if (i) throw "Bad character: " + A;
					I = lQ, i = !0;
				}
				t += 1e5;
			}
			return t;
		}(t.charAt(0), Q), s = function(A, g) {
			if (A > "V") throw "MGRSPoint given invalid Northing " + A;
			for (var I = hQ.charCodeAt(g - 1), t = 0, i = !1; I !== A.charCodeAt(0);) {
				if (++I === cQ && I++, I === wQ && I++, I > 86) {
					if (i) throw "Bad character: " + A;
					I = lQ, i = !0;
				}
				t += 1e5;
			}
			return t;
		}(t.charAt(1), Q); s < kQ(e);) s += 2e6;
		var E = I - B;
		if (E % 2 != 0) throw "MGRSPoint has to have an even number \nof digits after the zone letter and two 100km letters - front \nhalf for easting meters, second half for \nnorthing meters" + A;
		var o, r, n, h = E / 2, l = 0, c = 0;
		return h > 0 && (o = 1e5 / Math.pow(10, h), r = A.substring(B, B + h), l = parseFloat(r) * o, n = A.substring(B + h), c = parseFloat(n) * o), {
			easting: l + a,
			northing: c + s,
			zoneLetter: e,
			zoneNumber: C,
			accuracy: o
		};
	}
	function kQ(A) {
		var g;
		switch (A) {
			case "C":
				g = 11e5;
				break;
			case "D":
				g = 2e6;
				break;
			case "E":
				g = 28e5;
				break;
			case "F":
				g = 37e5;
				break;
			case "G":
				g = 46e5;
				break;
			case "H":
				g = 55e5;
				break;
			case "J":
				g = 64e5;
				break;
			case "K":
				g = 73e5;
				break;
			case "L":
				g = 82e5;
				break;
			case "M":
				g = 91e5;
				break;
			case "N":
				g = 0;
				break;
			case "P":
				g = 8e5;
				break;
			case "Q":
				g = 17e5;
				break;
			case "R":
				g = 26e5;
				break;
			case "S":
				g = 35e5;
				break;
			case "T":
				g = 44e5;
				break;
			case "U":
				g = 53e5;
				break;
			case "V":
				g = 62e5;
				break;
			case "W":
				g = 7e6;
				break;
			case "X":
				g = 79e5;
				break;
			default: g = -1;
		}
		if (g >= 0) return g;
		throw "Invalid zone letter: " + A;
	}
	function FQ(A, g, I) {
		if (!(this instanceof FQ)) return new FQ(A, g, I);
		if (Array.isArray(A)) this.x = A[0], this.y = A[1], this.z = A[2] || 0;
		else if ("object" == typeof A) this.x = A.x, this.y = A.y, this.z = A.z || 0;
		else if ("string" == typeof A && void 0 === g) {
			var t = A.split(",");
			this.x = parseFloat(t[0]), this.y = parseFloat(t[1]), this.z = parseFloat(t[2]) || 0;
		} else this.x = A, this.y = g, this.z = I || 0;
		console.warn("proj4.Point will be removed in version 3, use proj4.toPoint");
	}
	FQ.fromMGRS = function(A) {
		return new FQ(yQ(A));
	}, FQ.prototype.toMGRS = function(A) {
		return dQ([this.x, this.y], A);
	};
	var MQ = .046875, RQ = .01953125, UQ = .01068115234375;
	function LQ(A) {
		var g = [];
		g[0] = 1 - A * (.25 + A * (MQ + A * (RQ + A * UQ))), g[1] = A * (.75 - A * (MQ + A * (RQ + A * UQ)));
		var I = A * A;
		return g[2] = I * (.46875 - A * (.013020833333333334 + .007120768229166667 * A)), I *= A, g[3] = I * (.3645833333333333 - .005696614583333333 * A), g[4] = I * A * .3076171875, g;
	}
	function pQ(A, g, I, t) {
		return I *= g, g *= g, t[0] * A - I * (t[1] + g * (t[2] + g * (t[3] + g * t[4])));
	}
	function mQ(A, g, I) {
		for (var t = 1 / (1 - g), i = A, B = 20; B; --B) {
			var C = Math.sin(i), e = 1 - g * C * C;
			if (i -= e = (pQ(i, C, Math.cos(i), I) - A) * (e * Math.sqrt(e)) * t, Math.abs(e) < 1e-10) return i;
		}
		return i;
	}
	var YQ = {
		init: function() {
			this.x0 = void 0 !== this.x0 ? this.x0 : 0, this.y0 = void 0 !== this.y0 ? this.y0 : 0, this.long0 = void 0 !== this.long0 ? this.long0 : 0, this.lat0 = void 0 !== this.lat0 ? this.lat0 : 0, this.es && (this.en = LQ(this.es), this.ml0 = pQ(this.lat0, Math.sin(this.lat0), Math.cos(this.lat0), this.en));
		},
		forward: function(A) {
			var g, I, t, i = A.x, B = A.y, C = Fe(i - this.long0, this.over), e = Math.sin(B), Q = Math.cos(B);
			if (this.es) {
				var a = Q * C, s = Math.pow(a, 2), E = this.ep2 * Math.pow(Q, 2), o = Math.pow(E, 2), r = Math.pow(Math.abs(Q) > 1e-10 ? Math.tan(B) : 0, 2), n = Math.pow(r, 2);
				g = 1 - this.es * Math.pow(e, 2), a /= Math.sqrt(g);
				var h = pQ(B, e, Q, this.en);
				I = this.a * (this.k0 * a * (1 + s / 6 * (1 - r + E + s / 20 * (5 - 18 * r + n + 14 * E - 58 * r * E + s / 42 * (61 + 179 * n - n * r - 479 * r))))) + this.x0, t = this.a * (this.k0 * (h - this.ml0 + e * C * a / 2 * (1 + s / 12 * (5 - r + 9 * E + 4 * o + s / 30 * (61 + n - 58 * r + 270 * E - 330 * r * E + s / 56 * (1385 + 543 * n - n * r - 3111 * r)))))) + this.y0;
			} else {
				var l = Q * Math.sin(C);
				if (Math.abs(Math.abs(l) - 1) < 1e-10) return 93;
				if (I = .5 * this.a * this.k0 * Math.log((1 + l) / (1 - l)) + this.x0, t = Q * Math.cos(C) / Math.sqrt(1 - Math.pow(l, 2)), (l = Math.abs(t)) >= 1) {
					if (l - 1 > 1e-10) return 93;
					t = 0;
				} else t = Math.acos(t);
				B < 0 && (t = -t), t = this.a * this.k0 * (t - this.lat0) + this.y0;
			}
			return A.x = I, A.y = t, A;
		},
		inverse: function(A) {
			var g, I, t, i, B = (A.x - this.x0) * (1 / this.a), C = (A.y - this.y0) * (1 / this.a);
			if (this.es) if (I = mQ(g = this.ml0 + C / this.k0, this.es, this.en), Math.abs(I) < OC) {
				var e = Math.sin(I), Q = Math.cos(I), a = Math.abs(Q) > 1e-10 ? Math.tan(I) : 0, s = this.ep2 * Math.pow(Q, 2), E = Math.pow(s, 2), o = Math.pow(a, 2), r = Math.pow(o, 2);
				g = 1 - this.es * Math.pow(e, 2);
				var n = B * Math.sqrt(g) / this.k0, h = Math.pow(n, 2);
				t = I - (g *= a) * h / (1 - this.es) * .5 * (1 - h / 12 * (5 + 3 * o - 9 * s * o + s - 4 * E - h / 30 * (61 + 90 * o - 252 * s * o + 45 * r + 46 * s - h / 56 * (1385 + 3633 * o + 4095 * r + 1574 * r * o)))), i = Fe(this.long0 + n * (1 - h / 6 * (1 + 2 * o + s - h / 20 * (5 + 28 * o + 24 * r + 8 * s * o + 6 * s - h / 42 * (61 + 662 * o + 1320 * r + 720 * r * o)))) / Q, this.over);
			} else t = OC * ke(C), i = 0;
			else {
				var l = Math.exp(B / this.k0), c = .5 * (l - 1 / l), w = this.lat0 + C / this.k0, D = Math.cos(w);
				g = Math.sqrt((1 - Math.pow(D, 2)) / (1 + Math.pow(c, 2))), t = Math.asin(g), C < 0 && (t = -t), i = 0 === c && 0 === D ? 0 : Fe(Math.atan2(c, D) + this.long0, this.over);
			}
			return A.x = i, A.y = t, A;
		},
		names: ["Fast_Transverse_Mercator", "Fast Transverse Mercator"]
	};
	function KQ(A) {
		var g = Math.exp(A);
		return (g - 1 / g) / 2;
	}
	function bQ(A, g) {
		A = Math.abs(A), g = Math.abs(g);
		var I = Math.max(A, g), t = Math.min(A, g) / (I || 1);
		return I * Math.sqrt(1 + Math.pow(t, 2));
	}
	function _Q(A, g) {
		for (var I, t = 2 * Math.cos(2 * g), i = A.length - 1, B = A[i], C = 0; --i >= 0;) I = t * B - C + A[i], C = B, B = I;
		return g + I * Math.sin(2 * g);
	}
	function JQ(A, g, I) {
		for (var t, i, B = Math.sin(g), C = Math.cos(g), e = KQ(I), Q = function(A) {
			var g = Math.exp(A);
			return (g + 1 / g) / 2;
		}(I), a = 2 * C * Q, s = -2 * B * e, E = A.length - 1, o = A[E], r = 0, n = 0, h = 0; --E >= 0;) t = n, i = r, o = a * (n = o) - t - s * (r = h) + A[E], h = s * n - i + a * r;
		return [(a = B * Q) * o - (s = C * e) * h, a * h + s * o];
	}
	var HQ = {
		init: function() {
			if (!this.approx && (isNaN(this.es) || this.es <= 0)) throw new Error("Incorrect elliptical usage. Try using the +approx option in the proj string, or PROJECTION[\"Fast_Transverse_Mercator\"] in the WKT.");
			this.approx && (YQ.init.apply(this), this.forward = YQ.forward, this.inverse = YQ.inverse), this.x0 = void 0 !== this.x0 ? this.x0 : 0, this.y0 = void 0 !== this.y0 ? this.y0 : 0, this.long0 = void 0 !== this.long0 ? this.long0 : 0, this.lat0 = void 0 !== this.lat0 ? this.lat0 : 0, this.cgb = [], this.cbg = [], this.utg = [], this.gtu = [];
			var A = this.es / (1 + Math.sqrt(1 - this.es)), g = A / (2 - A), I = g;
			this.cgb[0] = g * (2 + g * (-2 / 3 + g * (g * (116 / 45 + g * (26 / 45 + g * (-2854 / 675))) - 2))), this.cbg[0] = g * (g * (2 / 3 + g * (4 / 3 + g * (-82 / 45 + g * (32 / 45 + g * (4642 / 4725))))) - 2), I *= g, this.cgb[1] = I * (7 / 3 + g * (g * (-227 / 45 + g * (2704 / 315 + g * (2323 / 945))) - 1.6)), this.cbg[1] = I * (5 / 3 + g * (-16 / 15 + g * (-13 / 9 + g * (904 / 315 + g * (-1522 / 945))))), I *= g, this.cgb[2] = I * (56 / 15 + g * (-136 / 35 + g * (-1262 / 105 + g * (73814 / 2835)))), this.cbg[2] = I * (-26 / 15 + g * (34 / 21 + g * (1.6 + g * (-12686 / 2835)))), I *= g, this.cgb[3] = I * (4279 / 630 + g * (-332 / 35 + g * (-399572 / 14175))), this.cbg[3] = I * (1237 / 630 + g * (g * (-24832 / 14175) - 2.4)), I *= g, this.cgb[4] = I * (4174 / 315 + g * (-144838 / 6237)), this.cbg[4] = I * (-734 / 315 + g * (109598 / 31185)), I *= g, this.cgb[5] = I * (601676 / 22275), this.cbg[5] = I * (444337 / 155925), I = Math.pow(g, 2), this.Qn = this.k0 / (1 + g) * (1 + I * (1 / 4 + I * (1 / 64 + I / 256))), this.utg[0] = g * (g * (2 / 3 + g * (-37 / 96 + g * (1 / 360 + g * (81 / 512 + g * (-96199 / 604800))))) - .5), this.gtu[0] = g * (.5 + g * (-2 / 3 + g * (5 / 16 + g * (41 / 180 + g * (-127 / 288 + g * (7891 / 37800)))))), this.utg[1] = I * (-1 / 48 + g * (-1 / 15 + g * (437 / 1440 + g * (-46 / 105 + g * (1118711 / 3870720))))), this.gtu[1] = I * (13 / 48 + g * (g * (557 / 1440 + g * (281 / 630 + g * (-1983433 / 1935360))) - .6)), I *= g, this.utg[2] = I * (-17 / 480 + g * (37 / 840 + g * (209 / 4480 + g * (-5569 / 90720)))), this.gtu[2] = I * (61 / 240 + g * (-103 / 140 + g * (15061 / 26880 + g * (167603 / 181440)))), I *= g, this.utg[3] = I * (-4397 / 161280 + g * (11 / 504 + g * (830251 / 7257600))), this.gtu[3] = I * (49561 / 161280 + g * (-179 / 168 + g * (6601661 / 7257600))), I *= g, this.utg[4] = I * (-4583 / 161280 + g * (108847 / 3991680)), this.gtu[4] = I * (34729 / 80640 + g * (-3418889 / 1995840)), I *= g, this.utg[5] = I * (-20648693 / 638668800), this.gtu[5] = .6650675310896665 * I;
			var t = _Q(this.cbg, this.lat0);
			this.Zb = -this.Qn * (t + function(A, g) {
				for (var I, t = 2 * Math.cos(g), i = A.length - 1, B = A[i], C = 0; --i >= 0;) I = t * B - C + A[i], C = B, B = I;
				return Math.sin(g) * I;
			}(this.gtu, 2 * t));
		},
		forward: function(A) {
			var g = Fe(A.x - this.long0, this.over), I = A.y;
			I = _Q(this.cbg, I);
			var t = Math.sin(I), i = Math.cos(I), B = Math.sin(g), C = Math.cos(g);
			I = Math.atan2(t, C * i), g = Math.atan2(B * i, bQ(t, i * C)), g = function(A) {
				var g = Math.abs(A);
				return g = function(A) {
					var g = 1 + A, I = g - 1;
					return 0 === I ? A : A * Math.log(g) / I;
				}(g * (1 + g / (bQ(1, g) + 1))), A < 0 ? -g : g;
			}(Math.tan(g));
			var e, Q, a = JQ(this.gtu, 2 * I, 2 * g);
			return I += a[0], g += a[1], Math.abs(g) <= 2.623395162778 ? (e = this.a * (this.Qn * g) + this.x0, Q = this.a * (this.Qn * I + this.Zb) + this.y0) : (e = 1 / 0, Q = 1 / 0), A.x = e, A.y = Q, A;
		},
		inverse: function(A) {
			var g, I, t = (A.x - this.x0) * (1 / this.a), i = (A.y - this.y0) * (1 / this.a);
			if (i = (i - this.Zb) / this.Qn, t /= this.Qn, Math.abs(t) <= 2.623395162778) {
				var B = JQ(this.utg, 2 * i, 2 * t);
				i += B[0], t += B[1], t = Math.atan(KQ(t));
				var C = Math.sin(i), e = Math.cos(i), Q = Math.sin(t), a = Math.cos(t);
				i = Math.atan2(C * a, bQ(Q, a * e)), g = Fe((t = Math.atan2(Q, a * e)) + this.long0, this.over), I = _Q(this.cgb, i);
			} else g = 1 / 0, I = 1 / 0;
			return A.x = g, A.y = I, A;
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
	}, xQ = {
		init: function() {
			var A = function(A, g) {
				if (void 0 === A) {
					if ((A = Math.floor(30 * (Fe(g) + Math.PI) / Math.PI) + 1) < 0) return 0;
					if (A > 60) return 60;
				}
				return A;
			}(this.zone, this.long0);
			if (void 0 === A) throw new Error("unknown utm zone");
			this.lat0 = 0, this.long0 = (6 * Math.abs(A) - 183) * TC, this.x0 = 5e5, this.y0 = this.utmSouth ? 1e7 : 0, this.k0 = .9996, HQ.init.apply(this), this.forward = HQ.forward, this.inverse = HQ.inverse;
		},
		names: ["Universal Transverse Mercator System", "utm"],
		dependsOn: "etmerc"
	};
	function qQ(A, g) {
		return Math.pow((1 - A) / (1 + A), g);
	}
	var vQ = {
		init: function() {
			var A = Math.sin(this.lat0), g = Math.cos(this.lat0);
			g *= g, this.rc = Math.sqrt(1 - this.es) / (1 - this.es * A * A), this.C = Math.sqrt(1 + this.es * g * g / (1 - this.es)), this.phic0 = Math.asin(A / this.C), this.ratexp = .5 * this.C * this.e, this.K = Math.tan(.5 * this.phic0 + jC) / (Math.pow(Math.tan(.5 * this.lat0 + jC), this.C) * qQ(this.e * A, this.ratexp));
		},
		forward: function(A) {
			var g = A.x, I = A.y;
			return A.y = 2 * Math.atan(this.K * Math.pow(Math.tan(.5 * I + jC), this.C) * qQ(this.e * Math.sin(I), this.ratexp)) - OC, A.x = this.C * g, A;
		},
		inverse: function(A) {
			for (var g = A.x / this.C, I = A.y, t = Math.pow(Math.tan(.5 * I + jC) / this.K, 1 / this.C), i = 20; i > 0 && (I = 2 * Math.atan(t * qQ(this.e * Math.sin(A.y), -.5 * this.e)) - OC, !(Math.abs(I - A.y) < 1e-14)); --i) A.y = I;
			return i ? (A.x = g, A.y = I, A) : null;
		},
		names: ["gauss"]
	}, OQ = {
		init: function() {
			vQ.init.apply(this), this.rc && (this.sinc0 = Math.sin(this.phic0), this.cosc0 = Math.cos(this.phic0), this.R2 = 2 * this.rc, this.title || (this.title = "Oblique Stereographic Alternative"));
		},
		forward: function(A) {
			var g, I, t, i;
			return A.x = Fe(A.x - this.long0, this.over), vQ.forward.apply(this, [A]), g = Math.sin(A.y), I = Math.cos(A.y), t = Math.cos(A.x), i = this.k0 * this.R2 / (1 + this.sinc0 * g + this.cosc0 * I * t), A.x = i * I * Math.sin(A.x), A.y = i * (this.cosc0 * g - this.sinc0 * I * t), A.x = this.a * A.x + this.x0, A.y = this.a * A.y + this.y0, A;
		},
		inverse: function(A) {
			var g, I, t, i, B;
			if (A.x = (A.x - this.x0) / this.a, A.y = (A.y - this.y0) / this.a, A.x /= this.k0, A.y /= this.k0, B = bQ(A.x, A.y)) {
				var C = 2 * Math.atan2(B, this.R2);
				g = Math.sin(C), I = Math.cos(C), i = Math.asin(I * this.sinc0 + A.y * g * this.cosc0 / B), t = Math.atan2(A.x * g, B * this.cosc0 * I - A.y * this.sinc0 * g);
			} else i = this.phic0, t = 0;
			return A.x = t, A.y = i, vQ.inverse.apply(this, [A]), A.x = Fe(A.x + this.long0, this.over), A;
		},
		names: [
			"Stereographic_North_Pole",
			"Oblique_Stereographic",
			"sterea",
			"Oblique Stereographic Alternative",
			"Double_Stereographic"
		]
	};
	function TQ(A, g, I) {
		return g *= I, Math.tan(.5 * (OC + A)) * Math.pow((1 - g) / (1 + g), .5 * I);
	}
	var PQ = {
		init: function() {
			this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, this.lat0 = this.lat0 || 0, this.long0 = this.long0 || 0, this.coslat0 = Math.cos(this.lat0), this.sinlat0 = Math.sin(this.lat0), this.sphere ? 1 === this.k0 && !isNaN(this.lat_ts) && Math.abs(this.coslat0) <= 1e-10 && (this.k0 = .5 * (1 + ke(this.lat0) * Math.sin(this.lat_ts))) : (Math.abs(this.coslat0) <= 1e-10 && (this.lat0 > 0 ? this.con = 1 : this.con = -1), this.cons = Math.sqrt(Math.pow(1 + this.e, 1 + this.e) * Math.pow(1 - this.e, 1 - this.e)), 1 === this.k0 && !isNaN(this.lat_ts) && Math.abs(this.coslat0) <= 1e-10 && Math.abs(Math.cos(this.lat_ts)) > 1e-10 && (this.k0 = .5 * this.cons * Ne(this.e, Math.sin(this.lat_ts), Math.cos(this.lat_ts)) / Me(this.e, this.con * this.lat_ts, this.con * Math.sin(this.lat_ts))), this.ms1 = Ne(this.e, this.sinlat0, this.coslat0), this.X0 = 2 * Math.atan(TQ(this.lat0, this.sinlat0, this.e)) - OC, this.cosX0 = Math.cos(this.X0), this.sinX0 = Math.sin(this.X0));
		},
		forward: function(A) {
			var g, I, t, i, B, C, e = A.x, Q = A.y, a = Math.sin(Q), s = Math.cos(Q), E = Fe(e - this.long0, this.over);
			return Math.abs(Math.abs(e - this.long0) - Math.PI) <= 1e-10 && Math.abs(Q + this.lat0) <= 1e-10 ? (A.x = NaN, A.y = NaN, A) : this.sphere ? (g = 2 * this.k0 / (1 + this.sinlat0 * a + this.coslat0 * s * Math.cos(E)), A.x = this.a * g * s * Math.sin(E) + this.x0, A.y = this.a * g * (this.coslat0 * a - this.sinlat0 * s * Math.cos(E)) + this.y0, A) : (I = 2 * Math.atan(TQ(Q, a, this.e)) - OC, i = Math.cos(I), t = Math.sin(I), Math.abs(this.coslat0) <= 1e-10 ? (B = Me(this.e, Q * this.con, this.con * a), C = 2 * this.a * this.k0 * B / this.cons, A.x = this.x0 + C * Math.sin(e - this.long0), A.y = this.y0 - this.con * C * Math.cos(e - this.long0), A) : (Math.abs(this.sinlat0) < 1e-10 ? (g = 2 * this.a * this.k0 / (1 + i * Math.cos(E)), A.y = g * t) : (g = 2 * this.a * this.k0 * this.ms1 / (this.cosX0 * (1 + this.sinX0 * t + this.cosX0 * i * Math.cos(E))), A.y = g * (this.cosX0 * t - this.sinX0 * i * Math.cos(E)) + this.y0), A.x = g * i * Math.sin(E) + this.x0, A));
		},
		inverse: function(A) {
			var g, I, t, i, B;
			A.x -= this.x0, A.y -= this.y0;
			var C = Math.sqrt(A.x * A.x + A.y * A.y);
			if (this.sphere) {
				var e = 2 * Math.atan(C / (2 * this.a * this.k0));
				return g = this.long0, I = this.lat0, C <= 1e-10 ? (A.x = g, A.y = I, A) : (I = Math.asin(Math.cos(e) * this.sinlat0 + A.y * Math.sin(e) * this.coslat0 / C), g = Math.abs(this.coslat0) < 1e-10 ? this.lat0 > 0 ? Fe(this.long0 + Math.atan2(A.x, -1 * A.y), this.over) : Fe(this.long0 + Math.atan2(A.x, A.y), this.over) : Fe(this.long0 + Math.atan2(A.x * Math.sin(e), C * this.coslat0 * Math.cos(e) - A.y * this.sinlat0 * Math.sin(e)), this.over), A.x = g, A.y = I, A);
			}
			if (Math.abs(this.coslat0) <= 1e-10) {
				if (C <= 1e-10) return I = this.lat0, g = this.long0, A.x = g, A.y = I, A;
				A.x *= this.con, A.y *= this.con, t = C * this.cons / (2 * this.a * this.k0), I = this.con * Re(this.e, t), g = this.con * Fe(this.con * this.long0 + Math.atan2(A.x, -1 * A.y), this.over);
			} else i = 2 * Math.atan(C * this.cosX0 / (2 * this.a * this.k0 * this.ms1)), g = this.long0, C <= 1e-10 ? B = this.X0 : (B = Math.asin(Math.cos(i) * this.sinX0 + A.y * Math.sin(i) * this.cosX0 / C), g = Fe(this.long0 + Math.atan2(A.x * Math.sin(i), C * this.cosX0 * Math.cos(i) - A.y * this.sinX0 * Math.sin(i)), this.over)), I = -1 * Re(this.e, Math.tan(.5 * (OC + B)));
			return A.x = g, A.y = I, A;
		},
		names: [
			"stere",
			"Stereographic_South_Pole",
			"Polar_Stereographic_variant_A",
			"Polar_Stereographic_variant_B",
			"Polar_Stereographic"
		],
		ssfn_: TQ
	}, jQ = {
		init: function() {
			var A = this.lat0;
			this.lambda0 = this.long0;
			var g = Math.sin(A), I = this.a, t = 1 / this.rf, i = 2 * t - Math.pow(t, 2), B = this.e = Math.sqrt(i);
			this.R = this.k0 * I * Math.sqrt(1 - i) / (1 - i * Math.pow(g, 2)), this.alpha = Math.sqrt(1 + i / (1 - i) * Math.pow(Math.cos(A), 4)), this.b0 = Math.asin(g / this.alpha);
			var C = Math.log(Math.tan(Math.PI / 4 + this.b0 / 2)), e = Math.log(Math.tan(Math.PI / 4 + A / 2)), Q = Math.log((1 + B * g) / (1 - B * g));
			this.K = C - this.alpha * e + this.alpha * B / 2 * Q;
		},
		forward: function(A) {
			var g = Math.log(Math.tan(Math.PI / 4 - A.y / 2)), I = this.e / 2 * Math.log((1 + this.e * Math.sin(A.y)) / (1 - this.e * Math.sin(A.y))), t = -this.alpha * (g + I) + this.K, i = 2 * (Math.atan(Math.exp(t)) - Math.PI / 4), B = this.alpha * (A.x - this.lambda0), C = Math.atan(Math.sin(B) / (Math.sin(this.b0) * Math.tan(i) + Math.cos(this.b0) * Math.cos(B))), e = Math.asin(Math.cos(this.b0) * Math.sin(i) - Math.sin(this.b0) * Math.cos(i) * Math.cos(B));
			return A.y = this.R / 2 * Math.log((1 + Math.sin(e)) / (1 - Math.sin(e))) + this.y0, A.x = this.R * C + this.x0, A;
		},
		inverse: function(A) {
			for (var g = A.x - this.x0, I = A.y - this.y0, t = g / this.R, i = 2 * (Math.atan(Math.exp(I / this.R)) - Math.PI / 4), B = Math.asin(Math.cos(this.b0) * Math.sin(i) + Math.sin(this.b0) * Math.cos(i) * Math.cos(t)), C = Math.atan(Math.sin(t) / (Math.cos(this.b0) * Math.cos(t) - Math.sin(this.b0) * Math.tan(i))), e = this.lambda0 + C / this.alpha, Q = 0, a = B, s = -1e3, E = 0; Math.abs(a - s) > 1e-7;) {
				if (++E > 20) return;
				Q = 1 / this.alpha * (Math.log(Math.tan(Math.PI / 4 + B / 2)) - this.K) + this.e * Math.log(Math.tan(Math.PI / 4 + Math.asin(this.e * Math.sin(a)) / 2)), s = a, a = 2 * Math.atan(Math.exp(Q)) - Math.PI / 2;
			}
			return A.x = e, A.y = a, A;
		},
		names: ["somerc"]
	}, ZQ = 1e-7, zQ = {
		init: function() {
			var A, g, I, t, i, B, C, e, Q, a, s, E, o, r, n = 0, h = 0, l = 0, c = 0, w = 0, D = 0, d = 0;
			this.no_off = (o = [
				"Hotine_Oblique_Mercator",
				"Hotine_Oblique_Mercator_variant_A",
				"Hotine_Oblique_Mercator_Azimuth_Natural_Origin"
			], r = "object" == typeof (E = this).projName ? Object.keys(E.projName)[0] : E.projName, "no_uoff" in E || "no_off" in E || -1 !== o.indexOf(r) || -1 !== o.indexOf(be(r))), this.no_rot = "no_rot" in this;
			var y = !1;
			"alpha" in this && (y = !0);
			var f = !1;
			if ("rectified_grid_angle" in this && (f = !0), y && (d = this.alpha), f && (n = this.rectified_grid_angle), y || f) h = this.longc;
			else if (l = this.long1, w = this.lat1, c = this.long2, D = this.lat2, Math.abs(w - D) <= ZQ || (A = Math.abs(w)) <= ZQ || Math.abs(A - OC) <= ZQ || Math.abs(Math.abs(this.lat0) - OC) <= ZQ || Math.abs(Math.abs(D) - OC) <= ZQ) throw new Error();
			var S = 1 - this.es;
			g = Math.sqrt(S), Math.abs(this.lat0) > 1e-10 ? (e = Math.sin(this.lat0), I = Math.cos(this.lat0), A = 1 - this.es * e * e, this.B = I * I, this.B = Math.sqrt(1 + this.es * this.B * this.B / S), this.A = this.B * this.k0 * g / A, (i = (t = this.B * g / (I * Math.sqrt(A))) * t - 1) <= 0 ? i = 0 : (i = Math.sqrt(i), this.lat0 < 0 && (i = -i)), this.E = i += t, this.E *= Math.pow(Me(this.e, this.lat0, e), this.B)) : (this.B = 1 / g, this.A = this.k0, this.E = t = i = 1), y || f ? (y ? (s = Math.asin(Math.sin(d) / t), f || (n = d)) : (s = n, d = Math.asin(t * Math.sin(s))), this.lam0 = h - Math.asin(.5 * (i - 1 / i) * Math.tan(s)) / this.B) : (B = Math.pow(Me(this.e, w, Math.sin(w)), this.B), C = Math.pow(Me(this.e, D, Math.sin(D)), this.B), i = this.E / B, Q = (C - B) / (C + B), a = ((a = this.E * this.E) - C * B) / (a + C * B), (A = l - c) < -Math.PI ? c -= ZC : A > Math.PI && (c += ZC), this.lam0 = Fe(.5 * (l + c) - Math.atan(a * Math.tan(.5 * this.B * (l - c)) / Q) / this.B, this.over), s = Math.atan(2 * Math.sin(this.B * Fe(l - this.lam0, this.over)) / (i - 1 / i)), n = d = Math.asin(t * Math.sin(s))), this.singam = Math.sin(s), this.cosgam = Math.cos(s), this.sinrot = Math.sin(n), this.cosrot = Math.cos(n), this.rB = 1 / this.B, this.ArB = this.A * this.rB, this.BrA = 1 / this.ArB, this.no_off ? this.u_0 = 0 : (this.u_0 = Math.abs(this.ArB * Math.atan(Math.sqrt(t * t - 1) / Math.cos(d))), this.lat0 < 0 && (this.u_0 = -this.u_0)), i = .5 * s, this.v_pole_n = this.ArB * Math.log(Math.tan(jC - i)), this.v_pole_s = this.ArB * Math.log(Math.tan(jC + i));
		},
		forward: function(A) {
			var g, I, t, i, B, C, e, Q, a = {};
			if (A.x = A.x - this.lam0, Math.abs(Math.abs(A.y) - OC) > 1e-10) {
				if (g = .5 * ((B = this.E / Math.pow(Me(this.e, A.y, Math.sin(A.y)), this.B)) - (C = 1 / B)), I = .5 * (B + C), i = Math.sin(this.B * A.x), t = (g * this.singam - i * this.cosgam) / I, Math.abs(Math.abs(t) - 1) < 1e-10) throw new Error();
				Q = .5 * this.ArB * Math.log((1 - t) / (1 + t)), C = Math.cos(this.B * A.x), e = Math.abs(C) < ZQ ? this.A * A.x : this.ArB * Math.atan2(g * this.cosgam + i * this.singam, C);
			} else Q = A.y > 0 ? this.v_pole_n : this.v_pole_s, e = this.ArB * A.y;
			return this.no_rot ? (a.x = e, a.y = Q) : (e -= this.u_0, a.x = Q * this.cosrot + e * this.sinrot, a.y = e * this.cosrot - Q * this.sinrot), a.x = this.a * a.x + this.x0, a.y = this.a * a.y + this.y0, a;
		},
		inverse: function(A) {
			var g, I, t, i, B, C, e, Q = {};
			if (A.x = (A.x - this.x0) * (1 / this.a), A.y = (A.y - this.y0) * (1 / this.a), this.no_rot ? (I = A.y, g = A.x) : (I = A.x * this.cosrot - A.y * this.sinrot, g = A.y * this.cosrot + A.x * this.sinrot + this.u_0), i = .5 * ((t = Math.exp(-this.BrA * I)) - 1 / t), B = .5 * (t + 1 / t), e = ((C = Math.sin(this.BrA * g)) * this.cosgam + i * this.singam) / B, Math.abs(Math.abs(e) - 1) < 1e-10) Q.x = 0, Q.y = e < 0 ? -OC : OC;
			else {
				if (Q.y = this.E / Math.sqrt((1 + e) / (1 - e)), Q.y = Re(this.e, Math.pow(Q.y, 1 / this.B)), Q.y === 1 / 0) throw new Error();
				Q.x = -this.rB * Math.atan2(i * this.cosgam - C * this.singam, Math.cos(this.BrA * g));
			}
			return Q.x += this.lam0, Q;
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
	}, VQ = {
		init: function() {
			if (this.lat2 || (this.lat2 = this.lat1), this.k0 || (this.k0 = 1), this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, !(Math.abs(this.lat1 + this.lat2) < 1e-10)) {
				var A = this.b / this.a;
				this.e = Math.sqrt(1 - A * A);
				var g = Math.sin(this.lat1), I = Math.cos(this.lat1), t = Ne(this.e, g, I), i = Me(this.e, this.lat1, g), B = Math.sin(this.lat2), C = Math.cos(this.lat2), e = Ne(this.e, B, C), Q = Me(this.e, this.lat2, B), a = Math.abs(Math.abs(this.lat0) - OC) < 1e-10 ? 0 : Me(this.e, this.lat0, Math.sin(this.lat0));
				Math.abs(this.lat1 - this.lat2) > 1e-10 ? this.ns = Math.log(t / e) / Math.log(i / Q) : this.ns = g, isNaN(this.ns) && (this.ns = g), this.f0 = t / (this.ns * Math.pow(i, this.ns)), this.rh = this.a * this.f0 * Math.pow(a, this.ns), this.title || (this.title = "Lambert Conformal Conic");
			}
		},
		forward: function(A) {
			var g = A.x, I = A.y;
			Math.abs(2 * Math.abs(I) - Math.PI) <= 1e-10 && (I = ke(I) * (OC - 2e-10));
			var t, i, B = Math.abs(Math.abs(I) - OC);
			if (B > 1e-10) t = Me(this.e, I, Math.sin(I)), i = this.a * this.f0 * Math.pow(t, this.ns);
			else {
				if ((B = I * this.ns) <= 0) return null;
				i = 0;
			}
			var C = this.ns * Fe(g - this.long0, this.over);
			return A.x = this.k0 * (i * Math.sin(C)) + this.x0, A.y = this.k0 * (this.rh - i * Math.cos(C)) + this.y0, A;
		},
		inverse: function(A) {
			var g, I, t, i, B, C = (A.x - this.x0) / this.k0, e = this.rh - (A.y - this.y0) / this.k0;
			this.ns > 0 ? (g = Math.sqrt(C * C + e * e), I = 1) : (g = -Math.sqrt(C * C + e * e), I = -1);
			var Q = 0;
			if (0 !== g && (Q = Math.atan2(I * C, I * e)), 0 !== g || this.ns > 0) {
				if (I = 1 / this.ns, t = Math.pow(g / (this.a * this.f0), I), -9999 === (i = Re(this.e, t))) return null;
			} else i = -OC;
			return B = Fe(Q / this.ns + this.long0, this.over), A.x = B, A.y = i, A;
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
	}, WQ = {
		init: function() {
			this.a = 6377397.155, this.es = .006674372230614, this.e = Math.sqrt(this.es), this.lat0 || (this.lat0 = .863937979737193), this.long0 || (this.long0 = .4334234309119251), this.k0 || (this.k0 = .9999), this.s45 = .785398163397448, this.s90 = 2 * this.s45, this.fi0 = this.lat0, this.e2 = this.es, this.e = Math.sqrt(this.e2), this.alfa = Math.sqrt(1 + this.e2 * Math.pow(Math.cos(this.fi0), 4) / (1 - this.e2)), this.uq = 1.04216856380474, this.u0 = Math.asin(Math.sin(this.fi0) / this.alfa), this.g = Math.pow((1 + this.e * Math.sin(this.fi0)) / (1 - this.e * Math.sin(this.fi0)), this.alfa * this.e / 2), this.k = Math.tan(this.u0 / 2 + this.s45) / Math.pow(Math.tan(this.fi0 / 2 + this.s45), this.alfa) * this.g, this.k1 = this.k0, this.n0 = this.a * Math.sqrt(1 - this.e2) / (1 - this.e2 * Math.pow(Math.sin(this.fi0), 2)), this.s0 = 1.37008346281555, this.n = Math.sin(this.s0), this.ro0 = this.k1 * this.n0 / Math.tan(this.s0), this.ad = this.s90 - this.uq;
		},
		forward: function(A) {
			var g, I, t, i, B, C, e, Q = A.x, a = A.y, s = Fe(Q - this.long0, this.over);
			return g = Math.pow((1 + this.e * Math.sin(a)) / (1 - this.e * Math.sin(a)), this.alfa * this.e / 2), I = 2 * (Math.atan(this.k * Math.pow(Math.tan(a / 2 + this.s45), this.alfa) / g) - this.s45), t = -s * this.alfa, i = Math.asin(Math.cos(this.ad) * Math.sin(I) + Math.sin(this.ad) * Math.cos(I) * Math.cos(t)), B = Math.asin(Math.cos(I) * Math.sin(t) / Math.cos(i)), C = this.n * B, e = this.ro0 * Math.pow(Math.tan(this.s0 / 2 + this.s45), this.n) / Math.pow(Math.tan(i / 2 + this.s45), this.n), A.y = e * Math.cos(C) / 1, A.x = e * Math.sin(C) / 1, this.czech || (A.y *= -1, A.x *= -1), A;
		},
		inverse: function(A) {
			var g, I, t, i, B, C, e, Q = A.x;
			A.x = A.y, A.y = Q, this.czech || (A.y *= -1, A.x *= -1), B = Math.sqrt(A.x * A.x + A.y * A.y), i = Math.atan2(A.y, A.x) / Math.sin(this.s0), t = 2 * (Math.atan(Math.pow(this.ro0 / B, 1 / this.n) * Math.tan(this.s0 / 2 + this.s45)) - this.s45), g = Math.asin(Math.cos(this.ad) * Math.sin(t) - Math.sin(this.ad) * Math.cos(t) * Math.cos(i)), I = Math.asin(Math.cos(t) * Math.sin(i) / Math.cos(g)), A.x = this.long0 - I / this.alfa, C = g, e = 0;
			var a = 0;
			do
				A.y = 2 * (Math.atan(Math.pow(this.k, -1 / this.alfa) * Math.pow(Math.tan(g / 2 + this.s45), 1 / this.alfa) * Math.pow((1 + this.e * Math.sin(C)) / (1 - this.e * Math.sin(C)), this.e / 2)) - this.s45), Math.abs(C - A.y) < 1e-10 && (e = 1), C = A.y, a += 1;
			while (0 === e && a < 15);
			return a >= 15 ? null : A;
		},
		names: ["Krovak", "krovak"]
	};
	function XQ(A, g, I, t, i) {
		return A * i - g * Math.sin(2 * i) + I * Math.sin(4 * i) - t * Math.sin(6 * i);
	}
	function $Q(A) {
		return 1 - .25 * A * (1 + A / 16 * (3 + 1.25 * A));
	}
	function Aa(A) {
		return .375 * A * (1 + .25 * A * (1 + .46875 * A));
	}
	function ga(A) {
		return .05859375 * A * A * (1 + .75 * A);
	}
	function Ia(A) {
		return A * A * A * (35 / 3072);
	}
	function ta(A, g, I) {
		var t = g * I;
		return A / Math.sqrt(1 - t * t);
	}
	function ia(A) {
		return Math.abs(A) < OC ? A : A - ke(A) * Math.PI;
	}
	function Ba(A, g, I, t, i) {
		var B = A / g, C;
		for (var e = 0; e < 15; e++) if (B += C = (A - (g * B - I * Math.sin(2 * B) + t * Math.sin(4 * B) - i * Math.sin(6 * B))) / (g - 2 * I * Math.cos(2 * B) + 4 * t * Math.cos(4 * B) - 6 * i * Math.cos(6 * B)), Math.abs(C) <= 1e-10) return B;
		return NaN;
	}
	var Ca = {
		init: function() {
			this.sphere || (this.e0 = $Q(this.es), this.e1 = Aa(this.es), this.e2 = ga(this.es), this.e3 = Ia(this.es), this.ml0 = this.a * XQ(this.e0, this.e1, this.e2, this.e3, this.lat0));
		},
		forward: function(A) {
			var g, I, t = A.x, i = A.y;
			if (t = Fe(t - this.long0, this.over), this.sphere) g = this.a * Math.asin(Math.cos(i) * Math.sin(t)), I = this.a * (Math.atan2(Math.tan(i), Math.cos(t)) - this.lat0);
			else {
				var B = Math.sin(i), C = Math.cos(i), e = ta(this.a, this.e, B), Q = Math.tan(i) * Math.tan(i), a = t * Math.cos(i), s = a * a, E = this.es * C * C / (1 - this.es);
				g = e * a * (1 - s * Q * (1 / 6 - (8 - Q + 8 * E) * s / 120)), I = this.a * XQ(this.e0, this.e1, this.e2, this.e3, i) - this.ml0 + e * B / C * s * (.5 + (5 - Q + 6 * E) * s / 24);
			}
			return A.x = g + this.x0, A.y = I + this.y0, A;
		},
		inverse: function(A) {
			A.x -= this.x0, A.y -= this.y0;
			var g, I, t = A.x / this.a, i = A.y / this.a;
			if (this.sphere) {
				var B = i + this.lat0;
				g = Math.asin(Math.sin(B) * Math.cos(t)), I = Math.atan2(Math.tan(t), Math.cos(B));
			} else {
				var C = Ba(this.ml0 / this.a + i, this.e0, this.e1, this.e2, this.e3);
				if (Math.abs(Math.abs(C) - OC) <= 1e-10) return A.x = this.long0, A.y = OC, i < 0 && (A.y *= -1), A;
				var e = ta(this.a, this.e, Math.sin(C)), Q = e * e * e / this.a / this.a * (1 - this.es), a = Math.pow(Math.tan(C), 2), s = t * this.a / e, E = s * s;
				g = C - e * Math.tan(C) / Q * s * s * (.5 - (1 + 3 * a) * s * s / 24), I = s * (1 - E * (a / 3 + (1 + 3 * a) * a * E / 15)) / Math.cos(C);
			}
			return A.x = Fe(I + this.long0, this.over), A.y = ia(g), A;
		},
		names: [
			"Cassini",
			"Cassini_Soldner",
			"cass"
		]
	};
	function ea(A, g) {
		var I;
		return A > 1e-7 ? (1 - A * A) * (g / (1 - (I = A * g) * I) - .5 / A * Math.log((1 - I) / (1 + I))) : 2 * g;
	}
	var Qa = {
		init: function() {
			var A, g = Math.abs(this.lat0);
			if (Math.abs(g - OC) < 1e-10 ? this.mode = this.lat0 < 0 ? 1 : 2 : Math.abs(g) < 1e-10 ? this.mode = 3 : this.mode = 4, this.es > 0) switch (this.qp = ea(this.e, 1), this.mmf = .5 / (1 - this.es), this.apa = function(A) {
				var g, I = [];
				return I[0] = .3333333333333333 * A, g = A * A, I[0] += .17222222222222222 * g, I[1] = .06388888888888888 * g, g *= A, I[0] += .10257936507936508 * g, I[1] += .0664021164021164 * g, I[2] = .016415012942191543 * g, I;
			}(this.es), this.mode) {
				case 2:
				case 1:
					this.dd = 1;
					break;
				case 3:
					this.rq = Math.sqrt(.5 * this.qp), this.dd = 1 / this.rq, this.xmf = 1, this.ymf = .5 * this.qp;
					break;
				case 4: this.rq = Math.sqrt(.5 * this.qp), A = Math.sin(this.lat0), this.sinb1 = ea(this.e, A) / this.qp, this.cosb1 = Math.sqrt(1 - this.sinb1 * this.sinb1), this.dd = Math.cos(this.lat0) / (Math.sqrt(1 - this.es * A * A) * this.rq * this.cosb1), this.ymf = (this.xmf = this.rq) / this.dd, this.xmf *= this.dd;
			}
			else 4 === this.mode && (this.sinph0 = Math.sin(this.lat0), this.cosph0 = Math.cos(this.lat0));
		},
		forward: function(A) {
			var g, I, t, i, B, C, e, Q, a, s, E = A.x, o = A.y;
			if (E = Fe(E - this.long0, this.over), this.sphere) {
				if (B = Math.sin(o), s = Math.cos(o), t = Math.cos(E), this.mode === this.OBLIQ || this.mode === this.EQUIT) {
					if ((I = this.mode === this.EQUIT ? 1 + s * t : 1 + this.sinph0 * B + this.cosph0 * s * t) <= 1e-10) return null;
					g = (I = Math.sqrt(2 / I)) * s * Math.sin(E), I *= this.mode === this.EQUIT ? B : this.cosph0 * B - this.sinph0 * s * t;
				} else if (this.mode === this.N_POLE || this.mode === this.S_POLE) {
					if (this.mode === this.N_POLE && (t = -t), Math.abs(o + this.lat0) < 1e-10) return null;
					I = jC - .5 * o, g = (I = 2 * (this.mode === this.S_POLE ? Math.cos(I) : Math.sin(I))) * Math.sin(E), I *= t;
				}
			} else {
				switch (e = 0, Q = 0, a = 0, t = Math.cos(E), i = Math.sin(E), B = Math.sin(o), C = ea(this.e, B), this.mode !== this.OBLIQ && this.mode !== this.EQUIT || (e = C / this.qp, Q = Math.sqrt(1 - e * e)), this.mode) {
					case this.OBLIQ:
						a = 1 + this.sinb1 * e + this.cosb1 * Q * t;
						break;
					case this.EQUIT:
						a = 1 + Q * t;
						break;
					case this.N_POLE:
						a = OC + o, C = this.qp - C;
						break;
					case this.S_POLE: a = o - OC, C = this.qp + C;
				}
				if (Math.abs(a) < 1e-10) return null;
				switch (this.mode) {
					case this.OBLIQ:
					case this.EQUIT:
						a = Math.sqrt(2 / a), I = this.mode === this.OBLIQ ? this.ymf * a * (this.cosb1 * e - this.sinb1 * Q * t) : (a = Math.sqrt(2 / (1 + Q * t))) * e * this.ymf, g = this.xmf * a * Q * i;
						break;
					case this.N_POLE:
					case this.S_POLE: C >= 0 ? (g = (a = Math.sqrt(C)) * i, I = t * (this.mode === this.S_POLE ? a : -a)) : g = I = 0;
				}
			}
			return A.x = this.a * g + this.x0, A.y = this.a * I + this.y0, A;
		},
		inverse: function(A) {
			A.x -= this.x0, A.y -= this.y0;
			var g, I, t, i, B, C, e, Q, a, s, E = A.x / this.a, o = A.y / this.a;
			if (this.sphere) {
				var r, n = 0, h = 0;
				if ((I = .5 * (r = Math.sqrt(E * E + o * o))) > 1) return null;
				switch (I = 2 * Math.asin(I), this.mode !== this.OBLIQ && this.mode !== this.EQUIT || (h = Math.sin(I), n = Math.cos(I)), this.mode) {
					case this.EQUIT:
						I = Math.abs(r) <= 1e-10 ? 0 : Math.asin(o * h / r), E *= h, o = n * r;
						break;
					case this.OBLIQ:
						I = Math.abs(r) <= 1e-10 ? this.lat0 : Math.asin(n * this.sinph0 + o * h * this.cosph0 / r), E *= h * this.cosph0, o = (n - Math.sin(I) * this.sinph0) * r;
						break;
					case this.N_POLE:
						o = -o, I = OC - I;
						break;
					case this.S_POLE: I -= OC;
				}
				g = 0 !== o || this.mode !== this.EQUIT && this.mode !== this.OBLIQ ? Math.atan2(E, o) : 0;
			} else {
				if (e = 0, this.mode === this.OBLIQ || this.mode === this.EQUIT) {
					if (E /= this.dd, o *= this.dd, (C = Math.sqrt(E * E + o * o)) < 1e-10) return A.x = this.long0, A.y = this.lat0, A;
					i = 2 * Math.asin(.5 * C / this.rq), t = Math.cos(i), E *= i = Math.sin(i), this.mode === this.OBLIQ ? (e = t * this.sinb1 + o * i * this.cosb1 / C, B = this.qp * e, o = C * this.cosb1 * t - o * this.sinb1 * i) : (e = o * i / C, B = this.qp * e, o = C * t);
				} else if (this.mode === this.N_POLE || this.mode === this.S_POLE) {
					if (this.mode === this.N_POLE && (o = -o), !(B = E * E + o * o)) return A.x = this.long0, A.y = this.lat0, A;
					e = 1 - B / this.qp, this.mode === this.S_POLE && (e = -e);
				}
				g = Math.atan2(E, o), s = (Q = Math.asin(e)) + Q, I = Q + (a = this.apa)[0] * Math.sin(s) + a[1] * Math.sin(s + s) + a[2] * Math.sin(s + s + s);
			}
			return A.x = Fe(this.long0 + g, this.over), A.y = I, A;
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
	function aa(A) {
		return Math.abs(A) > 1 && (A = A > 1 ? 1 : -1), Math.asin(A);
	}
	var sa = {
		init: function() {
			Math.abs(this.lat1 + this.lat2) < 1e-10 || (this.temp = this.b / this.a, this.es = 1 - Math.pow(this.temp, 2), this.e3 = Math.sqrt(this.es), this.sin_po = Math.sin(this.lat1), this.cos_po = Math.cos(this.lat1), this.t1 = this.sin_po, this.con = this.sin_po, this.ms1 = Ne(this.e3, this.sin_po, this.cos_po), this.qs1 = ea(this.e3, this.sin_po), this.sin_po = Math.sin(this.lat2), this.cos_po = Math.cos(this.lat2), this.t2 = this.sin_po, this.ms2 = Ne(this.e3, this.sin_po, this.cos_po), this.qs2 = ea(this.e3, this.sin_po), this.sin_po = Math.sin(this.lat0), this.cos_po = Math.cos(this.lat0), this.t3 = this.sin_po, this.qs0 = ea(this.e3, this.sin_po), Math.abs(this.lat1 - this.lat2) > 1e-10 ? this.ns0 = (this.ms1 * this.ms1 - this.ms2 * this.ms2) / (this.qs2 - this.qs1) : this.ns0 = this.con, this.c = this.ms1 * this.ms1 + this.ns0 * this.qs1, this.rh = this.a * Math.sqrt(this.c - this.ns0 * this.qs0) / this.ns0);
		},
		forward: function(A) {
			var g = A.x, I = A.y;
			this.sin_phi = Math.sin(I), this.cos_phi = Math.cos(I);
			var t = ea(this.e3, this.sin_phi), i = this.a * Math.sqrt(this.c - this.ns0 * t) / this.ns0, B = this.ns0 * Fe(g - this.long0, this.over), C = i * Math.sin(B) + this.x0, e = this.rh - i * Math.cos(B) + this.y0;
			return A.x = C, A.y = e, A;
		},
		inverse: function(A) {
			var g, I, t, i, B, C;
			return A.x -= this.x0, A.y = this.rh - A.y + this.y0, this.ns0 >= 0 ? (g = Math.sqrt(A.x * A.x + A.y * A.y), t = 1) : (g = -Math.sqrt(A.x * A.x + A.y * A.y), t = -1), i = 0, 0 !== g && (i = Math.atan2(t * A.x, t * A.y)), t = g * this.ns0 / this.a, this.sphere ? C = Math.asin((this.c - t * t) / (2 * this.ns0)) : (I = (this.c - t * t) / this.ns0, C = this.phi1z(this.e3, I)), B = Fe(i / this.ns0 + this.long0, this.over), A.x = B, A.y = C, A;
		},
		names: [
			"Albers_Conic_Equal_Area",
			"Albers_Equal_Area",
			"Albers",
			"aea"
		],
		phi1z: function(A, g) {
			var I, t, i, B, C = aa(.5 * g);
			if (A < 1e-10) return C;
			for (var e = A * A, Q = 1; Q <= 25; Q++) if (C += B = .5 * (i = 1 - (t = A * (I = Math.sin(C))) * t) * i / Math.cos(C) * (g / (1 - e) - I / i + .5 / A * Math.log((1 - t) / (1 + t))), Math.abs(B) <= 1e-7) return C;
			return null;
		}
	}, Ea = {
		init: function() {
			this.sin_p14 = Math.sin(this.lat0), this.cos_p14 = Math.cos(this.lat0), this.infinity_dist = 1e3 * this.a, this.rc = 1;
		},
		forward: function(A) {
			var g, I, t, i, B, C, e, Q = A.x, a = A.y;
			return t = Fe(Q - this.long0, this.over), g = Math.sin(a), I = Math.cos(a), i = Math.cos(t), (B = this.sin_p14 * g + this.cos_p14 * I * i) > 0 || Math.abs(B) <= 1e-10 ? (C = this.x0 + 1 * this.a * I * Math.sin(t) / B, e = this.y0 + 1 * this.a * (this.cos_p14 * g - this.sin_p14 * I * i) / B) : (C = this.x0 + this.infinity_dist * I * Math.sin(t), e = this.y0 + this.infinity_dist * (this.cos_p14 * g - this.sin_p14 * I * i)), A.x = C, A.y = e, A;
		},
		inverse: function(A) {
			var g, I, t, i, B, C;
			return A.x = (A.x - this.x0) / this.a, A.y = (A.y - this.y0) / this.a, A.x /= this.k0, A.y /= this.k0, (g = Math.sqrt(A.x * A.x + A.y * A.y)) ? (i = Math.atan2(g, this.rc), I = Math.sin(i), C = aa((t = Math.cos(i)) * this.sin_p14 + A.y * I * this.cos_p14 / g), B = Math.atan2(A.x * I, g * this.cos_p14 * t - A.y * this.sin_p14 * I), B = Fe(this.long0 + B, this.over)) : (C = this.phic0, B = 0), A.x = B, A.y = C, A;
		},
		names: ["gnom"]
	}, oa = {
		init: function() {
			this.sphere || (this.k0 = Ne(this.e, Math.sin(this.lat_ts), Math.cos(this.lat_ts)));
		},
		forward: function(A) {
			var g, I, t = A.x, i = A.y, B = Fe(t - this.long0, this.over);
			if (this.sphere) g = this.x0 + this.a * B * Math.cos(this.lat_ts), I = this.y0 + this.a * Math.sin(i) / Math.cos(this.lat_ts);
			else {
				var C = ea(this.e, Math.sin(i));
				g = this.x0 + this.a * this.k0 * B, I = this.y0 + this.a * C * .5 / this.k0;
			}
			return A.x = g, A.y = I, A;
		},
		inverse: function(A) {
			var g, I;
			return A.x -= this.x0, A.y -= this.y0, this.sphere ? (g = Fe(this.long0 + A.x / this.a / Math.cos(this.lat_ts), this.over), I = Math.asin(A.y / this.a * Math.cos(this.lat_ts))) : (I = function(A, g) {
				var I = 1 - (1 - A * A) / (2 * A) * Math.log((1 - A) / (1 + A));
				if (Math.abs(Math.abs(g) - I) < 1e-6) return g < 0 ? -1 * OC : OC;
				for (var t, i, B, C, e = Math.asin(.5 * g), Q = 0; Q < 30; Q++) if (i = Math.sin(e), B = Math.cos(e), C = A * i, e += t = Math.pow(1 - C * C, 2) / (2 * B) * (g / (1 - A * A) - i / (1 - C * C) + .5 / A * Math.log((1 - C) / (1 + C))), Math.abs(t) <= 1e-10) return e;
				return NaN;
			}(this.e, 2 * A.y * this.k0 / this.a), g = Fe(this.long0 + A.x / (this.a * this.k0), this.over)), A.x = g, A.y = I, A;
		},
		names: ["cea"]
	}, ra = {
		init: function() {
			this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, this.lat0 = this.lat0 || 0, this.long0 = this.long0 || 0, this.lat_ts = this.lat_ts || 0, this.title = this.title || "Equidistant Cylindrical (Plate Carre)", this.rc = Math.cos(this.lat_ts);
		},
		forward: function(A) {
			var g = A.x, I = A.y, t = Fe(g - this.long0, this.over), i = ia(I - this.lat0);
			return A.x = this.x0 + this.a * t * this.rc, A.y = this.y0 + this.a * i, A;
		},
		inverse: function(A) {
			var g = A.x, I = A.y;
			return A.x = Fe(this.long0 + (g - this.x0) / (this.a * this.rc), this.over), A.y = ia(this.lat0 + (I - this.y0) / this.a), A;
		},
		names: [
			"Equirectangular",
			"Equidistant_Cylindrical",
			"Equidistant_Cylindrical_Spherical",
			"eqc"
		]
	}, na = {
		init: function() {
			this.temp = this.b / this.a, this.es = 1 - Math.pow(this.temp, 2), this.e = Math.sqrt(this.es), this.e0 = $Q(this.es), this.e1 = Aa(this.es), this.e2 = ga(this.es), this.e3 = Ia(this.es), this.ml0 = this.a * XQ(this.e0, this.e1, this.e2, this.e3, this.lat0);
		},
		forward: function(A) {
			var g, I, t, i = A.x, B = A.y, C = Fe(i - this.long0, this.over);
			if (t = C * Math.sin(B), this.sphere) Math.abs(B) <= 1e-10 ? (g = this.a * C, I = -1 * this.a * this.lat0) : (g = this.a * Math.sin(t) / Math.tan(B), I = this.a * (ia(B - this.lat0) + (1 - Math.cos(t)) / Math.tan(B)));
			else if (Math.abs(B) <= 1e-10) g = this.a * C, I = -1 * this.ml0;
			else {
				var e = ta(this.a, this.e, Math.sin(B)) / Math.tan(B);
				g = e * Math.sin(t), I = this.a * XQ(this.e0, this.e1, this.e2, this.e3, B) - this.ml0 + e * (1 - Math.cos(t));
			}
			return A.x = g + this.x0, A.y = I + this.y0, A;
		},
		inverse: function(A) {
			var g, I, t = A.x - this.x0, i = A.y - this.y0, B, C, e, Q, a;
			if (this.sphere) if (Math.abs(i + this.a * this.lat0) <= 1e-10) g = Fe(t / this.a + this.long0, this.over), I = 0;
			else {
				var s;
				for (C = this.lat0 + i / this.a, e = t * t / this.a / this.a + C * C, Q = C, B = 20; B; --B) if (Q += a = -1 * (C * (Q * (s = Math.tan(Q)) + 1) - Q - .5 * (Q * Q + e) * s) / ((Q - C) / s - 1), Math.abs(a) <= 1e-10) {
					I = Q;
					break;
				}
				g = Fe(this.long0 + Math.asin(t * Math.tan(Q) / this.a) / Math.sin(I), this.over);
			}
			else if (Math.abs(i + this.ml0) <= 1e-10) I = 0, g = Fe(this.long0 + t / this.a, this.over);
			else {
				var E, o, r, n, h;
				for (C = (this.ml0 + i) / this.a, e = t * t / this.a / this.a + C * C, Q = C, B = 20; B; --B) if (h = this.e * Math.sin(Q), E = Math.sqrt(1 - h * h) * Math.tan(Q), o = this.a * XQ(this.e0, this.e1, this.e2, this.e3, Q), r = this.e0 - 2 * this.e1 * Math.cos(2 * Q) + 4 * this.e2 * Math.cos(4 * Q) - 6 * this.e3 * Math.cos(6 * Q), Q -= a = (C * (E * (n = o / this.a) + 1) - n - .5 * E * (n * n + e)) / (this.es * Math.sin(2 * Q) * (n * n + e - 2 * C * n) / (4 * E) + (C - n) * (E * r - 2 / Math.sin(2 * Q)) - r), Math.abs(a) <= 1e-10) {
					I = Q;
					break;
				}
				E = Math.sqrt(1 - this.es * Math.pow(Math.sin(I), 2)) * Math.tan(I), g = Fe(this.long0 + Math.asin(t * E / this.a) / Math.sin(I), this.over);
			}
			return A.x = g, A.y = I, A;
		},
		names: [
			"Polyconic",
			"American_Polyconic",
			"poly"
		]
	}, ha = {
		init: function() {
			this.A = [], this.A[1] = .6399175073, this.A[2] = -.1358797613, this.A[3] = .063294409, this.A[4] = -.02526853, this.A[5] = .0117879, this.A[6] = -.0055161, this.A[7] = .0026906, this.A[8] = -.001333, this.A[9] = 67e-5, this.A[10] = -34e-5, this.B_re = [], this.B_im = [], this.B_re[1] = .7557853228, this.B_im[1] = 0, this.B_re[2] = .249204646, this.B_im[2] = .003371507, this.B_re[3] = -.001541739, this.B_im[3] = .04105856, this.B_re[4] = -.10162907, this.B_im[4] = .01727609, this.B_re[5] = -.26623489, this.B_im[5] = -.36249218, this.B_re[6] = -.6870983, this.B_im[6] = -1.1651967, this.C_re = [], this.C_im = [], this.C_re[1] = 1.3231270439, this.C_im[1] = 0, this.C_re[2] = -.577245789, this.C_im[2] = -.007809598, this.C_re[3] = .508307513, this.C_im[3] = -.112208952, this.C_re[4] = -.15094762, this.C_im[4] = .18200602, this.C_re[5] = 1.01418179, this.C_im[5] = 1.64497696, this.C_re[6] = 1.9660549, this.C_im[6] = 2.5127645, this.D = [], this.D[1] = 1.5627014243, this.D[2] = .5185406398, this.D[3] = -.03333098, this.D[4] = -.1052906, this.D[5] = -.0368594, this.D[6] = .007317, this.D[7] = .0122, this.D[8] = .00394, this.D[9] = -.0013;
		},
		forward: function(A) {
			var g, I = A.x, t = A.y - this.lat0, i = I - this.long0, B = t / vC * 1e-5, C = i, e = 1, Q = 0;
			for (g = 1; g <= 10; g++) e *= B, Q += this.A[g] * e;
			var a, s = Q, E = C, o = 1, r = 0, n = 0, h = 0;
			for (g = 1; g <= 6; g++) a = r * s + o * E, o = o * s - r * E, r = a, n = n + this.B_re[g] * o - this.B_im[g] * r, h = h + this.B_im[g] * o + this.B_re[g] * r;
			return A.x = h * this.a + this.x0, A.y = n * this.a + this.y0, A;
		},
		inverse: function(A) {
			var g, I, t = A.x, i = A.y, B = t - this.x0, C = (i - this.y0) / this.a, e = B / this.a, Q = 1, a = 0, s = 0, E = 0;
			for (g = 1; g <= 6; g++) I = a * C + Q * e, Q = Q * C - a * e, a = I, s = s + this.C_re[g] * Q - this.C_im[g] * a, E = E + this.C_im[g] * Q + this.C_re[g] * a;
			for (var o = 0; o < this.iterations; o++) {
				var r, n = s, h = E, l = C, c = e;
				for (g = 2; g <= 6; g++) r = h * s + n * E, n = n * s - h * E, h = r, l += (g - 1) * (this.B_re[g] * n - this.B_im[g] * h), c += (g - 1) * (this.B_im[g] * n + this.B_re[g] * h);
				n = 1, h = 0;
				var w = this.B_re[1], D = this.B_im[1];
				for (g = 2; g <= 6; g++) r = h * s + n * E, n = n * s - h * E, h = r, w += g * (this.B_re[g] * n - this.B_im[g] * h), D += g * (this.B_im[g] * n + this.B_re[g] * h);
				var d = w * w + D * D;
				s = (l * w + c * D) / d, E = (c * w - l * D) / d;
			}
			var y = s, f = E, S = 1, u = 0;
			for (g = 1; g <= 9; g++) S *= y, u += this.D[g] * S;
			var G = this.lat0 + u * vC * 1e5;
			return A.x = this.long0 + f, A.y = G, A;
		},
		names: ["New_Zealand_Map_Grid", "nzmg"]
	}, la = {
		init: function() {},
		forward: function(A) {
			var g = A.x, I = A.y, t = Fe(g - this.long0, this.over), i = this.x0 + this.a * t, B = this.y0 + this.a * Math.log(Math.tan(Math.PI / 4 + I / 2.5)) * 1.25;
			return A.x = i, A.y = B, A;
		},
		inverse: function(A) {
			A.x -= this.x0, A.y -= this.y0;
			var g = Fe(this.long0 + A.x / this.a, this.over), I = 2.5 * (Math.atan(Math.exp(.8 * A.y / this.a)) - Math.PI / 4);
			return A.x = g, A.y = I, A;
		},
		names: ["Miller_Cylindrical", "mill"]
	}, ca = {
		init: function() {
			this.sphere ? (this.n = 1, this.m = 0, this.es = 0, this.C_y = Math.sqrt((this.m + 1) / this.n), this.C_x = this.C_y / (this.m + 1)) : this.en = LQ(this.es);
		},
		forward: function(A) {
			var g, I, t = A.x, i = A.y;
			if (t = Fe(t - this.long0, this.over), this.sphere) {
				if (this.m) for (var B = this.n * Math.sin(i), C = 20; C; --C) {
					var e = (this.m * i + Math.sin(i) - B) / (this.m + Math.cos(i));
					if (i -= e, Math.abs(e) < 1e-10) break;
				}
				else i = 1 !== this.n ? Math.asin(this.n * Math.sin(i)) : i;
				g = this.a * this.C_x * t * (this.m + Math.cos(i)), I = this.a * this.C_y * i;
			} else {
				var Q = Math.sin(i), a = Math.cos(i);
				I = this.a * pQ(i, Q, a, this.en), g = this.a * t * a / Math.sqrt(1 - this.es * Q * Q);
			}
			return A.x = g, A.y = I, A;
		},
		inverse: function(A) {
			var g, I, t;
			return A.x -= this.x0, I = A.x / this.a, A.y -= this.y0, g = A.y / this.a, this.sphere ? (g /= this.C_y, I /= this.C_x * (this.m + Math.cos(g)), this.m ? g = aa((this.m * g + Math.sin(g)) / this.n) : 1 !== this.n && (g = aa(Math.sin(g) / this.n)), I = Fe(I + this.long0, this.over), g = ia(g)) : (g = mQ(A.y / this.a, this.es, this.en), (t = Math.abs(g)) < OC ? (t = Math.sin(g), I = Fe(this.long0 + A.x * Math.sqrt(1 - this.es * t * t) / (this.a * Math.cos(g)), this.over)) : t - 1e-10 < OC && (I = this.long0)), A.x = I, A.y = g, A;
		},
		names: ["Sinusoidal", "sinu"]
	}, wa = {
		init: function() {
			this.x0 = void 0 !== this.x0 ? this.x0 : 0, this.y0 = void 0 !== this.y0 ? this.y0 : 0, this.long0 = void 0 !== this.long0 ? this.long0 : 0;
		},
		forward: function(A) {
			for (var g = A.x, I = A.y, t = Fe(g - this.long0, this.over), i = I, B = Math.PI * Math.sin(I);;) {
				var C = -(i + Math.sin(i) - B) / (1 + Math.cos(i));
				if (i += C, Math.abs(C) < 1e-10) break;
			}
			i /= 2, Math.PI / 2 - Math.abs(I) < 1e-10 && (t = 0);
			var e = .900316316158 * this.a * t * Math.cos(i) + this.x0, Q = 1.4142135623731 * this.a * Math.sin(i) + this.y0;
			return A.x = e, A.y = Q, A;
		},
		inverse: function(A) {
			var g, I;
			A.x -= this.x0, A.y -= this.y0, I = A.y / (1.4142135623731 * this.a), Math.abs(I) > .999999999999 && (I = .999999999999), g = Math.asin(I);
			var t = Fe(this.long0 + A.x / (.900316316158 * this.a * Math.cos(g)), this.over);
			t < -Math.PI && (t = -Math.PI), t > Math.PI && (t = Math.PI), I = (2 * g + Math.sin(2 * g)) / Math.PI, Math.abs(I) > 1 && (I = 1);
			var i = Math.asin(I);
			return A.x = t, A.y = i, A;
		},
		names: ["Mollweide", "moll"]
	}, Da = {
		init: function() {
			Math.abs(this.lat1 + this.lat2) < 1e-10 || (this.lat2 = this.lat2 || this.lat1, this.temp = this.b / this.a, this.es = 1 - Math.pow(this.temp, 2), this.e = Math.sqrt(this.es), this.e0 = $Q(this.es), this.e1 = Aa(this.es), this.e2 = ga(this.es), this.e3 = Ia(this.es), this.sin_phi = Math.sin(this.lat1), this.cos_phi = Math.cos(this.lat1), this.ms1 = Ne(this.e, this.sin_phi, this.cos_phi), this.ml1 = XQ(this.e0, this.e1, this.e2, this.e3, this.lat1), Math.abs(this.lat1 - this.lat2) < 1e-10 ? this.ns = this.sin_phi : (this.sin_phi = Math.sin(this.lat2), this.cos_phi = Math.cos(this.lat2), this.ms2 = Ne(this.e, this.sin_phi, this.cos_phi), this.ml2 = XQ(this.e0, this.e1, this.e2, this.e3, this.lat2), this.ns = (this.ms1 - this.ms2) / (this.ml2 - this.ml1)), this.g = this.ml1 + this.ms1 / this.ns, this.ml0 = XQ(this.e0, this.e1, this.e2, this.e3, this.lat0), this.rh = this.a * (this.g - this.ml0));
		},
		forward: function(A) {
			var g, I = A.x, t = A.y;
			if (this.sphere) g = this.a * (this.g - t);
			else {
				var i = XQ(this.e0, this.e1, this.e2, this.e3, t);
				g = this.a * (this.g - i);
			}
			var B = this.ns * Fe(I - this.long0, this.over), C = this.x0 + g * Math.sin(B), e = this.y0 + this.rh - g * Math.cos(B);
			return A.x = C, A.y = e, A;
		},
		inverse: function(A) {
			var g, I, t, i;
			A.x -= this.x0, A.y = this.rh - A.y + this.y0, this.ns >= 0 ? (I = Math.sqrt(A.x * A.x + A.y * A.y), g = 1) : (I = -Math.sqrt(A.x * A.x + A.y * A.y), g = -1);
			var B = 0;
			return 0 !== I && (B = Math.atan2(g * A.x, g * A.y)), this.sphere ? (i = Fe(this.long0 + B / this.ns, this.over), t = ia(this.g - I / this.a), A.x = i, A.y = t, A) : (t = Ba(this.g - I / this.a, this.e0, this.e1, this.e2, this.e3), i = Fe(this.long0 + B / this.ns, this.over), A.x = i, A.y = t, A);
		},
		names: ["Equidistant_Conic", "eqdc"]
	}, da = {
		init: function() {
			this.R = this.a;
		},
		forward: function(A) {
			var g, I, t = A.x, i = A.y, B = Fe(t - this.long0, this.over);
			Math.abs(i) <= 1e-10 && (g = this.x0 + this.R * B, I = this.y0);
			var C = aa(2 * Math.abs(i / Math.PI));
			(Math.abs(B) <= 1e-10 || Math.abs(Math.abs(i) - OC) <= 1e-10) && (g = this.x0, I = i >= 0 ? this.y0 + Math.PI * this.R * Math.tan(.5 * C) : this.y0 + Math.PI * this.R * -Math.tan(.5 * C));
			var e = .5 * Math.abs(Math.PI / B - B / Math.PI), Q = e * e, a = Math.sin(C), s = Math.cos(C), E = s / (a + s - 1), o = E * E, r = E * (2 / a - 1), n = r * r, h = Math.PI * this.R * (e * (E - n) + Math.sqrt(Q * (E - n) * (E - n) - (n + Q) * (o - n))) / (n + Q);
			B < 0 && (h = -h), g = this.x0 + h;
			var l = Q + E;
			return h = Math.PI * this.R * (r * l - e * Math.sqrt((n + Q) * (Q + 1) - l * l)) / (n + Q), I = i >= 0 ? this.y0 + h : this.y0 - h, A.x = g, A.y = I, A;
		},
		inverse: function(A) {
			var g, I, t, i, B, C, e, Q, a, s, E, o;
			return A.x -= this.x0, A.y -= this.y0, E = Math.PI * this.R, B = (t = A.x / E) * t + (i = A.y / E) * i, E = 3 * (i * i / (Q = -2 * (C = -Math.abs(i) * (1 + B)) + 1 + 2 * i * i + B * B) + (2 * (e = C - 2 * i * i + t * t) * e * e / Q / Q / Q - 9 * C * e / Q / Q) / 27) / (a = (C - e * e / 3 / Q) / Q) / (s = 2 * Math.sqrt(-a / 3)), Math.abs(E) > 1 && (E = E >= 0 ? 1 : -1), o = Math.acos(E) / 3, I = A.y >= 0 ? (-s * Math.cos(o + Math.PI / 3) - e / 3 / Q) * Math.PI : -(-s * Math.cos(o + Math.PI / 3) - e / 3 / Q) * Math.PI, g = Math.abs(t) < 1e-10 ? this.long0 : Fe(this.long0 + Math.PI * (B - 1 + Math.sqrt(1 + 2 * (t * t - i * i) + B * B)) / 2 / t, this.over), A.x = g, A.y = I, A;
		},
		names: [
			"Van_der_Grinten_I",
			"VanDerGrinten",
			"Van_der_Grinten",
			"vandg"
		]
	}, ya = {
		init: function() {
			this.sin_p12 = Math.sin(this.lat0), this.cos_p12 = Math.cos(this.lat0), this.f = this.es / (1 + Math.sqrt(1 - this.es));
		},
		forward: function(A) {
			var g, I, t, i, B, C, e, Q, a, s, E, o = A.x, r = A.y, n = Math.sin(A.y), h = Math.cos(A.y), l = Fe(o - this.long0, this.over);
			return this.sphere ? Math.abs(this.sin_p12 - 1) <= 1e-10 ? (A.x = this.x0 + this.a * (OC - r) * Math.sin(l), A.y = this.y0 - this.a * (OC - r) * Math.cos(l), A) : Math.abs(this.sin_p12 + 1) <= 1e-10 ? (A.x = this.x0 + this.a * (OC + r) * Math.sin(l), A.y = this.y0 + this.a * (OC + r) * Math.cos(l), A) : (a = this.sin_p12 * n + this.cos_p12 * h * Math.cos(l), Q = (e = Math.acos(a)) ? e / Math.sin(e) : 1, A.x = this.x0 + this.a * Q * h * Math.sin(l), A.y = this.y0 + this.a * Q * (this.cos_p12 * n - this.sin_p12 * h * Math.cos(l)), A) : (g = $Q(this.es), I = Aa(this.es), t = ga(this.es), i = Ia(this.es), Math.abs(this.sin_p12 - 1) <= 1e-10 ? (B = this.a * XQ(g, I, t, i, OC), C = this.a * XQ(g, I, t, i, r), A.x = this.x0 + (B - C) * Math.sin(l), A.y = this.y0 - (B - C) * Math.cos(l), A) : Math.abs(this.sin_p12 + 1) <= 1e-10 ? (B = this.a * XQ(g, I, t, i, OC), C = this.a * XQ(g, I, t, i, r), A.x = this.x0 + (B + C) * Math.sin(l), A.y = this.y0 + (B + C) * Math.cos(l), A) : Math.abs(o) < 1e-10 && Math.abs(r - this.lat0) < 1e-10 ? (A.x = A.y = 0, A) : (s = function(A, g, I, t, i, B) {
				const C = t - g, e = Math.atan((1 - B) * Math.tan(A)), Q = Math.atan((1 - B) * Math.tan(I)), a = Math.sin(e), s = Math.cos(e), E = Math.sin(Q), o = Math.cos(Q);
				let r, n, h, l, c, w, D, d, y, f, S, u, G, N, k, F = C, M = 100;
				do {
					if (n = Math.sin(F), h = Math.cos(F), l = Math.sqrt(o * n * (o * n) + (s * E - a * o * h) * (s * E - a * o * h)), 0 === l) return {
						azi1: 0,
						s12: 0
					};
					c = a * E + s * o * h, w = Math.atan2(l, c), D = s * o * n / l, d = 1 - D * D, y = 0 !== d ? c - 2 * a * E / d : 0, f = B / 16 * d * (4 + B * (4 - 3 * d)), r = F, F = C + (1 - f) * B * D * (w + f * l * (y + f * c * (2 * y * y - 1)));
				} while (Math.abs(F - r) > 1e-12 && --M > 0);
				return 0 === M ? {
					azi1: NaN,
					s12: NaN
				} : (S = d * (i * i - i * (1 - B) * (i * (1 - B))) / (i * (1 - B) * (i * (1 - B))), u = 1 + S / 16384 * (4096 + S * (S * (320 - 175 * S) - 768)), G = S / 1024 * (256 + S * (S * (74 - 47 * S) - 128)), N = G * l * (y + G / 4 * (c * (2 * y * y - 1) - G / 6 * y * (4 * l * l - 3) * (4 * y * y - 3))), k = i * (1 - B) * u * (w - N), {
					azi1: Math.atan2(o * n, s * E - a * o * h),
					s12: k
				});
			}(this.lat0, this.long0, r, o, this.a, this.f), E = s.azi1, A.x = s.s12 * Math.sin(E), A.y = s.s12 * Math.cos(E), A));
		},
		inverse: function(A) {
			var g, I, t, i, B, C, e, Q, a, s, E, o, r, n, h;
			if (A.x -= this.x0, A.y -= this.y0, this.sphere) {
				if ((g = Math.sqrt(A.x * A.x + A.y * A.y)) > 2 * OC * this.a) return;
				return I = g / this.a, t = Math.sin(I), i = Math.cos(I), B = this.long0, Math.abs(g) <= 1e-10 ? C = this.lat0 : (C = aa(i * this.sin_p12 + A.y * t * this.cos_p12 / g), e = Math.abs(this.lat0) - OC, B = Math.abs(e) <= 1e-10 ? this.lat0 >= 0 ? Fe(this.long0 + Math.atan2(A.x, -A.y), this.over) : Fe(this.long0 - Math.atan2(-A.x, A.y), this.over) : Fe(this.long0 + Math.atan2(A.x * t, g * this.cos_p12 * i - A.y * this.sin_p12 * t), this.over)), A.x = B, A.y = C, A;
			}
			return Q = $Q(this.es), a = Aa(this.es), s = ga(this.es), E = Ia(this.es), Math.abs(this.sin_p12 - 1) <= 1e-10 ? (C = Ba(((o = this.a * XQ(Q, a, s, E, OC)) - (g = Math.sqrt(A.x * A.x + A.y * A.y))) / this.a, Q, a, s, E), B = Fe(this.long0 + Math.atan2(A.x, -1 * A.y), this.over), A.x = B, A.y = C, A) : Math.abs(this.sin_p12 + 1) <= 1e-10 ? (o = this.a * XQ(Q, a, s, E, OC), C = Ba(((g = Math.sqrt(A.x * A.x + A.y * A.y)) - o) / this.a, Q, a, s, E), B = Fe(this.long0 + Math.atan2(A.x, A.y), this.over), A.x = B, A.y = C, A) : (r = Math.atan2(A.x, A.y), n = Math.sqrt(A.x * A.x + A.y * A.y), h = function(A, g, I, t, i, B) {
				const C = Math.atan((1 - B) * Math.tan(A)), e = Math.sin(C), Q = Math.cos(C), a = Math.sin(I), s = Math.cos(I), E = Math.atan2(e, Q * s), o = Q * a, r = 1 - o * o, n = r * (i * i - i * (1 - B) * (i * (1 - B))) / (i * (1 - B) * (i * (1 - B))), h = 1 + n / 16384 * (4096 + n * (n * (320 - 175 * n) - 768)), l = n / 1024 * (256 + n * (n * (74 - 47 * n) - 128));
				let c, w, D, d, y, f = t / (i * (1 - B) * h), S = 100;
				do
					w = Math.cos(2 * E + f), D = Math.sin(f), d = Math.cos(f), y = l * D * (w + l / 4 * (d * (2 * w * w - 1) - l / 6 * w * (4 * D * D - 3) * (4 * w * w - 3))), c = f, f = t / (i * (1 - B) * h) + y;
				while (Math.abs(f - c) > 1e-12 && --S > 0);
				if (0 === S) return {
					lat2: NaN,
					lon2: NaN
				};
				const u = e * D - Q * d * s, G = B / 16 * r * (4 + B * (4 - 3 * r));
				return {
					lat2: Math.atan2(e * d + Q * D * s, (1 - B) * Math.sqrt(o * o + u * u)),
					lon2: g + (Math.atan2(D * a, Q * d - e * D * s) - (1 - G) * B * o * (f + G * D * (w + G * d * (2 * w * w - 1))))
				};
			}(this.lat0, this.long0, r, n, this.a, this.f), A.x = h.lon2, A.y = h.lat2, A);
		},
		names: ["Azimuthal_Equidistant", "aeqd"]
	}, fa = {
		init: function() {
			this.sin_p14 = Math.sin(this.lat0), this.cos_p14 = Math.cos(this.lat0);
		},
		forward: function(A) {
			var g, I, t, i, B, C, e, Q = A.x, a = A.y;
			return t = Fe(Q - this.long0, this.over), g = Math.sin(a), I = Math.cos(a), i = Math.cos(t), ((B = this.sin_p14 * g + this.cos_p14 * I * i) > 0 || Math.abs(B) <= 1e-10) && (C = 1 * this.a * I * Math.sin(t), e = this.y0 + 1 * this.a * (this.cos_p14 * g - this.sin_p14 * I * i)), A.x = C, A.y = e, A;
		},
		inverse: function(A) {
			var g, I, t, i, B, C, e;
			return A.x -= this.x0, A.y -= this.y0, I = aa((g = Math.sqrt(A.x * A.x + A.y * A.y)) / this.a), t = Math.sin(I), i = Math.cos(I), C = this.long0, Math.abs(g) <= 1e-10 ? (e = this.lat0, A.x = C, A.y = e, A) : (e = aa(i * this.sin_p14 + A.y * t * this.cos_p14 / g), B = Math.abs(this.lat0) - OC, Math.abs(B) <= 1e-10 ? (C = this.lat0 >= 0 ? Fe(this.long0 + Math.atan2(A.x, -A.y), this.over) : Fe(this.long0 - Math.atan2(-A.x, A.y), this.over), A.x = C, A.y = e, A) : (C = Fe(this.long0 + Math.atan2(A.x * t, g * this.cos_p14 * i - A.y * this.sin_p14 * t), this.over), A.x = C, A.y = e, A));
		},
		names: ["ortho"]
	};
	function Sa(A, g, I, t) {
		var i;
		return A < 1e-10 ? (t.value = 1, i = 0) : (i = Math.atan2(g, I), Math.abs(i) <= jC ? t.value = 1 : i > jC && i <= OC + jC ? (t.value = 2, i -= OC) : i > OC + jC || i <= -(OC + jC) ? (t.value = 3, i = i >= 0 ? i - zC : i + zC) : (t.value = 4, i += OC)), i;
	}
	function ua(A, g) {
		var I = A + g;
		return I < -3.14159265359 ? I += ZC : I > 3.14159265359 && (I -= ZC), I;
	}
	var Ga = {
		init: function() {
			this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, this.lat0 = this.lat0 || 0, this.long0 = this.long0 || 0, this.lat_ts = this.lat_ts || 0, this.title = this.title || "Quadrilateralized Spherical Cube", this.lat0 >= OC - jC / 2 ? this.face = 5 : this.lat0 <= -(OC - jC / 2) ? this.face = 6 : Math.abs(this.long0) <= jC ? this.face = 1 : Math.abs(this.long0) <= OC + jC ? this.face = this.long0 > 0 ? 2 : 4 : this.face = 3, 0 !== this.es && (this.one_minus_f = 1 - (this.a - this.b) / this.a, this.one_minus_f_squared = this.one_minus_f * this.one_minus_f);
		},
		forward: function(A) {
			var g, I, t, i, B, C, e = {
				x: 0,
				y: 0
			}, Q = { value: 0 };
			if (A.x -= this.long0, g = 0 !== this.es ? Math.atan(this.one_minus_f_squared * Math.tan(A.y)) : A.y, I = A.x, 5 === this.face) i = OC - g, I >= jC && I <= OC + jC ? (Q.value = 1, t = I - OC) : I > OC + jC || I <= -(OC + jC) ? (Q.value = 2, t = I > 0 ? I - zC : I + zC) : I > -(OC + jC) && I <= -jC ? (Q.value = 3, t = I + OC) : (Q.value = 4, t = I);
			else if (6 === this.face) i = OC + g, I >= jC && I <= OC + jC ? (Q.value = 1, t = -I + OC) : I < jC && I >= -jC ? (Q.value = 2, t = -I) : I < -jC && I >= -(OC + jC) ? (Q.value = 3, t = -I - OC) : (Q.value = 4, t = I > 0 ? -I + zC : -I - zC);
			else {
				var a, s, E, o, r, n;
				2 === this.face ? I = ua(I, +OC) : 3 === this.face ? I = ua(I, +zC) : 4 === this.face && (I = ua(I, -OC)), o = Math.sin(g), r = Math.cos(g), n = Math.sin(I), a = r * Math.cos(I), s = r * n, E = o, 1 === this.face ? t = Sa(i = Math.acos(a), E, s, Q) : 2 === this.face ? t = Sa(i = Math.acos(s), E, -a, Q) : 3 === this.face ? t = Sa(i = Math.acos(-a), E, -s, Q) : 4 === this.face ? t = Sa(i = Math.acos(-s), E, a, Q) : (i = t = 0, Q.value = 1);
			}
			return C = Math.atan(12 / zC * (t + Math.acos(Math.sin(t) * Math.cos(jC)) - OC)), B = Math.sqrt((1 - Math.cos(i)) / (Math.cos(C) * Math.cos(C)) / (1 - Math.cos(Math.atan(1 / Math.cos(t))))), 2 === Q.value ? C += OC : 3 === Q.value ? C += zC : 4 === Q.value && (C += 1.5 * zC), e.x = B * Math.cos(C), e.y = B * Math.sin(C), e.x = e.x * this.a + this.x0, e.y = e.y * this.a + this.y0, A.x = e.x, A.y = e.y, A;
		},
		inverse: function(A) {
			var g, I, t, i, B, C, e, Q, a, s, E, o, r = {
				lam: 0,
				phi: 0
			}, n = { value: 0 };
			if (A.x = (A.x - this.x0) / this.a, A.y = (A.y - this.y0) / this.a, I = Math.atan(Math.sqrt(A.x * A.x + A.y * A.y)), g = Math.atan2(A.y, A.x), A.x >= 0 && A.x >= Math.abs(A.y) ? n.value = 1 : A.y >= 0 && A.y >= Math.abs(A.x) ? (n.value = 2, g -= OC) : A.x < 0 && -A.x >= Math.abs(A.y) ? (n.value = 3, g = g < 0 ? g + zC : g - zC) : (n.value = 4, g += OC), a = zC / 12 * Math.tan(g), B = Math.sin(a) / (Math.cos(a) - 1 / Math.sqrt(2)), C = Math.atan(B), (e = 1 - (t = Math.cos(g)) * t * (i = Math.tan(I)) * i * (1 - Math.cos(Math.atan(1 / Math.cos(C))))) < -1 ? e = -1 : e > 1 && (e = 1), 5 === this.face) Q = Math.acos(e), r.phi = OC - Q, 1 === n.value ? r.lam = C + OC : 2 === n.value ? r.lam = C < 0 ? C + zC : C - zC : 3 === n.value ? r.lam = C - OC : r.lam = C;
			else if (6 === this.face) Q = Math.acos(e), r.phi = Q - OC, 1 === n.value ? r.lam = -C + OC : 2 === n.value ? r.lam = -C : 3 === n.value ? r.lam = -C - OC : r.lam = C < 0 ? -C - zC : -C + zC;
			else {
				var h, l, c = e;
				a = c * c, h = (a += (l = a >= 1 ? 0 : Math.sqrt(1 - a) * Math.sin(C)) * l) >= 1 ? 0 : Math.sqrt(1 - a), 2 === n.value ? (a = h, h = -l, l = a) : 3 === n.value ? (h = -h, l = -l) : 4 === n.value && (a = h, h = l, l = -a), 2 === this.face ? (a = c, c = -h, h = a) : 3 === this.face ? (c = -c, h = -h) : 4 === this.face && (a = c, c = h, h = -a), r.phi = Math.acos(-l) - OC, r.lam = Math.atan2(h, c), 2 === this.face ? r.lam = ua(r.lam, -OC) : 3 === this.face ? r.lam = ua(r.lam, -zC) : 4 === this.face && (r.lam = ua(r.lam, +OC));
			}
			return 0 !== this.es && (s = r.phi < 0 ? 1 : 0, E = Math.tan(r.phi), o = this.b / Math.sqrt(E * E + this.one_minus_f_squared), r.phi = Math.atan(Math.sqrt(this.a * this.a - o * o) / (this.one_minus_f * o)), s && (r.phi = -r.phi)), r.lam += this.long0, A.x = r.lam, A.y = r.phi, A;
		},
		names: [
			"Quadrilateralized Spherical Cube",
			"Quadrilateralized_Spherical_Cube",
			"qsc"
		]
	}, Na = [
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
	], ka = [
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
	], Fa = .8487, Ma = 1.3523, Ra = PC / 5, Ua = 1 / Ra, La = function(A, g) {
		return A[0] + g * (A[1] + g * (A[2] + g * A[3]));
	}, pa = {
		init: function() {
			this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, this.long0 = this.long0 || 0, this.es = 0, this.title = this.title || "Robinson";
		},
		forward: function(A) {
			var g = Fe(A.x - this.long0, this.over), I = Math.abs(A.y), t = Math.floor(I * Ra);
			t < 0 ? t = 0 : t >= 18 && (t = 17);
			var i = {
				x: La(Na[t], I = PC * (I - Ua * t)) * g,
				y: La(ka[t], I)
			};
			return A.y < 0 && (i.y = -i.y), i.x = i.x * this.a * Fa + this.x0, i.y = i.y * this.a * Ma + this.y0, i;
		},
		inverse: function(A) {
			var g = {
				x: (A.x - this.x0) / (this.a * Fa),
				y: Math.abs(A.y - this.y0) / (this.a * Ma)
			};
			if (g.y >= 1) g.x /= Na[18][0], g.y = A.y < 0 ? -OC : OC;
			else {
				var I = Math.floor(18 * g.y);
				for (I < 0 ? I = 0 : I >= 18 && (I = 17);;) if (ka[I][0] > g.y) --I;
				else {
					if (!(ka[I + 1][0] <= g.y)) break;
					++I;
				}
				var t = ka[I], i = 5 * (g.y - t[0]) / (ka[I + 1][0] - t[0]);
				i = function(A, g, I, t) {
					for (var i = g; t; --t) {
						var B = A(i);
						if (i -= B, Math.abs(B) < 1e-10) break;
					}
					return i;
				}(function(A) {
					return (La(t, A) - g.y) / function(A, g) {
						return A[1] + g * (2 * A[2] + 3 * g * A[3]);
					}(t, A);
				}, i, 0, 100), g.x /= La(Na[I], i), g.y = (5 * I + i) * TC, A.y < 0 && (g.y = -g.y);
			}
			return g.x = Fe(g.x + this.long0, this.over), g;
		},
		names: ["Robinson", "robin"]
	}, ma = {
		init: function() {
			this.name = "geocent";
		},
		forward: function(A) {
			return gQ(A, this.es, this.a);
		},
		inverse: function(A) {
			return IQ(A, this.es, this.a, this.b);
		},
		names: [
			"Geocentric",
			"geocentric",
			"geocent",
			"Geocent"
		]
	}, Ya = {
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
	}, Ka = {
		init: function() {
			if (Object.keys(Ya).forEach(function(A) {
				if (void 0 === this[A]) this[A] = Ya[A].def;
				else {
					if (Ya[A].num && isNaN(this[A])) throw new Error("Invalid parameter value, must be numeric " + A + " = " + this[A]);
					Ya[A].num && (this[A] = parseFloat(this[A]));
				}
				Ya[A].degrees && (this[A] = this[A] * TC);
			}.bind(this)), Math.abs(Math.abs(this.lat0) - OC) < 1e-10 ? this.mode = this.lat0 < 0 ? 1 : 0 : Math.abs(this.lat0) < 1e-10 ? this.mode = 2 : (this.mode = 3, this.sinph0 = Math.sin(this.lat0), this.cosph0 = Math.cos(this.lat0)), this.pn1 = this.h / this.a, this.pn1 <= 0 || this.pn1 > 1e10) throw new Error("Invalid height");
			this.p = 1 + this.pn1, this.rp = 1 / this.p, this.h1 = 1 / this.pn1, this.pfact = (this.p + 1) * this.h1, this.es = 0;
			var A = this.tilt, g = this.azi;
			this.cg = Math.cos(g), this.sg = Math.sin(g), this.cw = Math.cos(A), this.sw = Math.sin(A);
		},
		forward: function(A) {
			A.x -= this.long0;
			var g, I, t = Math.sin(A.y), i = Math.cos(A.y), B = Math.cos(A.x);
			switch (this.mode) {
				case 3:
					I = this.sinph0 * t + this.cosph0 * i * B;
					break;
				case 2:
					I = i * B;
					break;
				case 1:
					I = -t;
					break;
				case 0: I = t;
			}
			switch (g = (I = this.pn1 / (this.p - I)) * i * Math.sin(A.x), this.mode) {
				case 3:
					I *= this.cosph0 * t - this.sinph0 * i * B;
					break;
				case 2:
					I *= t;
					break;
				case 0:
					I *= -i * B;
					break;
				case 1: I *= i * B;
			}
			var C = I * this.cg + g * this.sg, e = 1 / (C * this.sw * this.h1 + this.cw);
			return g = (g * this.cg - I * this.sg) * this.cw * e, I = C * e, A.x = g * this.a, A.y = I * this.a, A;
		},
		inverse: function(A) {
			A.x /= this.a, A.y /= this.a;
			var g, I, t = {
				x: A.x,
				y: A.y
			}, i = 1 / (this.pn1 - A.y * this.sw);
			g = this.pn1 * A.x * i, I = this.pn1 * A.y * this.cw * i, A.x = g * this.cg + I * this.sg, A.y = I * this.cg - g * this.sg;
			var B = bQ(A.x, A.y);
			if (Math.abs(B) < 1e-10) t.x = 0, t.y = A.y;
			else {
				var C, e = 1 - B * B * this.pfact;
				switch (e = (this.p - Math.sqrt(e)) / (this.pn1 / B + B / this.pn1), C = Math.sqrt(1 - e * e), this.mode) {
					case 3:
						t.y = Math.asin(C * this.sinph0 + A.y * e * this.cosph0 / B), A.y = (C - this.sinph0 * Math.sin(t.y)) * B, A.x *= e * this.cosph0;
						break;
					case 2:
						t.y = Math.asin(A.y * e / B), A.y = C * B, A.x *= e;
						break;
					case 0:
						t.y = Math.asin(C), A.y = -A.y;
						break;
					case 1: t.y = -Math.asin(C);
				}
				t.x = Math.atan2(A.x, A.y);
			}
			return A.x = t.x + this.long0, A.y = t.y, A;
		},
		names: ["Tilted_Perspective", "tpers"]
	}, ba = {
		init: function() {
			if (this.flip_axis = "x" === this.sweep ? 1 : 0, this.h = Number(this.h), this.radius_g_1 = this.h / this.a, this.radius_g_1 <= 0 || this.radius_g_1 > 1e10) throw new Error();
			if (this.radius_g = 1 + this.radius_g_1, this.C = this.radius_g * this.radius_g - 1, 0 !== this.es) {
				var A = 1 - this.es, g = 1 / A;
				this.radius_p = Math.sqrt(A), this.radius_p2 = A, this.radius_p_inv2 = g, this.shape = "ellipse";
			} else this.radius_p = 1, this.radius_p2 = 1, this.radius_p_inv2 = 1, this.shape = "sphere";
			this.title || (this.title = "Geostationary Satellite View");
		},
		forward: function(A) {
			var g, I, t, i, B = A.x, C = A.y;
			if (B -= this.long0, "ellipse" === this.shape) {
				C = Math.atan(this.radius_p2 * Math.tan(C));
				var e = this.radius_p / bQ(this.radius_p * Math.cos(C), Math.sin(C));
				if (I = e * Math.cos(B) * Math.cos(C), t = e * Math.sin(B) * Math.cos(C), i = e * Math.sin(C), (this.radius_g - I) * I - t * t - i * i * this.radius_p_inv2 < 0) return A.x = NaN, A.y = NaN, A;
				g = this.radius_g - I, this.flip_axis ? (A.x = this.radius_g_1 * Math.atan(t / bQ(i, g)), A.y = this.radius_g_1 * Math.atan(i / g)) : (A.x = this.radius_g_1 * Math.atan(t / g), A.y = this.radius_g_1 * Math.atan(i / bQ(t, g)));
			} else "sphere" === this.shape && (g = Math.cos(C), I = Math.cos(B) * g, t = Math.sin(B) * g, i = Math.sin(C), g = this.radius_g - I, this.flip_axis ? (A.x = this.radius_g_1 * Math.atan(t / bQ(i, g)), A.y = this.radius_g_1 * Math.atan(i / g)) : (A.x = this.radius_g_1 * Math.atan(t / g), A.y = this.radius_g_1 * Math.atan(i / bQ(t, g))));
			return A.x = A.x * this.a, A.y = A.y * this.a, A;
		},
		inverse: function(A) {
			var g, I, t, i, B = -1, C = 0, e = 0;
			if (A.x = A.x / this.a, A.y = A.y / this.a, "ellipse" === this.shape) {
				this.flip_axis ? (e = Math.tan(A.y / this.radius_g_1), C = Math.tan(A.x / this.radius_g_1) * bQ(1, e)) : (C = Math.tan(A.x / this.radius_g_1), e = Math.tan(A.y / this.radius_g_1) * bQ(1, C));
				var Q = e / this.radius_p;
				if (g = C * C + Q * Q + B * B, (t = (I = 2 * this.radius_g * B) * I - 4 * g * this.C) < 0) return A.x = NaN, A.y = NaN, A;
				i = (-I - Math.sqrt(t)) / (2 * g), B = this.radius_g + i * B, C *= i, e *= i, A.x = Math.atan2(C, B), A.y = Math.atan(e * Math.cos(A.x) / B), A.y = Math.atan(this.radius_p_inv2 * Math.tan(A.y));
			} else if ("sphere" === this.shape) {
				if (this.flip_axis ? (e = Math.tan(A.y / this.radius_g_1), C = Math.tan(A.x / this.radius_g_1) * Math.sqrt(1 + e * e)) : (C = Math.tan(A.x / this.radius_g_1), e = Math.tan(A.y / this.radius_g_1) * Math.sqrt(1 + C * C)), g = C * C + e * e + B * B, (t = (I = 2 * this.radius_g * B) * I - 4 * g * this.C) < 0) return A.x = NaN, A.y = NaN, A;
				i = (-I - Math.sqrt(t)) / (2 * g), B = this.radius_g + i * B, C *= i, e *= i, A.x = Math.atan2(C, B), A.y = Math.atan(e * Math.cos(A.x) / B);
			}
			return A.x = A.x + this.long0, A;
		},
		names: [
			"Geostationary Satellite View",
			"Geostationary_Satellite",
			"geos"
		]
	}, _a = 1.340264, Ja = -.081106, Ha = 893e-6, xa = .003796, qa = Math.sqrt(3) / 2, va = {
		init: function() {
			this.es = 0, this.long0 = void 0 !== this.long0 ? this.long0 : 0, this.x0 = void 0 !== this.x0 ? this.x0 : 0, this.y0 = void 0 !== this.y0 ? this.y0 : 0;
		},
		forward: function(A) {
			var g = Fe(A.x - this.long0, this.over), I = A.y, t = Math.asin(qa * Math.sin(I)), i = t * t, B = i * i * i;
			return A.x = g * Math.cos(t) / (qa * (_a + 3 * Ja * i + B * (7 * Ha + 9 * xa * i))), A.y = t * (_a + Ja * i + B * (Ha + xa * i)), A.x = this.a * A.x + this.x0, A.y = this.a * A.y + this.y0, A;
		},
		inverse: function(A) {
			A.x = (A.x - this.x0) / this.a, A.y = (A.y - this.y0) / this.a;
			for (var g, I, t, i = A.y, B = 0; B < 12 && (i -= t = (i * (_a + Ja * (g = i * i) + (I = g * g * g) * (Ha + xa * g)) - A.y) / (_a + 3 * Ja * g + I * (7 * Ha + 9 * xa * g)), !(Math.abs(t) < 1e-9)); ++B);
			return I = (g = i * i) * g * g, A.x = qa * A.x * (_a + 3 * Ja * g + I * (7 * Ha + 9 * xa * g)) / Math.cos(i), A.y = Math.asin(Math.sin(i) / qa), A.x = Fe(A.x + this.long0, this.over), A;
		},
		names: [
			"eqearth",
			"Equal Earth",
			"Equal_Earth"
		]
	}, Oa = 1e-10;
	function Ta(A) {
		var g, I = Fe(A.x - (this.long0 || 0), this.over), t = A.y, i = this.am1 + this.m1 - pQ(t, B = Math.sin(t), g = Math.cos(t), this.en), B = g * I / (i * Math.sqrt(1 - this.es * B * B));
		return A.x = i * Math.sin(B), A.y = this.am1 - i * Math.cos(B), A.x = this.a * A.x + (this.x0 || 0), A.y = this.a * A.y + (this.y0 || 0), A;
	}
	function Pa(A) {
		A.x = (A.x - (this.x0 || 0)) / this.a, A.y = (A.y - (this.y0 || 0)) / this.a;
		var g, I, t = bQ(A.x, A.y = this.am1 - A.y), i = mQ(this.am1 + this.m1 - t, this.es, this.en);
		if ((g = Math.abs(i)) < OC) g = Math.sin(i), I = t * Math.atan2(A.x, A.y) * Math.sqrt(1 - this.es * g * g) / Math.cos(i);
		else {
			if (!(Math.abs(g - OC) <= Oa)) throw new Error();
			I = 0;
		}
		return A.x = Fe(I + (this.long0 || 0), this.over), A.y = ia(i), A;
	}
	function ja(A) {
		var g, I = Fe(A.x - (this.long0 || 0), this.over), t = A.y, i = this.cphi1 + this.phi1 - t;
		return Math.abs(i) > Oa ? (A.x = i * Math.sin(g = I * Math.cos(t) / i), A.y = this.cphi1 - i * Math.cos(g)) : A.x = A.y = 0, A.x = this.a * A.x + (this.x0 || 0), A.y = this.a * A.y + (this.y0 || 0), A;
	}
	function Za(A) {
		var g, I;
		A.x = (A.x - (this.x0 || 0)) / this.a, A.y = (A.y - (this.y0 || 0)) / this.a;
		var t = bQ(A.x, A.y = this.cphi1 - A.y);
		if (I = this.cphi1 + this.phi1 - t, Math.abs(I) > OC) throw new Error();
		return g = Math.abs(Math.abs(I) - OC) <= Oa ? 0 : t * Math.atan2(A.x, A.y) / Math.cos(I), A.x = Fe(g + (this.long0 || 0), this.over), A.y = ia(I), A;
	}
	var za = {
		init: function() {
			var A;
			if (this.phi1 = this.lat1, Math.abs(this.phi1) < Oa) throw new Error();
			this.es ? (this.en = LQ(this.es), this.m1 = pQ(this.phi1, this.am1 = Math.sin(this.phi1), A = Math.cos(this.phi1), this.en), this.am1 = A / (Math.sqrt(1 - this.es * this.am1 * this.am1) * this.am1), this.inverse = Pa, this.forward = Ta) : (Math.abs(this.phi1) + Oa >= OC ? this.cphi1 = 0 : this.cphi1 = 1 / Math.tan(this.phi1), this.inverse = Za, this.forward = ja);
		},
		names: ["bonne", "Bonne (Werner lat_1=90)"]
	};
	const Va = {
		OBLIQUE: {
			forward: function(A, g) {
				let { x: I, y: t } = g;
				I += A.long0;
				const i = Math.cos(I), B = Math.sin(t), C = Math.cos(t);
				g.x = Fe(Math.atan2(C * Math.sin(I), A.sphip * C * i + A.cphip * B) + A.lamp), g.y = Math.asin(A.sphip * B - A.cphip * C * i);
				const e = A.obliqueProjection.forward(g);
				return A.isIdentity && (e.x *= PC, e.y *= PC), e;
			},
			inverse: function(A, g) {
				A.isIdentity && (g.x *= TC, g.y *= TC);
				let { x: I, y: t } = A.obliqueProjection.inverse(g);
				if (I < Number.MAX_VALUE) {
					I -= A.lamp;
					const i = Math.cos(I), B = Math.sin(t), C = Math.cos(t);
					g.x = Math.atan2(C * Math.sin(I), A.sphip * C * i - A.cphip * B), g.y = Math.asin(A.sphip * B + A.cphip * C * i);
				}
				return g.x = Fe(g.x + A.long0), g;
			}
		},
		TRANSVERSE: {
			forward: function(A, g) {
				let { x: I, y: t } = g;
				I += A.long0;
				const i = Math.cos(t), B = Math.cos(I);
				g.x = Fe(Math.atan2(i * Math.sin(I), Math.sin(t)) + A.lamp), g.y = Math.asin(-1 * i * B);
				const C = A.obliqueProjection.forward(g);
				return A.isIdentity && (C.x *= PC, C.y *= PC), C;
			},
			inverse: function(A, g) {
				A.isIdentity && (g.x *= TC, g.y *= TC);
				let { x: I, y: t } = A.obliqueProjection.inverse(g);
				if (I < Number.MAX_VALUE) {
					const i = Math.cos(t);
					I -= A.lamp, g.x = Math.atan2(i * Math.sin(I), -1 * Math.sin(t)), g.y = Math.asin(i * Math.cos(I));
				}
				return g.x = Fe(g.x + A.long0), g;
			}
		}
	}, Wa = {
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
	var Xa = {
		init: function() {
			if (this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, this.long0 = this.long0 || 0, this.title = this.title || "General Oblique Transformation", this.isIdentity = Le.includes(this.o_proj), !this.o_proj) throw new Error("Missing parameter: o_proj");
			if ("ob_tran" === this.o_proj) throw new Error("Invalid value for o_proj: " + this.o_proj);
			const A = AQ(this.projStr.replace("+proj=ob_tran", "").replace("+o_proj=", "+proj=").trim());
			if (!A) throw new Error("Invalid parameter: o_proj. Unknown projection " + this.o_proj);
			let g;
			A.long0 = 0, this.obliqueProjection = A;
			const I = Object.keys(Wa), t = (A) => {
				if (void 0 === this[A]) return;
				const g = parseFloat(this[A]) * TC;
				if (isNaN(g)) throw new Error("Invalid value for " + A + ": " + this[A]);
				return g;
			};
			for (let C = 0; C < I.length; C++) {
				const A = I[C], i = Wa[A], B = Object.entries(i);
				if (B.some(([A]) => void 0 !== this[A])) {
					g = i;
					for (let A = 0; A < B.length; A++) {
						const [g, I] = B[A], i = t(g);
						if (void 0 === i) throw new Error("Missing parameter: " + g + ".");
						this[I] = i;
					}
					break;
				}
			}
			if (!g) throw new Error("No valid parameters provided for ob_tran projection.");
			const { lamp: i, phip: B } = function(A, g) {
				let I, t;
				if (g === Wa.ROTATE) {
					let g = A.oLongC, i = A.oLatC, B = A.oAlpha;
					if (Math.abs(Math.abs(i) - OC) <= 1e-10) throw new Error("Invalid value for o_lat_c: " + A.o_lat_c + " should be < 90°");
					t = g + Math.atan2(-1 * Math.cos(B), -1 * Math.sin(B) * Math.sin(i)), I = Math.asin(Math.cos(i) * Math.sin(B));
				} else if (g === Wa.NEW_POLE) t = A.oLongP, I = A.oLatP;
				else {
					let g = A.oLong1, i = A.oLat1, B = A.oLong2, C = A.oLat2, e = Math.abs(i);
					if (Math.abs(i) > OC - 1e-10) throw new Error("Invalid value for o_lat_1: " + A.o_lat_1 + " should be < 90°");
					if (Math.abs(C) > OC - 1e-10) throw new Error("Invalid value for o_lat_2: " + A.o_lat_2 + " should be < 90°");
					if (Math.abs(i - C) < 1e-10) throw new Error("Invalid value for o_lat_1 and o_lat_2: o_lat_1 should be different from o_lat_2");
					if (e < 1e-10) throw new Error("Invalid value for o_lat_1: o_lat_1 should be different from zero");
					t = Math.atan2(Math.cos(i) * Math.sin(C) * Math.cos(g) - Math.sin(i) * Math.cos(C) * Math.cos(B), Math.sin(i) * Math.cos(C) * Math.sin(B) - Math.cos(i) * Math.sin(C) * Math.sin(g)), I = Math.atan(-1 * Math.cos(t - g) / Math.tan(i));
				}
				return {
					lamp: t,
					phip: I
				};
			}(this, g);
			this.lamp = i, Math.abs(B) > 1e-10 ? (this.cphip = Math.cos(B), this.sphip = Math.sin(B), this.projectionType = Va.OBLIQUE) : this.projectionType = Va.TRANSVERSE;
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
	const $a = Object.assign(function(A, g, I) {
		var t, i, B, C = !1;
		return void 0 === g ? (i = rQ(A), t = EQ, C = !0) : (void 0 !== g.x || Array.isArray(g)) && (I = g, i = rQ(A), t = EQ, C = !0), t || (t = rQ(A)), i || (i = rQ(g)), I ? oQ(t, i, I) : (B = {
			forward: function(A, g) {
				return oQ(t, i, A, g);
			},
			inverse: function(A, g) {
				return oQ(i, t, A, g);
			}
		}, C && (B.oProj = i), B);
	}, {
		defaultDatum: "WGS84",
		Proj: AQ,
		WGS84: new AQ("WGS84"),
		Point: FQ,
		toPoint: QQ,
		defs: Se,
		nadgrid: function(A, g, I) {
			return g instanceof ArrayBuffer ? function(A, g, I) {
				var t = !0;
				void 0 !== I && !1 === I.includeErrorFields && (t = !1);
				var i = new DataView(g), B = function(A) {
					var g = A.getInt32(8, !1);
					return 11 !== g && (11 !== (g = A.getInt32(8, !0)) && console.warn("Failed to detect nadgrid endian-ness, defaulting to little-endian"), !0);
				}(i), C = function(A, g) {
					return {
						nFields: A.getInt32(8, g),
						nSubgridFields: A.getInt32(24, g),
						nSubgrids: A.getInt32(40, g),
						shiftType: ze(A, 56, 64).trim(),
						fromSemiMajorAxis: A.getFloat64(120, g),
						fromSemiMinorAxis: A.getFloat64(136, g),
						toSemiMajorAxis: A.getFloat64(152, g),
						toSemiMinorAxis: A.getFloat64(168, g)
					};
				}(i, B), e = {
					header: C,
					subgrids: Ve(i, C, B, t)
				};
				return Oe[A] = e, e;
			}(A, g, I) : { ready: Te(A, g) };
		},
		transform: sQ,
		mgrs: DQ,
		version: "__VERSION__"
	});
	(function(A) {
		A.Proj.projections.add(YQ), A.Proj.projections.add(HQ), A.Proj.projections.add(xQ), A.Proj.projections.add(OQ), A.Proj.projections.add(PQ), A.Proj.projections.add(jQ), A.Proj.projections.add(zQ), A.Proj.projections.add(VQ), A.Proj.projections.add(WQ), A.Proj.projections.add(Ca), A.Proj.projections.add(Qa), A.Proj.projections.add(sa), A.Proj.projections.add(Ea), A.Proj.projections.add(oa), A.Proj.projections.add(ra), A.Proj.projections.add(na), A.Proj.projections.add(ha), A.Proj.projections.add(la), A.Proj.projections.add(ca), A.Proj.projections.add(wa), A.Proj.projections.add(Da), A.Proj.projections.add(da), A.Proj.projections.add(ya), A.Proj.projections.add(fa), A.Proj.projections.add(Ga), A.Proj.projections.add(pa), A.Proj.projections.add(ma), A.Proj.projections.add(Ka), A.Proj.projections.add(ba), A.Proj.projections.add(va), A.Proj.projections.add(za), A.Proj.projections.add(Xa);
	})($a);
	const As = 20037508.342789244;
	function gs({ z: A, x: g, y: I, tamanho: t, paraUtm: i, passo: B = 16 }) {
		const { x0: C, y0: e, lado: Q } = function(A, g, I) {
			const t = 2 * As / 2 ** A;
			return {
				x0: g * t - 20037508.342789244,
				y0: As - I * t,
				lado: t
			};
		}(A, g, I), a = Q / t, s = Math.ceil(t / B) + 1, E = new Float64Array(s * s), o = new Float64Array(s * s);
		for (let h = 0; h < s; h += 1) for (let A = 0; A < s; A += 1) {
			const [g, I] = i(C + Math.min(A * B, t) * a, e - Math.min(h * B, t) * a);
			E[h * s + A] = g, o[h * s + A] = I;
		}
		const r = Math.floor(s / 2) * s + Math.floor(s / 2);
		let n = Math.hypot(E[r + 1] - E[r], o[r + 1] - o[r]) / B;
		return Number.isFinite(n) || (n = function(A, g, I, t) {
			for (let i = 0; i < I; i += 1) for (let B = 0; B + 1 < I; B += 1) {
				const C = i * I + B, e = Math.hypot(A[C + 1] - A[C], g[C + 1] - g[C]);
				if (Number.isFinite(e)) return e / t;
			}
			return NaN;
		}(E, o, s, B)), {
			nos: s,
			passo: B,
			tamanho: t,
			leste: E,
			norte: o,
			pixelEmMetros: n
		};
	}
	function Is(A, g, I, t = [0, 0]) {
		const { nos: i, passo: B, leste: C, norte: e } = A, Q = Math.min(i - 2, I / B | 0), a = Math.min(i - 2, g / B | 0), s = (I + .5 - Q * B) / B, E = (g + .5 - a * B) / B, o = Q * i + a;
		return t[0] = (C[o] * (1 - E) + C[o + 1] * E) * (1 - s) + (C[o + i] * (1 - E) + C[o + i + 1] * E) * s, t[1] = (e[o] * (1 - E) + e[o + 1] * E) * (1 - s) + (e[o + i] * (1 - E) + e[o + i + 1] * E) * s, t;
	}
	function ts(A, g, I, t, i, B = t) {
		const C = (A - I.origemX) / I.resolucao, e = (I.origemY - g) / I.resolucao;
		if (!(C >= 0 && e >= 0 && C < I.largura && e < I.altura)) return -1;
		const Q = Math.floor(C / t) - i.x0, a = Math.floor(e / B) - i.y0, s = i.x1 - i.x0;
		return Q < 0 || a < 0 || Q >= s || a >= i.y1 - i.y0 ? -1 : a * s + Q;
	}
	const is = 20037508.342789244, Bs = Object.freeze([30, 46]), Cs = 110574, es = 111320;
	function Qs(A, g) {
		let I = 0, t = A.length - 1;
		if (!(g > A[0])) return 0;
		if (g >= A[t]) return t - 1;
		for (; t - I > 1;) {
			const i = I + t >> 1;
			A[i] <= g ? I = i : t = i;
		}
		return I;
	}
	function as(A, { alturaBaixa: g = !0, incidencia: I } = {}) {
		const t = [];
		for (let i = 0; i + 5 < A.length; i += 6) {
			const g = {
				c: A[i],
				r: A[i + 1],
				lon: A[i + 3],
				lat: A[i + 4],
				h: Number.isFinite(A[i + 5]) ? A[i + 5] : 0
			};
			[
				g.c,
				g.r,
				g.lon,
				g.lat
			].every(Number.isFinite) && t.push(g);
		}
		return g ? function(A, g = Bs) {
			const I = [...new Set(A.map((A) => A.c))].sort((A, g) => A - g), t = [...new Set(A.map((A) => A.r))].sort((A, g) => A - g), i = new Map(A.map((A) => [`${A.c},${A.r}`, A])), B = (A, g) => A >= 0 && g >= 0 && A < I.length && g < t.length ? i.get(`${I[A]},${t[g]}`) : void 0, C = function(A, g = 1) {
				if (function(A) {
					const g = (A) => Array.isArray(A) && A.length >= 2 && A.every((g, I) => Number.isFinite(g) && (0 === I || g > A[I - 1]));
					return Boolean(A) && g(A.linhas) && g(A.colunas) && Array.isArray(A.graus) && A.graus.length === A.linhas.length * A.colunas.length && A.graus.every((A) => Number.isFinite(A) && A > 0 && A < 90);
				}(A)) {
					const { linhas: g, colunas: I, graus: t } = A, i = I.length;
					return (A, B) => {
						const C = Qs(I, A), e = Qs(g, B), Q = Math.min(1, Math.max(0, (A - I[C]) / (I[C + 1] - I[C]))), a = Math.min(1, Math.max(0, (B - g[e]) / (g[e + 1] - g[e]))), s = e * i + C;
						return (t[s] * (1 - Q) + t[s + 1] * Q) * (1 - a) + (t[s + i] * (1 - Q) + t[s + i + 1] * Q) * a;
					};
				}
				const I = Array.isArray(A) && 2 === A.length && A.every(Number.isFinite) ? A : Bs, t = g > 0 ? g : 1;
				return (A) => I[0] + (I[1] - I[0]) * A / t;
			}(g, I[I.length - 1] || 1);
			return A.map((A) => {
				const g = I.indexOf(A.c), i = t.indexOf(A.r);
				let e = A.h;
				for (let I = -1; I <= 1; I += 1) for (let A = -1; A <= 1; A += 1) {
					const t = B(g + A, i + I);
					t && t.h < e && (e = t.h);
				}
				const Q = A.h - e;
				if (!(Q > 0)) return { ...A };
				const a = B(g - 1, i) ?? A, s = B(g + 1, i) ?? A, E = Math.cos(A.lat * Math.PI / 180), o = (a.lon - s.lon) * es * E, r = (a.lat - s.lat) * Cs, n = Math.hypot(o, r);
				if (!(n > 0)) return { ...A };
				const h = C(A.c, A.r) * Math.PI / 180, l = Q / Math.tan(h);
				return {
					...A,
					lon: A.lon + l * o / n / (es * E),
					lat: A.lat + l * r / n / Cs,
					h: e
				};
			});
		}(t, I ?? Bs) : t;
	}
	function ss(A, g, I, t) {
		const [i, B, C] = I.v, e = ((B.lat - C.lat) * (A - C.lon) + (C.lon - B.lon) * (g - C.lat)) / I.d, Q = ((C.lat - i.lat) * (A - C.lon) + (i.lon - C.lon) * (g - C.lat)) / I.d;
		return t[0] = e, t[1] = Q, t[2] = 1 - e - Q, t;
	}
	function Es(A, g) {
		const I = function(A, { margem: g = 1, alturaBaixa: I = !0, incidencia: t } = {}) {
			const i = function(A) {
				const g = [...new Set(A.map((A) => A.c))].sort((A, g) => A - g), I = [...new Set(A.map((A) => A.r))].sort((A, g) => A - g), t = new Map(A.map((A) => [`${A.c},${A.r}`, A])), i = [];
				for (let B = 0; B + 1 < I.length; B += 1) for (let A = 0; A + 1 < g.length; A += 1) {
					const C = t.get(`${g[A]},${I[B]}`), e = t.get(`${g[A + 1]},${I[B]}`), Q = t.get(`${g[A]},${I[B + 1]}`), a = t.get(`${g[A + 1]},${I[B + 1]}`);
					if (C && e && Q && a) for (const A of [[
						C,
						e,
						a
					], [
						C,
						a,
						Q
					]]) {
						const [g, I, t] = A, B = (I.lat - t.lat) * (g.lon - t.lon) + (t.lon - I.lon) * (g.lat - t.lat);
						if (!(Math.abs(B) > 0)) continue;
						const C = A.map((A) => A.lon), e = A.map((A) => A.lat);
						i.push({
							v: A,
							d: B,
							x0: Math.min(...C),
							x1: Math.max(...C),
							y0: Math.min(...e),
							y1: Math.max(...e)
						});
					}
				}
				return i;
			}(as(A, {
				alturaBaixa: I,
				incidencia: t
			}));
			if (0 === i.length) return null;
			let B = i[0];
			const C = [
				0,
				0,
				0
			], e = (A, g) => {
				const [I, t, i] = A.v;
				return g[0] = C[0] * I.c + C[1] * t.c + C[2] * i.c, g[1] = C[0] * I.r + C[1] * t.r + C[2] * i.r, g;
			}, Q = (A, g, I) => !(g < A.x0 || g > A.x1 || I < A.y0 || I > A.y1) && (ss(g, I, A, C), C[0] >= -1e-9 && C[1] >= -1e-9 && C[2] >= -1e-9);
			return (A, I, t = [0, 0]) => {
				if (!Number.isFinite(A) || !Number.isFinite(I)) return t[0] = NaN, t[1] = NaN, t;
				if (Q(B, A, I)) return e(B, t);
				for (const g of i) if (Q(g, A, I)) return B = g, e(g, t);
				let a = null, s = -1 / 0;
				for (const g of i) {
					ss(A, I, g, C);
					const t = Math.min(C[0], C[1], C[2]);
					t > s && (s = t, a = g);
				}
				return s < -g ? (t[0] = NaN, t[1] = NaN, t) : (ss(A, I, a, C), e(a, t));
			};
		}(A, g);
		if (!I) return null;
		const t = [0, 0];
		return (A, g) => {
			const [i, B] = function(A, g) {
				return [A / is * 180, 180 * Math.atan(Math.sinh(Math.PI * g / is)) / Math.PI];
			}(A, g);
			return I(i, B, t), [t[0], -t[1]];
		};
	}
	const os = (A, g) => ({
		origemX: 0,
		origemY: 0,
		resolucao: 1,
		largura: A,
		altura: g
	}), rs = /* @__PURE__ */ new Map(), ns = (A) => A >= 400 && A <= 499 && 429 !== A;
	function hs() {
		const A = /* @__PURE__ */ new Error("O pedido do tile foi cancelado.");
		return A.name = "AbortError", A;
	}
	const ls = {
		criarBitmap: (A, g) => createImageBitmap(new ImageData(A, g, g)),
		postar: (A, g) => globalThis.postMessage(A, g || []),
		esperar: function(A, g) {
			return new Promise((I, t) => {
				if (g?.aborted) return void t(hs());
				const i = setTimeout(() => {
					g?.removeEventListener?.("abort", B), I();
				}, A);
				function B() {
					clearTimeout(i), t(hs());
				}
				g?.addEventListener?.("abort", B, { once: !0 });
			});
		},
		aleatorio: Math.random,
		agora: () => performance.now(),
		disjuntor: Object.freeze({
			falhas: 4,
			abertoMs: 1e4,
			tetoMs: 6e4
		}),
		agendar: (A, g) => setTimeout(A, g),
		desagendar: (A) => clearTimeout(A),
		blocoDeLeitura: 65536,
		calcularRealce: function(A, [g, I] = yC) {
			const t = [], i = [];
			for (const B of A) {
				let A = 0;
				for (const g of B) for (let I = 0; I < g.length; I += 1) g[I] > 0 && (A += 1);
				if (0 === A) throw new Error("A cena não tem valor para o realce da cor.");
				const C = new Float64Array(A);
				let e = 0;
				for (const g of B) for (let A = 0; A < g.length; A += 1) g[A] > 0 && (C[e++] = g[A]);
				C.sort();
				const Q = C[Math.floor(g * (A - 1))], a = C[Math.ceil(I * (A - 1))];
				t.push(Q), i.push(a > Q ? a : Q + 1);
			}
			return {
				lo: t,
				hi: i
			};
		},
		blocosNoCache: 128
	}, cs = /* @__PURE__ */ new Map(), ws = /* @__PURE__ */ new Map(), Ds = {
		pagina: !0,
		hosts: null
	};
	function ds(A) {
		if (A.seguidas < ls.disjuntor.falhas) return !1;
		if (ls.agora() < A.abertoAte || A.sondando) throw function() {
			const A = /* @__PURE__ */ new Error("O provedor das imagens não está respondendo; nova tentativa em alguns segundos.");
			return A.name = "DisjuntorAberto", A;
		}();
		return A.sondando = !0, !0;
	}
	function ys(A, g, I) {
		I && (A.ultimo = I);
		const t = A.seguidas >= ls.disjuntor.falhas;
		A.seguidas += 1, g && (A.sondando = !1), (g || !t && A.seguidas >= ls.disjuntor.falhas) && function(A) {
			const g = (I = A.aberturas, Math.min(ls.disjuntor.abertoMs * 2 ** I, ls.disjuntor.tetoMs ?? 6e4));
			var I;
			A.aberturas += 1, A.abertoAte = ls.agora() + g, A.relogio && ls.desagendar(A.relogio), A.adiada = !1, A.relogio = ls.agendar(() => {
				A.relogio = null, us(A);
			}, g);
		}(A);
	}
	const fs = (A) => Ds.pagina && (null === Ds.hosts || Ds.hosts.has(A));
	function Ss(A) {
		A.sondando = !1, A.seguidas >= ls.disjuntor.falhas && !A.relogio && (A.relogio = ls.agendar(() => {
			A.relogio = null, us(A);
		}, 0));
	}
	async function us(A) {
		if (A.seguidas < ls.disjuntor.falhas || !A.ultimo || A.sondando) return;
		if (!fs(A.host)) return void (A.adiada = !0);
		A.adiada = !1, A.sondando = !0;
		const g = /bytes=(\d+)-(\d+)/.exec(A.ultimo.headers?.Range ?? A.ultimo.headers?.range ?? ""), I = g ? Number(g[1]) : 0, t = g ? Math.min(Number(g[2]), I + ls.blocoDeLeitura - 1) : ls.blocoDeLeitura - 1;
		let i = null;
		try {
			i = await ms(A.ultimo.url, { headers: { Range: `bytes=${I}-${t}` } }, A.ultimo.credencial?.()), i.body?.cancel?.().catch?.(() => {});
		} catch {
			i = null;
		}
		A.seguidas < ls.disjuntor.falhas ? A.sondando = !1 : i && "opaqueredirect" !== i.type && !_s(i.status) ? Gs(A) : ys(A, !0);
	}
	function Gs(A) {
		const g = A.seguidas >= ls.disjuntor.falhas;
		A.seguidas = 0, A.abertoAte = 0, A.sondando = !1, A.aberturas = 0, A.adiada = !1, A.relogio && ls.desagendar(A.relogio), A.relogio = null, g && ls.postar({
			tipo: "disjuntorFechado",
			host: A.host
		});
	}
	function Ns(A) {
		const g = ls.agora();
		let I = 0;
		for (const t of A) {
			const A = ws.get(t);
			A && A.ate > g && (I = Math.max(I, A.n));
		}
		return I;
	}
	function ks(A) {
		const g = ls.agora();
		for (const I of A) {
			const A = ws.get(I);
			ws.set(I, {
				n: (A && A.ate > g ? A.n : 0) + 1,
				ate: g + 3e3
			});
		}
		if (ws.size > 4096) for (const [I, t] of ws) t.ate <= g && ws.delete(I);
	}
	const Fs = (A) => {
		for (const g of A) ws.delete(g);
	};
	function Ms(A) {
		const g = ls.agora() + 3e3;
		for (const I of A) ws.set(I, {
			n: 3,
			ate: g
		});
	}
	let Rs = null, Us = 0;
	const Ls = Object.freeze({
		cache: "no-store",
		credentials: "omit",
		redirect: "manual"
	});
	let ps = Object.freeze({
		referrerPolicy: "no-referrer",
		...Ls
	});
	function ms(A, g, I) {
		return I ? fetch(I.url, {
			...ps,
			credentials: "same-origin",
			...g,
			headers: {
				...g.headers,
				...I.headers
			}
		}) : fetch(A, {
			...ps,
			...g
		});
	}
	const Ys = /* @__PURE__ */ new Map(), Ks = /* @__PURE__ */ new Map();
	function bs(A, g) {
		return {
			get ok() {
				return A.ok;
			},
			get status() {
				return A.status;
			},
			getHeader: (g) => A.headers.get(g) || void 0,
			async getData() {
				const I = await A.arrayBuffer();
				return g(I.byteLength), I;
			}
		};
	}
	const _s = (A) => 429 === A || A >= 500 && A <= 599, Js = (A) => 250 * 2 ** A * (.5 + ls.aleatorio());
	var Hs = class extends iC {
		constructor(A, g, I, t) {
			super(A), this.credencial = t, this.aoPedir = g, this.aoLer = I;
		}
		async request({ headers: A, signal: g } = {}) {
			const I = ((A) => {
				let g = cs.get(A);
				return g || (g = {
					host: A,
					seguidas: 0,
					abertoAte: 0,
					sondando: !1,
					aberturas: 0,
					relogio: null,
					adiada: !1,
					ultimo: null
				}, cs.set(A, g)), g;
			})(new URL(this.url).host), t = function(A, g) {
				const I = /bytes=(\d+)-(\d+)/.exec(g?.Range ?? g?.range ?? "");
				if (!I) return [`${A}#*`];
				const t = ls.blocoDeLeitura, i = [];
				for (let B = Math.floor(Number(I[1]) / t); B <= Math.floor(Number(I[2]) / t); B += 1) i.push(`${A}#${B}`);
				return i;
			}(this.url, A);
			let i = null;
			for (;;) {
				if (g?.aborted) throw hs();
				const C = Ns(t);
				if (C >= 3) throw i ?? /* @__PURE__ */ new Error("A leitura da faixa esgotou as tentativas.");
				const e = ds(I);
				let Q;
				this.aoPedir();
				try {
					Q = await ms(this.url, {
						headers: A,
						signal: g
					}, this.credencial?.());
				} catch (B) {
					if ("AbortError" === B?.name || g?.aborted) throw e && Ss(I), B;
					if (ks(t), ys(I, e, {
						url: this.url,
						headers: A,
						credencial: this.credencial
					}), i = B, C + 1 >= 3) throw B;
					await ls.esperar(Js(C), g);
					continue;
				}
				if ("opaqueredirect" === Q.type) return e && Ss(I), Ms(t), bs(Q, this.aoLer);
				if (!_s(Q.status)) return Gs(I), Q.ok ? (Fs(t), rs.delete(this.url)) : (Ms(t), ns(Q.status) && rs.set(this.url, Q.status)), bs(Q, this.aoLer);
				if (ks(t), ys(I, e, {
					url: this.url,
					headers: A,
					credencial: this.credencial
				}), C + 1 >= 3) return bs(Q, this.aoLer);
				i = /* @__PURE__ */ new Error(`Error fetching data (${Q.status}).`), await ls.esperar(Js(C), g);
			}
		}
	};
	async function xs(A, g, I, t) {
		const B = await async function(A, g = {}, I) {
			return hC.fromSource(function(A, { headers: g = {}, maxRanges: I = 0, allowFullFile: t = !1, ...i } = {}) {
				return function(A, { blockSize: g, cacheSize: I }) {
					return void 0 === g ? A : new tC(A, {
						blockSize: g,
						cacheSize: I
					});
				}(new BC(A, {
					headers: g,
					maxRanges: I,
					allowFullFile: t
				}), i);
			}(A, g), void 0, I);
		}(new Hs(A, () => {
			g.pedidos += 1;
		}, (A) => {
			g.bytes += A, function(A) {
				ls.postar({
					tipo: "leitura",
					id: A.id,
					pedidos: A.pedidos,
					bytes: A.bytes
				});
			}(g);
		}, () => g.credencial?.url === A ? g.credencial.pedido : null), {
			blockSize: ls.blocoDeLeitura,
			cacheSize: ls.blocosNoCache
		}), C = await B.getImageCount(), e = await B.getImage(0), Q = e.getWidth(), a = [], s = [];
		for (let n = 0; n < C; n += 1) {
			const A = 0 === n ? e : await B.getImage(n), g = A.fileDirectory;
			4 & (g.hasTag?.("NewSubfileType") ? g.getValue("NewSubfileType") : 0) ? s.push(A) : a.push({
				img: A,
				fator: Q / A.getWidth(),
				fatorY: e.getHeight() / A.getHeight()
			});
		}
		for (const n of a) n.mascara = s.find((A) => A.getWidth() === n.img.getWidth() && A.getHeight() === n.img.getHeight()) ?? null;
		if ("gcp" === I) {
			const A = e.fileDirectory, g = A.hasTag?.("ModelTiepoint") ? await A.loadValue("ModelTiepoint") : null, I = g ? Es(g, { incidencia: t }) : null;
			if (!I) throw new Error("O arquivo do radar não tem os pontos de controle.");
			return {
				niveis: a,
				grade: os(Q, e.getHeight()),
				paraPixel: I
			};
		}
		const [E, o] = e.getOrigin(), [r] = e.getResolution();
		return {
			niveis: a,
			grade: {
				origemX: E,
				origemY: o,
				resolucao: r,
				largura: Q,
				altura: e.getHeight()
			}
		};
	}
	function qs(A, g, I, t) {
		const i = A.arquivos;
		let B = i.get(g);
		return B || (B = xs(g, A, I, t), i.set(g, B), B.catch(() => {
			i.get(g) === B && i.delete(g);
		})), B;
	}
	function vs(A) {
		let g = 0;
		for (let I = 1; I < A.length; I += 1) A[I].fator > A[g].fator && (g = I);
		return g;
	}
	async function Os(A) {
		const g = await Promise.allSettled(A), I = g.find((A) => "rejected" === A.status);
		if (I) throw I.reason;
		return g.map((A) => A.value);
	}
	function Ts(A, g) {
		return g.aborted ? Promise.reject(hs()) : new Promise((I, t) => {
			const i = () => t(hs());
			g.addEventListener("abort", i, { once: !0 }), A.then(I, t).finally(() => g.removeEventListener("abort", i));
		});
	}
	async function Ps(A, g, I, t, i, B) {
		const C = "gcp" === g.posicao;
		let e = null;
		if (!C && (e = A.transformacoes.get(g.epsg), void 0 === e && (e = 3857 === (Q = g.epsg) ? (A, g) => [A, g] : function(A) {
			const g = Math.floor(A / 100), I = A % 100;
			if (326 !== g && 327 !== g || I < 1 || I > 60) return null;
			const t = $a("EPSG:3857", `+proj=utm +zone=${I} ${327 === g ? "+south " : ""}+datum=WGS84 +units=m +no_defs`);
			return (A, g) => t.forward([A, g]);
		}(Q), A.transformacoes.set(g.epsg, e)), !e)) throw new Error(`Sistema de referência não suportado: EPSG ${g.epsg}.`);
		var Q;
		const a = I.bandas.map((A) => g.bandas?.[A]);
		if (a.some((A) => "string" != typeof A)) throw new Error("O item não tem as bandas da vista.");
		const s = {
			z: t.z,
			x: t.x,
			y: t.y,
			tamanho: i
		};
		let E = C ? null : gs({
			...s,
			paraUtm: e
		});
		const o = a.map((I) => qs(A, I, g.posicao, g.incidencia)), r = await Ts(Os(o), B);
		C && (E = gs({
			...s,
			paraUtm: r[0].paraPixel
		}));
		const n = [], h = [], l = r.map((A) => {
			const I = Number.isFinite(E.pixelEmMetros) ? function(A, g, I, t) {
				const i = I / g * t * 1.001;
				let B = 0;
				for (let C = 1; C < A.length; C += 1) A[C].fator < A[B].fator && (B = C);
				for (let C = 0; C < A.length; C += 1) A[C].fator <= i && A[C].fator > A[B].fator && (B = C);
				return B;
			}(A.niveis, A.grade.resolucao, E.pixelEmMetros, t.lod) : vs(A.niveis), { fator: i, img: B, mascara: C } = A.niveis[I], e = g.amostras ? A.niveis[I].fatorY : i, Q = function(A, g, I, t = I) {
				const { leste: i, norte: B } = A;
				let C = 1 / 0, e = -1 / 0, Q = 1 / 0, a = -1 / 0;
				for (let w = 0; w < i.length; w += 1) Number.isFinite(i[w]) && Number.isFinite(B[w]) && (i[w] < C && (C = i[w]), i[w] > e && (e = i[w]), B[w] < Q && (Q = B[w]), B[w] > a && (a = B[w]));
				if (C === 1 / 0) return null;
				const s = g.resolucao * I, E = g.resolucao * t, o = Math.round(g.largura / I), r = Math.round(g.altura / t), n = Math.max(0, Math.floor((C - g.origemX) / s) - 1), h = Math.min(o, Math.ceil((e - g.origemX) / s) + 1), l = Math.max(0, Math.floor((g.origemY - a) / E) - 1), c = Math.min(r, Math.ceil((g.origemY - Q) / E) + 1);
				return h <= n || c <= l ? null : {
					x0: n,
					y0: l,
					x1: h,
					y1: c
				};
			}(E, A.grade, i, e);
			return Q ? {
				aberto: A,
				fator: i,
				fatorY: e,
				img: B,
				mascara: C,
				janela: Q
			} : null;
		});
		if (l.some((A) => null === A)) return null;
		const c = (A, { x0: g, y0: I, x1: t, y1: i }, C) => {
			const e = {
				window: [
					g,
					I,
					t,
					i
				],
				samples: [C],
				signal: B
			};
			return Rs && (e.pool = Rs), A.readRasters(e).then((A) => A[0]);
		}, w = l.map(({ aberto: A, fator: t, fatorY: i, img: B, janela: C }, e) => {
			const Q = A.grade, a = `${Q.origemX}|${Q.origemY}|${Q.resolucao}|${t}|${C.x0}|${C.y0}|${C.x1}|${C.y1}`;
			let s = n.findIndex((A) => A.chave === a);
			return s < 0 && (s = n.length, n.push({
				chave: a,
				grade: Q,
				fator: t,
				fatorY: i,
				janela: C
			})), h.push(s), c(B, C, g.amostras?.[I.bandas[e]] ?? 0);
		}), D = !0 === g.mascara && Boolean(l[0].mascara);
		let d;
		D && w.push(c(l[0].mascara, l[0].janela, 0));
		try {
			d = await Os(w);
		} catch (f) {
			throw "AbortError" === f?.name || B.aborted || js(A, a, o), f;
		}
		if (B.aborted) throw hs();
		const y = D ? d.pop() : null;
		return {
			malha: E,
			grupos: n,
			grupoDaBanda: h,
			dados: d,
			mascara: y
		};
	}
	function js(A, g, I) {
		g.forEach((g, t) => {
			A.arquivos.get(g) === I[t] && A.arquivos.delete(g);
		});
	}
	function Zs({ malha: A, grupos: g, grupoDaBanda: I, dados: t, mascara: i }, B, C, e) {
		const Q = t.length, a = new Array(Q).fill(0), s = new Int32Array(g.length), E = [0, 0], o = g[I[0]]?.grade, r = Boolean(B.pedeOPixel && o);
		let n = !1;
		for (let h = 0; h < C; h += 1) for (let l = 0; l < C; l += 1) {
			const c = 4 * (h * C + l);
			if (0 !== e[c + 3]) continue;
			Is(A, l, h, E);
			let w = !1;
			for (let A = 0; A < g.length; A += 1) {
				const I = ts(E[0], E[1], g[A].grade, g[A].fator, g[A].janela, g[A].fatorY);
				if (I < 0) {
					w = !0;
					break;
				}
				s[A] = I;
			}
			if (!(w || i && 0 === i[s[I[0]]])) {
				for (let A = 0; A < Q; A += 1) a[A] = t[A][s[I[A]]];
				(r ? B.pintar(a, e, c, (E[0] - o.origemX) / o.resolucao, (o.origemY - E[1]) / o.resolucao) : B.pintar(a, e, c)) && (n = !0);
			}
		}
		return n;
	}
	const zs = Object.freeze({
		calibracao: "O item do radar não tem a calibração.",
		cruzada: "O item do radar não tem a polarização cruzada, ou a calibração e o ruído dela.",
		hospedada: "A imagem não declara a banda, a codificação ou o realce que a vista pede."
	});
	async function Vs(A, g) {
		const I = Ys.get(A.id);
		if (!I) throw new Error(`Cena não registrada no motor: ${A.id}.`);
		const t = HC(A.vista);
		if (!t) throw new Error(`Vista desconhecida: ${A.vista}.`);
		const i = A.tamanho * A.escala, B = function(A, g, I) {
			const t = 2 ** A, i = (A) => A / t * 360 - 180, B = (A) => 180 * Math.atan(Math.sinh(Math.PI * (1 - 2 * A / t))) / Math.PI;
			return [
				i(g),
				B(I + 1),
				i(g + 1),
				B(I)
			];
		}(A.z, A.x, A.y), C = I.def.itens.filter((A) => {
			return !Array.isArray(A.caixa) || (g = A.caixa, I = B, g[0] < I[2] && I[0] < g[2] && g[1] < I[3] && I[1] < g[3]);
			var g, I;
		});
		if (0 === C.length) return { vazio: !0 };
		if (g.aborted) throw hs();
		const e = "realce" === t.parametro ? function(A, g) {
			const I = g.join(",");
			let t = A.realces.get(I);
			return t && void 0 !== t.validoAte && ls.agora() >= t.validoAte && (A.realces.delete(I), t = void 0), t || (t = (async () => {
				const i = g.map(() => []), B = [], C = await Promise.allSettled(A.def.itens.flatMap((I) => g.map(async (g, t) => {
					const C = I.bandas?.[g];
					if (B.push(C), "string" != typeof C) return;
					const e = qs(A, C, I.posicao);
					try {
						i[t].push(...await async function(A) {
							const { img: g } = A.niveis[vs(A.niveis)], I = g.getWidth(), t = g.getHeight(), i = (A) => {
								const I = {
									window: A,
									samples: [0]
								};
								return Rs && (I.pool = Rs), g.readRasters(I).then((A) => A[0]);
							};
							if (I * t <= 1048576) return [await i([
								0,
								0,
								I,
								t
							])];
							const B = [], C = Math.min(64, I), e = Math.min(64, t);
							for (let Q = 0; Q < 4; Q += 1) for (let A = 0; A < 4; A += 1) {
								const g = Math.min(I - C, Math.max(0, Math.floor((A + .5) / 4 * I - C / 2))), i = Math.min(t - e, Math.max(0, Math.floor((Q + .5) / 4 * t - e / 2)));
								B.push([
									g,
									i,
									g + C,
									i + e
								]);
							}
							return Os(B.map(i));
						}(await e));
					} catch (Q) {
						throw js(A, [C], [e]), Q;
					}
				}))), e = ls.calcularRealce(i), Q = C.flatMap((A, g) => "rejected" === A.status ? [B[g]] : []);
				return Q.length > 0 && !Q.every((A) => rs.has(A)) && A.realces.get(I) === t && (t.validoAte = ls.agora() + 3e4), e;
			})(), A.realces.set(I, t), t.catch(() => {
				A.realces.get(I) === t && A.realces.delete(I);
			})), t;
		}(I, t.bandas) : null;
		e?.catch(() => {});
		const Q = C.map((g) => {
			if ("calibracao" === t.parametro) return HC(A.vista, { k: g.calibracao?.[t.bandas[0]] });
			if ("cruzada" === t.parametro) {
				const I = function(A) {
					for (const [g, I] of Object.entries(cC)) if ("string" == typeof A?.bandas?.[g]) return "string" == typeof A.bandas[I] ? I : null;
					return null;
				}(g);
				return HC(A.vista, {
					banda: I,
					k: g.calibracao?.[I],
					ruido: g.ruido?.[I]
				});
			}
			return "hospedada" === t.parametro ? HC(A.vista, g) : t;
		}), a = await Promise.allSettled(C.map((B, C) => Q[C]?.pintar || "realce" === t.parametro ? Ps(I, B, Q[C], A, i, g) : Promise.reject(new Error(zs[t.parametro] ?? "O item não tem o que a vista pede."))));
		if (g.aborted || a.some((A) => "rejected" === A.status && "AbortError" === A.reason?.name)) throw hs();
		if (e) {
			const I = HC(A.vista, await Ts(e, g));
			if (!I?.pintar) throw new Error("O realce da cena não serve.");
			Q.fill(I);
		}
		const s = new Uint8ClampedArray(i * i * 4);
		let E = !1, o = 0, r = null;
		for (const [l, c] of a.entries()) "rejected" === c.status ? (o += 1, r = c.reason) : c.value && Zs(c.value, Q[l], i, s) && (E = !0);
		if (o === C.length) throw r;
		const n = o ? {
			falhasDeItem: o,
			itensDoTile: C.length,
			ultimoErro: String(r?.message || r)
		} : {};
		if (!E) return {
			vazio: !0,
			...n
		};
		const h = await ls.criarBitmap(s, i);
		if (g.aborted) throw h?.close?.(), hs();
		return {
			bitmap: h,
			...n
		};
	}
	globalThis.addEventListener?.("unhandledrejection", function(A) {
		return "AbortError" === A?.reason?.name && (A.preventDefault?.(), !0);
	}), globalThis.onmessage = (A) => {
		(async function(A) {
			switch (A?.tipo) {
				case "iniciar":
					A.opcoesDoPedido && "object" == typeof A.opcoesDoPedido && (ps = Object.freeze({
						...A.opcoesDoPedido,
						...Ls
					})), Rs || (Us = Number.isInteger(A.decodificadores) && A.decodificadores >= 0 ? A.decodificadores : Math.max(1, Math.min(4, (globalThis.navigator?.hardwareConcurrency || 2) - 1)), Rs = Us > 0 ? new jB(Us) : null);
					return;
				case "cena": {
					const g = Ys.get(A.id);
					g && JSON.stringify(g.def) === JSON.stringify(A.def) || Ys.set(A.id, {
						id: A.id,
						def: A.def,
						arquivos: /* @__PURE__ */ new Map(),
						transformacoes: /* @__PURE__ */ new Map(),
						realces: /* @__PURE__ */ new Map(),
						pedidos: g?.pedidos ?? 0,
						bytes: g?.bytes ?? 0,
						credencial: g?.credencial ?? null
					});
					return;
				}
				case "credencial": {
					const g = Ys.get(A.id);
					g && (g.credencial = A.pedido ? {
						url: A.url,
						pedido: A.pedido
					} : null);
					return;
				}
				case "esquecer":
					Ys.delete(A.id);
					return;
				case "soltar": {
					const g = Ys.get(A.id);
					g && (g.arquivos = /* @__PURE__ */ new Map());
					return;
				}
				case "cancelar":
					Ks.get(A.req)?.abort();
					return;
				case "vigia":
					(function({ pagina: A, hosts: g }) {
						Ds.pagina = !1 !== A, Ds.hosts = Array.isArray(g) ? new Set(g) : null;
						for (const I of cs.values()) I.adiada && fs(I.host) && us(I);
					})(A);
					return;
				case "estado":
					ls.postar({
						tipo: "estado",
						req: A.req,
						cenas: Ys.size,
						decodificadores: Us,
						tilesEmCurso: Ks.size,
						arquivosAbertos: [...Ys.values()].reduce((A, g) => A + g.arquivos.size, 0)
					});
					return;
				case "tile": {
					const I = new AbortController();
					Ks.set(A.req, I);
					try {
						const g = await Vs(A, I.signal);
						ls.postar({
							tipo: "resposta",
							req: A.req,
							...g
						}, g.bitmap ? [g.bitmap] : []);
					} catch (g) {
						const I = "AbortError" === g?.name;
						ls.postar({
							tipo: "resposta",
							req: A.req,
							abortado: I,
							erro: String(g?.message || g)
						});
					} finally {
						Ks.delete(A.req);
					}
					break;
				}
			}
		})(A?.data || {});
	};
})();
