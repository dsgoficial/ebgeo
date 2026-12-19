(function() {
	var r = Uint8Array, t = Uint16Array, e = Int32Array, n = new r([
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
		0,
		0,
		0,
		0
	]), s = new r([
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
		13,
		0,
		0
	]), i = new r([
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
	]), a = function(r, n) {
		for (var s = new t(31), i = 0; i < 31; ++i) s[i] = n += 1 << r[i - 1];
		var a = new e(s[30]);
		for (i = 1; i < 30; ++i) for (var o = s[i]; o < s[i + 1]; ++o) a[o] = o - s[i] << 5 | i;
		return {
			b: s,
			r: a
		};
	}, o = a(n, 2), f = o.b, h = o.r;
	f[28] = 258, h[258] = 28;
	for (var l = a(s, 0), u = (l.b, l.r), c = new t(32768), v = 0; v < 32768; ++v) {
		var w = (43690 & v) >> 1 | (21845 & v) << 1;
		w = (61680 & (w = (52428 & w) >> 2 | (13107 & w) << 2)) >> 4 | (3855 & w) << 4, c[v] = ((65280 & w) >> 8 | (255 & w) << 8) >> 1;
	}
	var g = function(r, e, n) {
		for (var s = r.length, i = 0, a = new t(e); i < s; ++i) r[i] && ++a[r[i] - 1];
		var o, f = new t(e);
		for (i = 1; i < e; ++i) f[i] = f[i - 1] + a[i - 1] << 1;
		if (n) {
			o = new t(1 << e);
			var h = 15 - e;
			for (i = 0; i < s; ++i) if (r[i]) for (var l = i << 4 | r[i], u = e - r[i], v = f[r[i] - 1]++ << u, w = v | (1 << u) - 1; v <= w; ++v) o[c[v] >> h] = l;
		} else for (o = new t(s), i = 0; i < s; ++i) r[i] && (o[i] = c[f[r[i] - 1]++] >> 15 - r[i]);
		return o;
	}, b = new r(288);
	for (v = 0; v < 144; ++v) b[v] = 8;
	for (v = 144; v < 256; ++v) b[v] = 9;
	for (v = 256; v < 280; ++v) b[v] = 7;
	for (v = 280; v < 288; ++v) b[v] = 8;
	var d = new r(32);
	for (v = 0; v < 32; ++v) d[v] = 5;
	var y = g(b, 9, 0), p = g(d, 5, 0), m = function(r) {
		return (r + 7) / 8 | 0;
	}, M = [
		"unexpected EOF",
		"invalid block type",
		"invalid length/literal",
		"invalid distance",
		"stream finished",
		"no stream handler",
		,
		"no callback",
		"invalid UTF-8 data",
		"extra field too long",
		"date not in range 1980-2099",
		"filename too long",
		"stream finishing",
		"invalid zip data"
	], z = function(r, t, e) {
		var n = new Error(t || M[r]);
		if (n.code = r, Error.captureStackTrace && Error.captureStackTrace(n, z), !e) throw n;
		return n;
	}, k = function(r, t, e) {
		e <<= 7 & t;
		var n = t / 8 | 0;
		r[n] |= e, r[n + 1] |= e >> 8;
	}, x = function(r, t, e) {
		e <<= 7 & t;
		var n = t / 8 | 0;
		r[n] |= e, r[n + 1] |= e >> 8, r[n + 2] |= e >> 16;
	}, A = function(e, n) {
		for (var s = [], i = 0; i < e.length; ++i) e[i] && s.push({
			s: i,
			f: e[i]
		});
		var a = s.length, o = s.slice();
		if (!a) return {
			t: j,
			l: 0
		};
		if (1 == a) {
			var f = new r(s[0].s + 1);
			return f[s[0].s] = 1, {
				t: f,
				l: 1
			};
		}
		s.sort(function(r, t) {
			return r.f - t.f;
		}), s.push({
			s: -1,
			f: 25001
		});
		var h = s[0], l = s[1], u = 0, c = 1, v = 2;
		for (s[0] = {
			s: -1,
			f: h.f + l.f,
			l: h,
			r: l
		}; c != a - 1;) h = s[s[u].f < s[v].f ? u++ : v++], l = s[u != c && s[u].f < s[v].f ? u++ : v++], s[c++] = {
			s: -1,
			f: h.f + l.f,
			l: h,
			r: l
		};
		var w = o[0].s;
		for (i = 1; i < a; ++i) o[i].s > w && (w = o[i].s);
		var g = new t(w + 1), b = U(s[c - 1], g, 0);
		if (b > n) {
			i = 0;
			var d = 0, y = b - n, p = 1 << y;
			for (o.sort(function(r, t) {
				return g[t.s] - g[r.s] || r.f - t.f;
			}); i < a; ++i) {
				var m = o[i].s;
				if (!(g[m] > n)) break;
				d += p - (1 << b - g[m]), g[m] = n;
			}
			for (d >>= y; d > 0;) {
				var M = o[i].s;
				g[M] < n ? d -= 1 << n - g[M]++ - 1 : ++i;
			}
			for (; i >= 0 && d; --i) {
				var z = o[i].s;
				g[z] == n && (--g[z], ++d);
			}
			b = n;
		}
		return {
			t: new r(g),
			l: b
		};
	}, U = function(r, t, e) {
		return -1 == r.s ? Math.max(U(r.l, t, e + 1), U(r.r, t, e + 1)) : t[r.s] = e;
	}, E = function(r) {
		for (var e = r.length; e && !r[--e];);
		for (var n = new t(++e), s = 0, i = r[0], a = 1, o = function(r) {
			n[s++] = r;
		}, f = 1; f <= e; ++f) if (r[f] == i && f != e) ++a;
		else {
			if (!i && a > 2) {
				for (; a > 138; a -= 138) o(32754);
				a > 2 && (o(a > 10 ? a - 11 << 5 | 28690 : a - 3 << 5 | 12305), a = 0);
			} else if (a > 3) {
				for (o(i), --a; a > 6; a -= 6) o(8304);
				a > 2 && (o(a - 3 << 5 | 8208), a = 0);
			}
			for (; a--;) o(i);
			a = 1, i = r[f];
		}
		return {
			c: n.subarray(0, s),
			n: e
		};
	}, T = function(r, t) {
		for (var e = 0, n = 0; n < t.length; ++n) e += r[n] * t[n];
		return e;
	}, D = function(r, t, e) {
		var n = e.length, s = m(t + 2);
		r[s] = 255 & n, r[s + 1] = n >> 8, r[s + 2] = 255 ^ r[s], r[s + 3] = 255 ^ r[s + 1];
		for (var i = 0; i < n; ++i) r[s + i + 4] = e[i];
		return 8 * (s + 4 + n);
	}, O = function(r, e, a, o, f, h, l, u, c, v, w) {
		k(e, w++, a), ++f[256];
		for (var m = A(f, 15), M = m.t, z = m.l, U = A(h, 15), O = U.t, S = U.l, j = E(M), F = j.c, I = j.n, L = E(O), N = L.c, q = L.n, B = new t(19), C = 0; C < F.length; ++C) ++B[31 & F[C]];
		for (C = 0; C < N.length; ++C) ++B[31 & N[C]];
		for (var G = A(B, 7), H = G.t, J = G.l, K = 19; K > 4 && !H[i[K - 1]]; --K);
		var P, Q, R, V, W = v + 5 << 3, X = T(f, b) + T(h, d) + l, Y = T(f, M) + T(h, O) + l + 14 + 3 * K + T(B, H) + 2 * B[16] + 3 * B[17] + 7 * B[18];
		if (c >= 0 && W <= X && W <= Y) return D(e, w, r.subarray(c, c + v));
		if (k(e, w, 1 + (Y < X)), w += 2, Y < X) {
			P = g(M, z, 0), Q = M, R = g(O, S, 0), V = O;
			var Z = g(H, J, 0);
			for (k(e, w, I - 257), k(e, w + 5, q - 1), k(e, w + 10, K - 4), w += 14, C = 0; C < K; ++C) k(e, w + 3 * C, H[i[C]]);
			w += 3 * K;
			for (var $ = [F, N], _ = 0; _ < 2; ++_) {
				var rr = $[_];
				for (C = 0; C < rr.length; ++C) {
					var tr = 31 & rr[C];
					k(e, w, Z[tr]), w += H[tr], tr > 15 && (k(e, w, rr[C] >> 5 & 127), w += rr[C] >> 12);
				}
			}
		} else P = y, Q = b, R = p, V = d;
		for (C = 0; C < u; ++C) {
			var er = o[C];
			if (er > 255) {
				x(e, w, P[257 + (tr = er >> 18 & 31)]), w += Q[tr + 257], tr > 7 && (k(e, w, er >> 23 & 31), w += n[tr]);
				var nr = 31 & er;
				x(e, w, R[nr]), w += V[nr], nr > 3 && (x(e, w, er >> 5 & 8191), w += s[nr]);
			} else x(e, w, P[er]), w += Q[er];
		}
		return x(e, w, P[256]), w + Q[256];
	}, S = new e([
		65540,
		131080,
		131088,
		131104,
		262176,
		1048704,
		1048832,
		2114560,
		2117632
	]), j = new r(0), F = function() {
		function i(t, e) {
			if ("function" == typeof t && (e = t, t = {}), this.ondata = e, this.o = t || {}, this.s = {
				l: 0,
				i: 32768,
				w: 32768,
				z: 32768
			}, this.b = new r(98304), this.o.dictionary) {
				var n = this.o.dictionary.subarray(-32768);
				this.b.set(n, 32768 - n.length), this.s.i = 32768 - n.length;
			}
		}
		return i.prototype.p = function(i, a) {
			this.ondata(function(i, a, o, f, l) {
				if (!l && (l = { l: 1 }, a.dictionary)) {
					var c = a.dictionary.subarray(-32768), v = new r(c.length + i.length);
					v.set(c), v.set(i, c.length), i = v, l.w = c.length;
				}
				return function(i, a, o, f, l, c) {
					var v = c.z || i.length, w = new r(f + v + 5 * (1 + Math.ceil(v / 7e3)) + l), g = w.subarray(f, w.length - l), b = c.l, d = 7 & (c.r || 0);
					if (a) {
						d && (g[0] = c.r >> 3);
						for (var y = S[a - 1], p = y >> 13, M = 8191 & y, z = (1 << o) - 1, k = c.p || new t(32768), x = c.h || new t(z + 1), A = Math.ceil(o / 3), U = 2 * A, E = function(r) {
							return (i[r] ^ i[r + 1] << A ^ i[r + 2] << U) & z;
						}, T = new e(25e3), j = new t(288), F = new t(32), I = 0, L = 0, N = c.i || 0, q = 0, B = c.w || 0, C = 0; N + 2 < v; ++N) {
							var G = E(N), H = 32767 & N, J = x[G];
							if (k[H] = J, x[G] = H, B <= N) {
								var K = v - N;
								if ((I > 7e3 || q > 24576) && (K > 423 || !b)) {
									d = O(i, g, 0, T, j, F, L, q, C, N - C, d), q = I = L = 0, C = N;
									for (var P = 0; P < 286; ++P) j[P] = 0;
									for (P = 0; P < 30; ++P) F[P] = 0;
								}
								var Q = 2, R = 0, V = M, W = H - J & 32767;
								if (K > 2 && G == E(N - W)) for (var X = Math.min(p, K) - 1, Y = Math.min(32767, N), Z = Math.min(258, K); W <= Y && --V && H != J;) {
									if (i[N + Q] == i[N + Q - W]) {
										for (var $ = 0; $ < Z && i[N + $] == i[N + $ - W]; ++$);
										if ($ > Q) {
											if (Q = $, R = W, $ > X) break;
											var _ = Math.min(W, $ - 2), rr = 0;
											for (P = 0; P < _; ++P) {
												var tr = N - W + P & 32767, er = tr - k[tr] & 32767;
												er > rr && (rr = er, J = tr);
											}
										}
									}
									W += (H = J) - (J = k[H]) & 32767;
								}
								if (R) {
									T[q++] = 268435456 | h[Q] << 18 | u[R];
									var nr = 31 & h[Q], sr = 31 & u[R];
									L += n[nr] + s[sr], ++j[257 + nr], ++F[sr], B = N + Q, ++I;
								} else T[q++] = i[N], ++j[i[N]];
							}
						}
						for (N = Math.max(N, B); N < v; ++N) T[q++] = i[N], ++j[i[N]];
						d = O(i, g, b, T, j, F, L, q, C, N - C, d), b || (c.r = 7 & d | g[d / 8 | 0] << 3, d -= 7, c.h = x, c.p = k, c.i = N, c.w = B);
					} else {
						for (N = c.w || 0; N < v + b; N += 65535) {
							var ir = N + 65535;
							ir >= v && (g[d / 8 | 0] = b, ir = v), d = D(g, d + 1, i.subarray(N, ir));
						}
						c.i = v;
					}
					return function(t, e, n) {
						return (null == e || e < 0) && (e = 0), (null == n || n > t.length) && (n = t.length), new r(t.subarray(e, n));
					}(w, 0, f + m(d) + l);
				}(i, null == a.level ? 6 : a.level, null == a.mem ? l.l ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(i.length)))) : 20 : 12 + a.mem, 0, 0, l);
			}(i, this.o, 0, 0, this.s), a);
		}, i.prototype.push = function(t, e) {
			this.ondata || z(5), this.s.l && z(4);
			var n = t.length + this.s.z;
			if (n > this.b.length) {
				if (n > 2 * this.b.length - 32768) {
					var s = new r(-32768 & n);
					s.set(this.b.subarray(0, this.s.z)), this.b = s;
				}
				var i = this.b.length - this.s.z;
				this.b.set(t.subarray(0, i), this.s.z), this.s.z = this.b.length, this.p(this.b, !1), this.b.set(this.b.subarray(-32768)), this.b.set(t.subarray(i), 32768), this.s.z = t.length - i + 32768, this.s.i = 32766, this.s.w = 32768;
			} else this.b.set(t, this.s.z), this.s.z += t.length;
			this.s.l = 1 & e, (this.s.z > this.s.w + 8191 || e) && (this.p(this.b, e || !1), this.s.w = this.s.i, this.s.i -= 2), e && (this.s = this.o = {}, this.b = j);
		}, i.prototype.flush = function(t) {
			if (this.ondata || z(5), this.s.l && z(4), this.p(this.b, !1), this.s.w = this.s.i, this.s.i -= 2, t) {
				var e = new r(6);
				e[0] = this.s.r >> 3;
				var n = D(e, this.s.r, j);
				this.s.r = 0, this.ondata(e.subarray(0, n >> 3), !1);
			}
		}, i;
	}(), I = "undefined" != typeof TextDecoder && new TextDecoder();
	try {
		I.decode(j, { stream: !0 });
	} catch (L) {}
	Object.freeze([120, 156]), Object.freeze([3, 0]), self.onmessage = (r) => {
		const { id: t, rgba: e, nivel: n = 6 } = r.data ?? {}, s = performance.now();
		try {
			const r = function(r) {
				const t = r.length >> 2, e = new Uint8Array(3 * t);
				for (let n = 0, s = 0, i = 0; n < t; n++, s += 3, i += 4) e[s] = r[i], e[s + 1] = r[i + 1], e[s + 2] = r[i + 2];
				return e;
			}(new Uint8Array(e)), i = function(r, t = 1) {
				let e = 65535 & t, n = t >>> 16 & 65535;
				const s = r.length;
				let i = 0;
				for (; i < s;) {
					const t = Math.min(i + 5552, s);
					for (; i < t; i++) e += r[i], n += e;
					e %= 65521, n %= 65521;
				}
				return (n << 16 | e) >>> 0;
			}(r), a = function(r, t = 6) {
				const e = [], n = new F({ level: t }, (r) => {
					e.push(r);
				});
				r.length > 0 && n.push(r, !1), n.flush(!1);
				const s = n.s?.r ?? 0;
				if (!Number.isInteger(s) || s < 0) throw new Error("segmentoDeflate: estado do fflate inesperado");
				const i = 7 & s, a = s >>> 3;
				if (a > 255) throw new Error("segmentoDeflate: byte parcial fora de faixa");
				const o = i + 3 <= 8 ? [a] : [a, 0];
				e.push(new Uint8Array([
					...o,
					0,
					0,
					255,
					255
				]));
				let f = 0;
				for (const u of e) f += u.length;
				const h = new Uint8Array(f);
				let l = 0;
				for (const u of e) h.set(u, l), l += u.length;
				return h;
			}(r, n), o = 0 === a.byteOffset && a.byteLength === a.buffer.byteLength ? a.buffer : a.slice().buffer;
			self.postMessage({
				id: t,
				ok: !0,
				bytes: o,
				adler: i,
				tamanho: r.length,
				ms: performance.now() - s
			}, [o]);
		} catch (i) {
			self.postMessage({
				id: t,
				ok: !1,
				mensagem: String(i?.message ?? i)
			});
		}
	};
})();
