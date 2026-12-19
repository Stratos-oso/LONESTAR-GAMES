// node_modules/serwist/dist/chunks/waitUntil-BO5mHvVT.js
var e = {
	googleAnalytics: "googleAnalytics",
	precache: "precache-v2",
	prefix: "serwist",
	runtime: "runtime",
	suffix: typeof registration < "u" ? registration.scope : ""
}, t = (t) => [
	e.prefix,
	t,
	e.suffix
].filter((e) => e && e.length > 0).join("-"), n = (t) => {
	for (let n of Object.keys(e)) t(n);
}, r = {
	updateDetails: (t) => {
		n((n) => {
			let r = t[n];
			typeof r == "string" && (e[n] = r);
		});
	},
	getGoogleAnalyticsName: (n) => n || t(e.googleAnalytics),
	getPrecacheName: (n) => n || t(e.precache),
	getPrefix: () => e.prefix,
	getRuntimeName: (n) => n || t(e.runtime),
	getSuffix: () => e.suffix
}, i;
function a() {
	if (i === void 0) {
		let e = new Response("");
		if ("body" in e) try {
			new Response(e.body), i = !0;
		} catch {
			i = !1;
		}
		i = !1;
	}
	return i;
}
var o = (e, ...t) => {
	let n = e;
	return t.length > 0 && (n += ` :: ${JSON.stringify(t)}`), n;
}, s = class extends Error {
	details;
	constructor(e, t) {
		let n = o(e, t);
		super(n), this.name = e, this.details = t;
	}
}, c = (e) => new URL(String(e), location.href).href.replace(RegExp(`^${location.origin}`), "");
function l(e) {
	return new Promise((t) => setTimeout(t, e));
}
var u = /* @__PURE__ */ new Set();
function d(e, t) {
	let n = new URL(e);
	for (let e of t) n.searchParams.delete(e);
	return n.href;
}
async function f(e, t, n, r) {
	let i = d(t.url, n);
	if (t.url === i) return e.match(t, r);
	let a = {
		...r,
		ignoreSearch: !0
	}, o = await e.keys(t, a);
	for (let t of o) if (i === d(t.url, n)) return e.match(t, r);
}
var p = class {
	promise;
	resolve;
	reject;
	constructor() {
		this.promise = new Promise((e, t) => {
			this.resolve = e, this.reject = t;
		});
	}
}, m = async () => {
	for (let e of u) await e();
}, h = "-precache-", g = async (e, t = h) => {
	let n = (await self.caches.keys()).filter((n) => n.includes(t) && n.includes(self.registration.scope) && n !== e);
	return await Promise.all(n.map((e) => self.caches.delete(e))), n;
}, _ = (e) => {
	self.addEventListener("activate", (t) => {
		t.waitUntil(g(r.getPrecacheName(e)).then((e) => {}));
	});
}, ee = () => {
	self.addEventListener("activate", () => self.clients.claim());
}, v = (e, t) => {
	let n = t();
	return e.waitUntil(n), n;
}, y = (e, t) => t.some((t) => e instanceof t), te, ne;
function re() {
	return te ||= [
		IDBDatabase,
		IDBObjectStore,
		IDBIndex,
		IDBCursor,
		IDBTransaction
	];
}
function b() {
	return ne ||= [
		IDBCursor.prototype.advance,
		IDBCursor.prototype.continue,
		IDBCursor.prototype.continuePrimaryKey
	];
}
var x = /* @__PURE__ */ new WeakMap(), S = /* @__PURE__ */ new WeakMap(), C = /* @__PURE__ */ new WeakMap();
function ie(e) {
	let t = new Promise((t, n) => {
		let r = () => {
			e.removeEventListener("success", i), e.removeEventListener("error", a);
		}, i = () => {
			t(E(e.result)), r();
		}, a = () => {
			n(e.error), r();
		};
		e.addEventListener("success", i), e.addEventListener("error", a);
	});
	return C.set(t, e), t;
}
function ae(e) {
	if (x.has(e)) return;
	let t = new Promise((t, n) => {
		let r = () => {
			e.removeEventListener("complete", i), e.removeEventListener("error", a), e.removeEventListener("abort", a);
		}, i = () => {
			t(), r();
		}, a = () => {
			n(e.error || new DOMException("AbortError", "AbortError")), r();
		};
		e.addEventListener("complete", i), e.addEventListener("error", a), e.addEventListener("abort", a);
	});
	x.set(e, t);
}
var w = {
	get(e, t, n) {
		if (e instanceof IDBTransaction) {
			if (t === "done") return x.get(e);
			if (t === "store") return n.objectStoreNames[1] ? void 0 : n.objectStore(n.objectStoreNames[0]);
		}
		return E(e[t]);
	},
	set(e, t, n) {
		return e[t] = n, !0;
	},
	has(e, t) {
		return e instanceof IDBTransaction && (t === "done" || t === "store") || t in e;
	}
};
function T(e) {
	w = e(w);
}
function oe(e) {
	return b().includes(e) ? function(...t) {
		return e.apply(D(this), t), E(this.request);
	} : function(...t) {
		return E(e.apply(D(this), t));
	};
}
function se(e) {
	return typeof e == "function" ? oe(e) : (e instanceof IDBTransaction && ae(e), y(e, re()) ? new Proxy(e, w) : e);
}
function E(e) {
	if (e instanceof IDBRequest) return ie(e);
	if (S.has(e)) return S.get(e);
	let t = se(e);
	return t !== e && (S.set(e, t), C.set(t, e)), t;
}
var D = (e) => C.get(e);
function O(e, t, { blocked: n, upgrade: r, blocking: i, terminated: a } = {}) {
	let o = indexedDB.open(e, t), s = E(o);
	return r && o.addEventListener("upgradeneeded", (e) => {
		r(E(o.result), e.oldVersion, e.newVersion, E(o.transaction), e);
	}), n && o.addEventListener("blocked", (e) => n(e.oldVersion, e.newVersion, e)), s.then((e) => {
		a && e.addEventListener("close", () => a()), i && e.addEventListener("versionchange", (e) => i(e.oldVersion, e.newVersion, e));
	}).catch(() => {}), s;
}
function ce(e, { blocked: t } = {}) {
	let n = indexedDB.deleteDatabase(e);
	return t && n.addEventListener("blocked", (e) => t(e.oldVersion, e)), E(n).then(() => void 0);
}
var le = [
	"get",
	"getKey",
	"getAll",
	"getAllKeys",
	"count"
], ue = [
	"put",
	"add",
	"delete",
	"clear"
], k = /* @__PURE__ */ new Map();
function A(e, t) {
	if (!(e instanceof IDBDatabase && !(t in e) && typeof t == "string")) return;
	if (k.get(t)) return k.get(t);
	let n = t.replace(/FromIndex$/, ""), r = t !== n, i = ue.includes(n);
	if (!(n in (r ? IDBIndex : IDBObjectStore).prototype) || !(i || le.includes(n))) return;
	let a = async function(e, ...t) {
		let a = this.transaction(e, i ? "readwrite" : "readonly"), o = a.store;
		return r && (o = o.index(t.shift())), (await Promise.all([o[n](...t), i && a.done]))[0];
	};
	return k.set(t, a), a;
}
T((e) => ({
	...e,
	get: (t, n, r) => A(t, n) || e.get(t, n, r),
	has: (t, n) => !!A(t, n) || e.has(t, n)
}));
var de = [
	"continue",
	"continuePrimaryKey",
	"advance"
], j = {}, M = /* @__PURE__ */ new WeakMap(), N = /* @__PURE__ */ new WeakMap(), fe = { get(e, t) {
	if (!de.includes(t)) return e[t];
	let n = j[t];
	return n ||= j[t] = function(...e) {
		M.set(this, N.get(this)[t](...e));
	}, n;
} };
async function* pe(...e) {
	let t = this;
	if (t instanceof IDBCursor || (t = await t.openCursor(...e)), !t) return;
	t = t;
	let n = new Proxy(t, fe);
	for (N.set(n, t), C.set(n, D(t)); t;) yield n, t = await (M.get(n) || t.continue()), M.delete(n);
}
function P(e, t) {
	return t === Symbol.asyncIterator && y(e, [
		IDBIndex,
		IDBObjectStore,
		IDBCursor
	]) || t === "iterate" && y(e, [IDBIndex, IDBObjectStore]);
}
T((e) => ({
	...e,
	get(t, n, r) {
		return P(t, n) ? pe : e.get(t, n, r);
	},
	has(t, n) {
		return P(t, n) || e.has(t, n);
	}
}));
// node_modules/serwist/dist/chunks/printInstallDetails-Bnff_CVX.js
var me = async (e, t) => {
	let n = null;
	if (e.url && (n = new URL(e.url).origin), n !== self.location.origin) throw new s("cross-origin-copy-response", { origin: n });
	let r = e.clone(), i = {
		headers: new Headers(r.headers),
		status: r.status,
		statusText: r.statusText
	}, o = t ? t(i) : i, c = a() ? r.body : await r.blob();
	return new Response(c, o);
}, he = () => {
	self.__WB_DISABLE_DEV_LOGS = !0;
}, F = 3, I = "serwist-background-sync", L = "requests", R = "queueName", ge = class {
	_db = null;
	async addEntry(e) {
		let t = (await this.getDb()).transaction(L, "readwrite", { durability: "relaxed" });
		await t.store.add(e), await t.done;
	}
	async getFirstEntryId() {
		return (await (await this.getDb()).transaction(L).store.openCursor())?.value.id;
	}
	async getAllEntriesByQueueName(e) {
		return await (await this.getDb()).getAllFromIndex(L, R, IDBKeyRange.only(e)) || [];
	}
	async getEntryCountByQueueName(e) {
		return (await this.getDb()).countFromIndex(L, R, IDBKeyRange.only(e));
	}
	async deleteEntry(e) {
		await (await this.getDb()).delete(L, e);
	}
	async getFirstEntryByQueueName(e) {
		return await this.getEndEntryFromIndex(IDBKeyRange.only(e), "next");
	}
	async getLastEntryByQueueName(e) {
		return await this.getEndEntryFromIndex(IDBKeyRange.only(e), "prev");
	}
	async getEndEntryFromIndex(e, t) {
		return (await (await this.getDb()).transaction(L).store.index(R).openCursor(e, t))?.value;
	}
	async getDb() {
		return this._db ||= await O(I, F, { upgrade: this._upgradeDb }), this._db;
	}
	_upgradeDb(e, t) {
		t > 0 && t < F && e.objectStoreNames.contains(L) && e.deleteObjectStore(L), e.createObjectStore(L, {
			autoIncrement: !0,
			keyPath: "id"
		}).createIndex(R, R, { unique: !1 });
	}
}, _e = class {
	_queueName;
	_queueDb;
	constructor(e) {
		this._queueName = e, this._queueDb = new ge();
	}
	async pushEntry(e) {
		delete e.id, e.queueName = this._queueName, await this._queueDb.addEntry(e);
	}
	async unshiftEntry(e) {
		let t = await this._queueDb.getFirstEntryId();
		t ? e.id = t - 1 : delete e.id, e.queueName = this._queueName, await this._queueDb.addEntry(e);
	}
	async popEntry() {
		return this._removeEntry(await this._queueDb.getLastEntryByQueueName(this._queueName));
	}
	async shiftEntry() {
		return this._removeEntry(await this._queueDb.getFirstEntryByQueueName(this._queueName));
	}
	async getAll() {
		return await this._queueDb.getAllEntriesByQueueName(this._queueName);
	}
	async size() {
		return await this._queueDb.getEntryCountByQueueName(this._queueName);
	}
	async deleteEntry(e) {
		await this._queueDb.deleteEntry(e);
	}
	async _removeEntry(e) {
		return e && await this.deleteEntry(e.id), e;
	}
}, ve = [
	"method",
	"referrer",
	"referrerPolicy",
	"mode",
	"credentials",
	"cache",
	"redirect",
	"integrity",
	"keepalive"
], z = class e {
	_requestData;
	static async fromRequest(t) {
		let n = {
			url: t.url,
			headers: {}
		};
		t.method !== "GET" && (n.body = await t.clone().arrayBuffer()), t.headers.forEach((e, t) => {
			n.headers[t] = e;
		});
		for (let e of ve) t[e] !== void 0 && (n[e] = t[e]);
		return new e(n);
	}
	constructor(e) {
		e.mode === "navigate" && (e.mode = "same-origin"), this._requestData = e;
	}
	toObject() {
		let e = Object.assign({}, this._requestData);
		return e.headers = Object.assign({}, this._requestData.headers), e.body &&= e.body.slice(0), e;
	}
	toRequest() {
		return new Request(this._requestData.url, this._requestData);
	}
	clone() {
		return new e(this.toObject());
	}
}, B = "serwist-background-sync", ye = 10080, V = /* @__PURE__ */ new Set(), H = (e) => {
	let t = {
		request: new z(e.requestData).toRequest(),
		timestamp: e.timestamp
	};
	return e.metadata && (t.metadata = e.metadata), t;
}, be = class {
	_name;
	_onSync;
	_maxRetentionTime;
	_queueStore;
	_forceSyncFallback;
	_syncInProgress = !1;
	_requestsAddedDuringSync = !1;
	constructor(e, { forceSyncFallback: t, onSync: n, maxRetentionTime: r } = {}) {
		if (V.has(e)) throw new s("duplicate-queue-name", { name: e });
		V.add(e), this._name = e, this._onSync = n || this.replayRequests, this._maxRetentionTime = r || ye, this._forceSyncFallback = !!t, this._queueStore = new _e(this._name), this._addSyncListener();
	}
	get name() {
		return this._name;
	}
	async pushRequest(e) {
		await this._addRequest(e, "push");
	}
	async unshiftRequest(e) {
		await this._addRequest(e, "unshift");
	}
	async popRequest() {
		return this._removeRequest("pop");
	}
	async shiftRequest() {
		return this._removeRequest("shift");
	}
	async getAll() {
		let e = await this._queueStore.getAll(), t = Date.now(), n = [];
		for (let r of e) {
			let e = this._maxRetentionTime * 60 * 1e3;
			t - r.timestamp > e ? await this._queueStore.deleteEntry(r.id) : n.push(H(r));
		}
		return n;
	}
	async size() {
		return await this._queueStore.size();
	}
	async _addRequest({ request: e, metadata: t, timestamp: n = Date.now() }, r) {
		let i = {
			requestData: (await z.fromRequest(e.clone())).toObject(),
			timestamp: n
		};
		switch (t && (i.metadata = t), r) {
			case "push":
				await this._queueStore.pushEntry(i);
				break;
			case "unshift": await this._queueStore.unshiftEntry(i);
		}
		this._syncInProgress ? this._requestsAddedDuringSync = !0 : await this.registerSync();
	}
	async _removeRequest(e) {
		let t = Date.now(), n;
		switch (e) {
			case "pop":
				n = await this._queueStore.popEntry();
				break;
			case "shift": n = await this._queueStore.shiftEntry();
		}
		if (n) {
			let r = this._maxRetentionTime * 60 * 1e3;
			return t - n.timestamp > r ? this._removeRequest(e) : H(n);
		}
	}
	async replayRequests() {
		let e;
		for (; e = await this.shiftRequest();) try {
			await fetch(e.request.clone());
		} catch {
			throw await this.unshiftRequest(e), new s("queue-replay-failed", { name: this._name });
		}
	}
	async registerSync() {
		if ("sync" in self.registration && !this._forceSyncFallback) try {
			await self.registration.sync.register(`${B}:${this._name}`);
		} catch {}
	}
	_addSyncListener() {
		"sync" in self.registration && !this._forceSyncFallback ? self.addEventListener("sync", (e) => {
			e.tag === `${B}:${this._name}` && e.waitUntil((async () => {
				this._syncInProgress = !0;
				let t;
				try {
					await this._onSync({ queue: this });
				} catch (e) {
					if (e instanceof Error) throw t = e, t;
				} finally {
					this._requestsAddedDuringSync && (!t || e.lastChance) && await this.registerSync(), this._syncInProgress = !1, this._requestsAddedDuringSync = !1;
				}
			})());
		}) : this._onSync({ queue: this });
	}
	static get _queueNames() {
		return V;
	}
}, xe = class {
	_queue;
	constructor(e, t) {
		this._queue = new be(e, t);
	}
	async fetchDidFail({ request: e }) {
		await this._queue.pushRequest({ request: e });
	}
}, U = { cacheWillUpdate: async ({ response: e }) => e.status === 200 || e.status === 0 ? e : null };
function W(e) {
	return typeof e == "string" ? new Request(e) : e;
}
var Se = class {
	event;
	request;
	url;
	params;
	_cacheKeys = {};
	_strategy;
	_handlerDeferred;
	_extendLifetimePromises;
	_plugins;
	_pluginStateMap;
	constructor(e, t) {
		this.event = t.event, this.request = t.request, t.url && (this.url = t.url, this.params = t.params), this._strategy = e, this._handlerDeferred = new p(), this._extendLifetimePromises = [], this._plugins = [...e.plugins], this._pluginStateMap = /* @__PURE__ */ new Map();
		for (let e of this._plugins) this._pluginStateMap.set(e, {});
		this.event.waitUntil(this._handlerDeferred.promise);
	}
	async fetch(e) {
		let { event: t } = this, n = W(e), r = await this.getPreloadResponse();
		if (r) return r;
		let i = this.hasCallback("fetchDidFail") ? n.clone() : null;
		try {
			for (let e of this.iterateCallbacks("requestWillFetch")) n = await e({
				request: n.clone(),
				event: t
			});
		} catch (e) {
			if (e instanceof Error) throw new s("plugin-error-request-will-fetch", { thrownErrorMessage: e.message });
		}
		let a = n.clone();
		try {
			let e;
			e = await fetch(n, n.mode === "navigate" ? void 0 : this._strategy.fetchOptions);
			for (let n of this.iterateCallbacks("fetchDidSucceed")) e = await n({
				event: t,
				request: a,
				response: e
			});
			return e;
		} catch (e) {
			throw i && await this.runCallbacks("fetchDidFail", {
				error: e,
				event: t,
				originalRequest: i.clone(),
				request: a.clone()
			}), e;
		}
	}
	async fetchAndCachePut(e) {
		let t = await this.fetch(e), n = t.clone();
		return this.waitUntil(this.cachePut(e, n)), t;
	}
	async cacheMatch(e) {
		let t = W(e), n, { cacheName: r, matchOptions: i } = this._strategy, a = await this.getCacheKey(t, "read"), o = {
			...i,
			cacheName: r
		};
		n = await caches.match(a, o);
		for (let e of this.iterateCallbacks("cachedResponseWillBeUsed")) n = await e({
			cacheName: r,
			matchOptions: i,
			cachedResponse: n,
			request: a,
			event: this.event
		}) || void 0;
		return n;
	}
	async cachePut(e, t) {
		let n = W(e);
		await l(0);
		let r = await this.getCacheKey(n, "write");
		if (!t) throw new s("cache-put-with-no-response", { url: c(r.url) });
		let i = await this._ensureResponseSafeToCache(t);
		if (!i) return !1;
		let { cacheName: a, matchOptions: o } = this._strategy, u = await self.caches.open(a), d = this.hasCallback("cacheDidUpdate"), p = d ? await f(u, r.clone(), ["__WB_REVISION__"], o) : null;
		try {
			await u.put(r, d ? i.clone() : i);
		} catch (e) {
			if (e instanceof Error) throw e.name === "QuotaExceededError" && await m(), e;
		}
		for (let e of this.iterateCallbacks("cacheDidUpdate")) await e({
			cacheName: a,
			oldResponse: p,
			newResponse: i.clone(),
			request: r,
			event: this.event
		});
		return !0;
	}
	async getCacheKey(e, t) {
		let n = `${e.url} | ${t}`;
		if (!this._cacheKeys[n]) {
			let r = e;
			for (let e of this.iterateCallbacks("cacheKeyWillBeUsed")) r = W(await e({
				mode: t,
				request: r,
				event: this.event,
				params: this.params
			}));
			this._cacheKeys[n] = r;
		}
		return this._cacheKeys[n];
	}
	hasCallback(e) {
		for (let t of this._strategy.plugins) if (e in t) return !0;
		return !1;
	}
	async runCallbacks(e, t) {
		for (let n of this.iterateCallbacks(e)) await n(t);
	}
	*iterateCallbacks(e) {
		for (let t of this._strategy.plugins) if (typeof t[e] == "function") {
			let n = this._pluginStateMap.get(t);
			yield (r) => {
				let i = {
					...r,
					state: n
				};
				return t[e](i);
			};
		}
	}
	waitUntil(e) {
		return this._extendLifetimePromises.push(e), e;
	}
	async doneWaiting() {
		let e;
		for (; e = this._extendLifetimePromises.shift();) await e;
	}
	destroy() {
		this._handlerDeferred.resolve(null);
	}
	async getPreloadResponse() {
		if (this.event instanceof FetchEvent && this.event.request.mode === "navigate" && "preloadResponse" in this.event) try {
			let e = await this.event.preloadResponse;
			if (e) return e;
		} catch {
			return;
		}
	}
	async _ensureResponseSafeToCache(e) {
		let t = e, n = !1;
		for (let e of this.iterateCallbacks("cacheWillUpdate")) if (t = await e({
			request: this.request,
			response: t,
			event: this.event
		}) || void 0, n = !0, !t) break;
		return n || t && t.status !== 200 && (t = void 0), t;
	}
}, G = class {
	cacheName;
	plugins;
	fetchOptions;
	matchOptions;
	constructor(e = {}) {
		this.cacheName = r.getRuntimeName(e.cacheName), this.plugins = e.plugins || [], this.fetchOptions = e.fetchOptions, this.matchOptions = e.matchOptions;
	}
	handle(e) {
		let [t] = this.handleAll(e);
		return t;
	}
	handleAll(e) {
		e instanceof FetchEvent && (e = {
			event: e,
			request: e.request
		});
		let t = e.event, n = typeof e.request == "string" ? new Request(e.request) : e.request, r = new Se(this, e.url ? {
			event: t,
			request: n,
			url: e.url,
			params: e.params
		} : {
			event: t,
			request: n
		}), i = this._getResponse(r, n, t);
		return [i, this._awaitComplete(i, r, n, t)];
	}
	async _getResponse(e, t, n) {
		await e.runCallbacks("handlerWillStart", {
			event: n,
			request: t
		});
		let r;
		try {
			if (r = await this._handle(t, e), r === void 0 || r.type === "error") throw new s("no-response", { url: t.url });
		} catch (i) {
			if (i instanceof Error) {
				for (let a of e.iterateCallbacks("handlerDidError")) if (r = await a({
					error: i,
					event: n,
					request: t
				}), r !== void 0) break;
			}
			if (!r) throw i;
		}
		for (let i of e.iterateCallbacks("handlerWillRespond")) r = await i({
			event: n,
			request: t,
			response: r
		});
		return r;
	}
	async _awaitComplete(e, t, n, r) {
		let i, a;
		try {
			i = await e;
		} catch {}
		try {
			await t.runCallbacks("handlerDidRespond", {
				event: r,
				request: n,
				response: i
			}), await t.doneWaiting();
		} catch (e) {
			e instanceof Error && (a = e);
		}
		if (await t.runCallbacks("handlerDidComplete", {
			event: r,
			request: n,
			response: i,
			error: a
		}), t.destroy(), a) throw a;
	}
}, K = class extends G {
	_networkTimeoutSeconds;
	constructor(e = {}) {
		super(e), this.plugins.some((e) => "cacheWillUpdate" in e) || this.plugins.unshift(U), this._networkTimeoutSeconds = e.networkTimeoutSeconds || 0;
	}
	async _handle(e, t) {
		let n = [], r = [], i;
		if (this._networkTimeoutSeconds) {
			let { id: a, promise: o } = this._getTimeoutPromise({
				request: e,
				logs: n,
				handler: t
			});
			i = a, r.push(o);
		}
		let a = this._getNetworkPromise({
			timeoutId: i,
			request: e,
			logs: n,
			handler: t
		});
		r.push(a);
		let o = await t.waitUntil((async () => await t.waitUntil(Promise.race(r)) || await a)());
		if (!o) throw new s("no-response", { url: e.url });
		return o;
	}
	_getTimeoutPromise({ request: e, logs: t, handler: n }) {
		let r;
		return {
			promise: new Promise((t) => {
				r = setTimeout(async () => {
					t(await n.cacheMatch(e));
				}, this._networkTimeoutSeconds * 1e3);
			}),
			id: r
		};
	}
	async _getNetworkPromise({ timeoutId: e, request: t, logs: n, handler: r }) {
		let i, a;
		try {
			a = await r.fetchAndCachePut(t);
		} catch (e) {
			e instanceof Error && (i = e);
		}
		return e && clearTimeout(e), (i || !a) && (a = await r.cacheMatch(t)), a;
	}
}, q = class extends G {
	_networkTimeoutSeconds;
	constructor(e = {}) {
		super(e), this._networkTimeoutSeconds = e.networkTimeoutSeconds || 0;
	}
	async _handle(e, t) {
		let n, r;
		try {
			let n = [t.fetch(e)];
			if (this._networkTimeoutSeconds) {
				let e = l(this._networkTimeoutSeconds * 1e3);
				n.push(e);
			}
			if (r = await Promise.race(n), !r) throw Error(`Timed out the network response after ${this._networkTimeoutSeconds} seconds.`);
		} catch (e) {
			e instanceof Error && (n = e);
		}
		if (!r) throw new s("no-response", {
			url: e.url,
			error: n
		});
		return r;
	}
}, J = (e) => e && typeof e == "object" ? e : { handle: e }, Y = class {
	handler;
	match;
	method;
	catchHandler;
	constructor(e, t, n = "GET") {
		this.handler = J(t), this.match = e, this.method = n;
	}
	setCatchHandler(e) {
		this.catchHandler = J(e);
	}
}, Ce = class e extends G {
	_fallbackToNetwork;
	static defaultPrecacheCacheabilityPlugin = { async cacheWillUpdate({ response: e }) {
		return !e || e.status >= 400 ? null : e;
	} };
	static copyRedirectedCacheableResponsesPlugin = { async cacheWillUpdate({ response: e }) {
		return e.redirected ? await me(e) : e;
	} };
	constructor(t = {}) {
		t.cacheName = r.getPrecacheName(t.cacheName), super(t), this._fallbackToNetwork = t.fallbackToNetwork !== !1, this.plugins.push(e.copyRedirectedCacheableResponsesPlugin);
	}
	async _handle(e, t) {
		return await t.getPreloadResponse() || await t.cacheMatch(e) || (t.event && t.event.type === "install" ? await this._handleInstall(e, t) : await this._handleFetch(e, t));
	}
	async _handleFetch(e, t) {
		let n, r = t.params || {};
		if (this._fallbackToNetwork) {
			let i = r.integrity, a = e.integrity, o = !a || a === i;
			n = await t.fetch(new Request(e, { integrity: e.mode === "no-cors" ? void 0 : a || i })), i && o && e.mode !== "no-cors" && (this._useDefaultCacheabilityPluginIfNeeded(), await t.cachePut(e, n.clone()));
		} else throw new s("missing-precache-entry", {
			cacheName: this.cacheName,
			url: e.url
		});
		return n;
	}
	async _handleInstall(e, t) {
		this._useDefaultCacheabilityPluginIfNeeded();
		let n = await t.fetch(e);
		if (!await t.cachePut(e, n.clone())) throw new s("bad-precaching-response", {
			url: e.url,
			status: n.status
		});
		return n;
	}
	_useDefaultCacheabilityPluginIfNeeded() {
		let t = null, n = 0;
		for (let [r, i] of this.plugins.entries()) i !== e.copyRedirectedCacheableResponsesPlugin && (i === e.defaultPrecacheCacheabilityPlugin && (t = r), i.cacheWillUpdate && n++);
		n === 0 ? this.plugins.push(e.defaultPrecacheCacheabilityPlugin) : n > 1 && t !== null && this.plugins.splice(t, 1);
	}
}, we = class extends Y {
	_allowlist;
	_denylist;
	constructor(e, { allowlist: t = [/./], denylist: n = [] } = {}) {
		super((e) => this._match(e), e), this._allowlist = t, this._denylist = n;
	}
	_match({ url: e, request: t }) {
		if (t && t.mode !== "navigate") return !1;
		let n = e.pathname + e.search;
		for (let e of this._denylist) if (e.test(n)) return !1;
		return !!this._allowlist.some((e) => e.test(n));
	}
}, Te = () => !!self.registration?.navigationPreload, Ee = (e) => {
	Te() && self.addEventListener("activate", (t) => {
		t.waitUntil(self.registration.navigationPreload.enable().then(() => {
			e && self.registration.navigationPreload.setHeaderValue(e);
		}));
	});
}, De = (e, t = []) => {
	for (let n of [...e.searchParams.keys()]) t.some((e) => e.test(n)) && e.searchParams.delete(n);
	return e;
};
function* Oe(e, { directoryIndex: t = "index.html", ignoreURLParametersMatching: n = [/^utm_/, /^fbclid$/], cleanURLs: r = !0, urlManipulation: i } = {}) {
	let a = new URL(e, location.href);
	a.hash = "", yield a.href;
	let o = De(a, n);
	if (yield o.href, t && o.pathname.endsWith("/")) {
		let e = new URL(o.href);
		e.pathname += t, yield e.href;
	}
	if (r) {
		let e = new URL(o.href);
		e.pathname += ".html", yield e.href;
	}
	if (i) {
		let e = i({ url: a });
		for (let t of e) yield t.href;
	}
}
var ke = class extends Y {
	constructor(e, t, n) {
		super(({ url: t }) => {
			let n = e.exec(t.href);
			if (n && (t.origin === location.origin || n.index === 0)) return n.slice(1);
		}, t, n);
	}
}, Ae = (e) => {
	r.updateDetails(e);
}, je = "__WB_REVISION__", Me = (e) => {
	if (!e) throw new s("add-to-cache-list-unexpected-type", { entry: e });
	if (typeof e == "string") {
		let t = new URL(e, location.href);
		return {
			cacheKey: t.href,
			url: t.href
		};
	}
	let { revision: t, url: n } = e;
	if (!n) throw new s("add-to-cache-list-unexpected-type", { entry: e });
	if (!t) {
		let e = new URL(n, location.href);
		return {
			cacheKey: e.href,
			url: e.href
		};
	}
	let r = new URL(n, location.href), i = new URL(n, location.href);
	return r.searchParams.set(je, t), {
		cacheKey: r.href,
		url: i.href
	};
}, Ne = class {
	updatedURLs = [];
	notUpdatedURLs = [];
	handlerWillStart = async ({ request: e, state: t }) => {
		t && (t.originalRequest = e);
	};
	cachedResponseWillBeUsed = async ({ event: e, state: t, cachedResponse: n }) => {
		if (e.type === "install" && t?.originalRequest && t.originalRequest instanceof Request) {
			let e = t.originalRequest.url;
			n ? this.notUpdatedURLs.push(e) : this.updatedURLs.push(e);
		}
		return n;
	};
}, Pe = (e, t, n) => {
	if (typeof e == "string") {
		let r = new URL(e, location.href);
		return new Y(({ url: e }) => e.href === r.href, t, n);
	}
	if (e instanceof RegExp) return new ke(e, t, n);
	if (typeof e == "function") return new Y(e, t, n);
	if (e instanceof Y) return e;
	throw new s("unsupported-route-type", {
		moduleName: "serwist",
		funcName: "parseRoute",
		paramName: "capture"
	});
}, Fe = async (e, t, n) => {
	let r = t.map((e, t) => ({
		index: t,
		item: e
	})), i = async () => {
		let e = [];
		for (;;) {
			let t = r.pop();
			if (!t) return e;
			let i = await n(t.item);
			e.push({
				result: i,
				index: t.index
			});
		}
	}, a = Array(r.length);
	for (let t of await Promise.all(Array.from({ length: e }, i))) for (let e of t) a[e.index] = e.result;
	return a;
};
typeof navigator < "u" && /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
var Ie = "serwist-expiration", X = "cache-entries", Z = (e) => {
	let t = new URL(e, location.href);
	return t.hash = "", t.href;
}, Le = class {
	_cacheName;
	_db = null;
	constructor(e) {
		this._cacheName = e;
	}
	_getId(e) {
		return `${this._cacheName}|${Z(e)}`;
	}
	_upgradeDb(e) {
		let t = e.createObjectStore(X, { keyPath: "id" });
		t.createIndex("cacheName", "cacheName", { unique: !1 }), t.createIndex("timestamp", "timestamp", { unique: !1 });
	}
	_upgradeDbAndDeleteOldDbs(e) {
		this._upgradeDb(e), this._cacheName && ce(this._cacheName);
	}
	async setTimestamp(e, t) {
		e = Z(e);
		let n = {
			id: this._getId(e),
			cacheName: this._cacheName,
			url: e,
			timestamp: t
		}, r = (await this.getDb()).transaction(X, "readwrite", { durability: "relaxed" });
		await r.store.put(n), await r.done;
	}
	async getTimestamp(e) {
		return (await (await this.getDb()).get(X, this._getId(e)))?.timestamp;
	}
	async expireEntries(e, t) {
		let n = await (await this.getDb()).transaction(X, "readwrite").store.index("timestamp").openCursor(null, "prev"), r = [], i = 0;
		for (; n;) {
			let a = n.value;
			a.cacheName === this._cacheName && (e && a.timestamp < e || t && i >= t ? (n.delete(), r.push(a.url)) : i++), n = await n.continue();
		}
		return r;
	}
	async getDb() {
		return this._db ||= await O(Ie, 1, { upgrade: this._upgradeDbAndDeleteOldDbs.bind(this) }), this._db;
	}
}, Re = class {
	_isRunning = !1;
	_rerunRequested = !1;
	_maxEntries;
	_maxAgeSeconds;
	_matchOptions;
	_cacheName;
	_timestampModel;
	constructor(e, t = {}) {
		this._maxEntries = t.maxEntries, this._maxAgeSeconds = t.maxAgeSeconds, this._matchOptions = t.matchOptions, this._cacheName = e, this._timestampModel = new Le(e);
	}
	async expireEntries() {
		if (this._isRunning) {
			this._rerunRequested = !0;
			return;
		}
		this._isRunning = !0;
		let e = this._maxAgeSeconds ? Date.now() - this._maxAgeSeconds * 1e3 : 0, t = await this._timestampModel.expireEntries(e, this._maxEntries), n = await self.caches.open(this._cacheName);
		for (let e of t) await n.delete(e, this._matchOptions);
		this._isRunning = !1, this._rerunRequested && (this._rerunRequested = !1, this.expireEntries());
	}
	async updateTimestamp(e) {
		await this._timestampModel.setTimestamp(e, Date.now());
	}
	async isURLExpired(e) {
		if (!this._maxAgeSeconds) return !1;
		let t = await this._timestampModel.getTimestamp(e), n = Date.now() - this._maxAgeSeconds * 1e3;
		return t === void 0 || t < n;
	}
	async delete() {
		this._rerunRequested = !1, await this._timestampModel.expireEntries(Infinity);
	}
}, ze = (e) => {
	u.add(e);
}, Be = class {
	_config;
	_cacheExpirations;
	constructor(e = {}) {
		this._config = e, this._cacheExpirations = /* @__PURE__ */ new Map(), this._config.maxAgeFrom || (this._config.maxAgeFrom = "last-fetched"), this._config.purgeOnQuotaError && ze(() => this.deleteCacheAndMetadata());
	}
	_getCacheExpiration(e) {
		if (e === r.getRuntimeName()) throw new s("expire-custom-caches-only");
		let t = this._cacheExpirations.get(e);
		return t || (t = new Re(e, this._config), this._cacheExpirations.set(e, t)), t;
	}
	cachedResponseWillBeUsed({ event: e, cacheName: t, request: n, cachedResponse: r }) {
		if (!r) return null;
		let i = this._isResponseDateFresh(r), a = this._getCacheExpiration(t), o = this._config.maxAgeFrom === "last-used", s = (async () => {
			o && await a.updateTimestamp(n.url), await a.expireEntries();
		})();
		try {
			e.waitUntil(s);
		} catch {}
		return i ? r : null;
	}
	_isResponseDateFresh(e) {
		if (this._config.maxAgeFrom === "last-used") return !0;
		let t = Date.now();
		if (!this._config.maxAgeSeconds) return !0;
		let n = this._getDateHeaderTimestamp(e);
		return n === null || n >= t - this._config.maxAgeSeconds * 1e3;
	}
	_getDateHeaderTimestamp(e) {
		if (!e.headers.has("date")) return null;
		let t = e.headers.get("date"), n = new Date(t).getTime();
		return Number.isNaN(n) ? null : n;
	}
	async cacheDidUpdate({ cacheName: e, request: t }) {
		let n = this._getCacheExpiration(e);
		await n.updateTimestamp(t.url), await n.expireEntries();
	}
	async deleteCacheAndMetadata() {
		for (let [e, t] of this._cacheExpirations) await self.caches.delete(e), await t.delete();
		this._cacheExpirations = /* @__PURE__ */ new Map();
	}
}, Ve = "serwist-google-analytics", He = 2880, Q = /^\/(\w+\/)?collect/, Ue = (e) => async ({ queue: t }) => {
	let n;
	for (; n = await t.shiftRequest();) {
		let { request: r, timestamp: i } = n, a = new URL(r.url);
		try {
			let t = r.method === "POST" ? new URLSearchParams(await r.clone().text()) : a.searchParams, n = i - (Number(t.get("qt")) || 0), o = Date.now() - n;
			if (t.set("qt", String(o)), e.parameterOverrides) for (let n of Object.keys(e.parameterOverrides)) {
				let r = e.parameterOverrides[n];
				t.set(n, r);
			}
			typeof e.hitFilter == "function" && e.hitFilter.call(null, t), await fetch(new Request(a.origin + a.pathname, {
				body: t.toString(),
				method: "POST",
				mode: "cors",
				credentials: "omit",
				headers: { "Content-Type": "text/plain" }
			}));
		} catch (e) {
			throw await t.unshiftRequest(n), e;
		}
	}
}, We = (e) => {
	let t = ({ url: e }) => e.hostname === "www.google-analytics.com" && Q.test(e.pathname), n = new q({ plugins: [e] });
	return [new Y(t, n, "GET"), new Y(t, n, "POST")];
}, Ge = (e) => new Y(({ url: e }) => e.hostname === "www.google-analytics.com" && e.pathname === "/analytics.js", new K({ cacheName: e }), "GET"), Ke = (e) => new Y(({ url: e }) => e.hostname === "www.googletagmanager.com" && e.pathname === "/gtag/js", new K({ cacheName: e }), "GET"), qe = (e) => new Y(({ url: e }) => e.hostname === "www.googletagmanager.com" && e.pathname === "/gtm.js", new K({ cacheName: e }), "GET"), $ = ({ serwist: e, cacheName: t, ...n }) => {
	let i = r.getGoogleAnalyticsName(t), a = new xe(Ve, {
		maxRetentionTime: He,
		onSync: Ue(n)
	}), o = [
		qe(i),
		Ge(i),
		Ke(i),
		...We(a)
	];
	for (let t of o) e.registerRoute(t);
}, Je = class {
	_fallbackUrls;
	_serwist;
	constructor({ fallbackUrls: e, serwist: t }) {
		this._fallbackUrls = e, this._serwist = t;
	}
	async handlerDidError(e) {
		for (let t of this._fallbackUrls) if (typeof t == "string") {
			let e = await this._serwist.matchPrecache(t);
			if (e !== void 0) return e;
		} else if (t.matcher(e)) {
			let e = await this._serwist.matchPrecache(t.url);
			if (e !== void 0) return e;
		}
	}
}, Ye = class extends G {
	async _handle(e, t) {
		let n = await t.cacheMatch(e), r;
		if (!n) try {
			n = await t.fetchAndCachePut(e);
		} catch (e) {
			e instanceof Error && (r = e);
		}
		if (!n) throw new s("no-response", {
			url: e.url,
			error: r
		});
		return n;
	}
}, Xe = class extends G {
	constructor(e = {}) {
		super(e), this.plugins.some((e) => "cacheWillUpdate" in e) || this.plugins.unshift(U);
	}
	async _handle(e, t) {
		let n = t.fetchAndCachePut(e).catch(() => {});
		t.waitUntil(n);
		let r = await t.cacheMatch(e), i;
		if (!r) try {
			r = await n;
		} catch (e) {
			e instanceof Error && (i = e);
		}
		if (!r) throw new s("no-response", {
			url: e.url,
			error: i
		});
		return r;
	}
}, Ze = class extends Y {
	constructor(e, t) {
		super(({ request: n }) => {
			let r = e.getUrlsToPrecacheKeys();
			for (let i of Oe(n.url, t)) {
				let t = r.get(i);
				if (t) return {
					cacheKey: t,
					integrity: e.getIntegrityForPrecacheKey(t)
				};
			}
		}, e.precacheStrategy);
	}
}, Qe = class {
	_precacheController;
	constructor({ precacheController: e }) {
		this._precacheController = e;
	}
	cacheKeyWillBeUsed = async ({ request: e, params: t }) => {
		let n = t?.cacheKey || this._precacheController.getPrecacheKeyForUrl(e.url);
		return n ? new Request(n, { headers: e.headers }) : e;
	};
}, $e = (e, t = {}) => {
	let { cacheName: n, plugins: i = [], fetchOptions: a, matchOptions: o, fallbackToNetwork: s, directoryIndex: c, ignoreURLParametersMatching: l, cleanURLs: u, urlManipulation: d, cleanupOutdatedCaches: f, concurrency: p = 10, navigateFallback: m, navigateFallbackAllowlist: h, navigateFallbackDenylist: g } = t ?? {};
	return {
		precacheStrategyOptions: {
			cacheName: r.getPrecacheName(n),
			plugins: [...i, new Qe({ precacheController: e })],
			fetchOptions: a,
			matchOptions: o,
			fallbackToNetwork: s
		},
		precacheRouteOptions: {
			directoryIndex: c,
			ignoreURLParametersMatching: l,
			cleanURLs: u,
			urlManipulation: d
		},
		precacheMiscOptions: {
			cleanupOutdatedCaches: f,
			concurrency: p,
			navigateFallback: m,
			navigateFallbackAllowlist: h,
			navigateFallbackDenylist: g
		}
	};
}, et = class {
	_urlsToCacheKeys = /* @__PURE__ */ new Map();
	_urlsToCacheModes = /* @__PURE__ */ new Map();
	_cacheKeysToIntegrities = /* @__PURE__ */ new Map();
	_concurrentPrecaching;
	_precacheStrategy;
	_routes;
	_defaultHandlerMap;
	_catchHandler;
	_requestRules;
	constructor({ precacheEntries: e, precacheOptions: t, skipWaiting: n = !1, importScripts: r, navigationPreload: i = !1, cacheId: a, clientsClaim: o = !1, runtimeCaching: s, offlineAnalyticsConfig: c, disableDevLogs: l = !1, fallbacks: u, requestRules: d } = {}) {
		let { precacheStrategyOptions: f, precacheRouteOptions: p, precacheMiscOptions: m } = $e(this, t);
		if (this._concurrentPrecaching = m.concurrency, this._precacheStrategy = new Ce(f), this._routes = /* @__PURE__ */ new Map(), this._defaultHandlerMap = /* @__PURE__ */ new Map(), this._requestRules = d, this.handleInstall = this.handleInstall.bind(this), this.handleActivate = this.handleActivate.bind(this), this.handleFetch = this.handleFetch.bind(this), this.handleCache = this.handleCache.bind(this), r && r.length > 0 && self.importScripts(...r), i && Ee(), a !== void 0 && Ae({ prefix: a }), n ? self.skipWaiting() : self.addEventListener("message", (e) => {
			e.data && e.data.type === "SKIP_WAITING" && self.skipWaiting();
		}), o && ee(), e && e.length > 0 && this.addToPrecacheList(e), m.cleanupOutdatedCaches && _(f.cacheName), this.registerRoute(new Ze(this, p)), m.navigateFallback && this.registerRoute(new we(this.createHandlerBoundToUrl(m.navigateFallback), {
			allowlist: m.navigateFallbackAllowlist,
			denylist: m.navigateFallbackDenylist
		})), c !== void 0 && (typeof c == "boolean" ? c && $({ serwist: this }) : $({
			...c,
			serwist: this
		})), s !== void 0) {
			if (u !== void 0) {
				let e = new Je({
					fallbackUrls: u.entries,
					serwist: this
				});
				s.forEach((t) => {
					t.handler instanceof G && !t.handler.plugins.some((e) => "handlerDidError" in e) && t.handler.plugins.push(e);
				});
			}
			for (let e of s) this.registerCapture(e.matcher, e.handler, e.method);
		}
		l && he();
	}
	get precacheStrategy() {
		return this._precacheStrategy;
	}
	get routes() {
		return this._routes;
	}
	addEventListeners() {
		self.addEventListener("install", this.handleInstall), self.addEventListener("activate", this.handleActivate), self.addEventListener("fetch", this.handleFetch), self.addEventListener("message", this.handleCache);
	}
	addToPrecacheList(e) {
		let t = [];
		for (let n of e) {
			typeof n == "string" ? t.push(n) : n && !n.integrity && n.revision === void 0 && t.push(n.url);
			let { cacheKey: e, url: r } = Me(n), i = typeof n != "string" && n.revision ? "reload" : "default";
			if (this._urlsToCacheKeys.has(r) && this._urlsToCacheKeys.get(r) !== e) throw new s("add-to-cache-list-conflicting-entries", {
				firstEntry: this._urlsToCacheKeys.get(r),
				secondEntry: e
			});
			if (typeof n != "string" && n.integrity) {
				if (this._cacheKeysToIntegrities.has(e) && this._cacheKeysToIntegrities.get(e) !== n.integrity) throw new s("add-to-cache-list-conflicting-integrities", { url: r });
				this._cacheKeysToIntegrities.set(e, n.integrity);
			}
			this._urlsToCacheKeys.set(r, e), this._urlsToCacheModes.set(r, i);
		}
		if (t.length > 0) {
			let e = `Serwist is precaching URLs without revision info: ${t.join(", ")}\nThis is generally NOT safe. Learn more at https://bit.ly/wb-precache`;
			console.warn(e);
		}
	}
	handleInstall(e) {
		return this.registerRequestRules(e), v(e, async () => {
			let t = new Ne();
			this.precacheStrategy.plugins.push(t), await Fe(this._concurrentPrecaching, Array.from(this._urlsToCacheKeys.entries()), async ([t, n]) => {
				let r = this._cacheKeysToIntegrities.get(n), i = this._urlsToCacheModes.get(t), a = new Request(t, {
					integrity: r,
					cache: i,
					credentials: "same-origin"
				});
				await Promise.all(this.precacheStrategy.handleAll({
					event: e,
					request: a,
					url: new URL(a.url),
					params: { cacheKey: n }
				}));
			});
			let { updatedURLs: n, notUpdatedURLs: r } = t;
			return {
				updatedURLs: n,
				notUpdatedURLs: r
			};
		});
	}
	async registerRequestRules(e) {
		if (this._requestRules && e?.addRoutes) try {
			await e.addRoutes(this._requestRules), this._requestRules = void 0;
		} catch (e) {
			throw e;
		}
	}
	handleActivate(e) {
		return v(e, async () => {
			let e = await self.caches.open(this.precacheStrategy.cacheName), t = await e.keys(), n = new Set(this._urlsToCacheKeys.values()), r = [];
			for (let i of t) n.has(i.url) || (await e.delete(i), r.push(i.url));
			return { deletedCacheRequests: r };
		});
	}
	handleFetch(e) {
		let { request: t } = e, n = this.handleRequest({
			request: t,
			event: e
		});
		n && e.respondWith(n);
	}
	handleCache(e) {
		if (e.data && e.data.type === "CACHE_URLS") {
			let { payload: t } = e.data, n = Promise.all(t.urlsToCache.map((t) => {
				let n;
				return n = typeof t == "string" ? new Request(t) : new Request(...t), this.handleRequest({
					request: n,
					event: e
				});
			}));
			e.waitUntil(n), e.ports?.[0] && n.then(() => e.ports[0].postMessage(!0));
		}
	}
	setDefaultHandler(e, t = "GET") {
		this._defaultHandlerMap.set(t, J(e));
	}
	setCatchHandler(e) {
		this._catchHandler = J(e);
	}
	registerCapture(e, t, n) {
		let r = Pe(e, t, n);
		return this.registerRoute(r), r;
	}
	registerRoute(e) {
		this._routes.has(e.method) || this._routes.set(e.method, []), this._routes.get(e.method).push(e);
	}
	unregisterRoute(e) {
		if (!this._routes.has(e.method)) throw new s("unregister-route-but-not-found-with-method", { method: e.method });
		let t = this._routes.get(e.method).indexOf(e);
		if (t > -1) this._routes.get(e.method).splice(t, 1);
		else throw new s("unregister-route-route-not-registered");
	}
	getUrlsToPrecacheKeys() {
		return this._urlsToCacheKeys;
	}
	getPrecachedUrls() {
		return [...this._urlsToCacheKeys.keys()];
	}
	getPrecacheKeyForUrl(e) {
		let t = new URL(e, location.href);
		return this._urlsToCacheKeys.get(t.href);
	}
	getIntegrityForPrecacheKey(e) {
		return this._cacheKeysToIntegrities.get(e);
	}
	async matchPrecache(e) {
		let t = e instanceof Request ? e.url : e, n = this.getPrecacheKeyForUrl(t);
		if (n) return (await self.caches.open(this.precacheStrategy.cacheName)).match(n);
	}
	createHandlerBoundToUrl(e) {
		let t = this.getPrecacheKeyForUrl(e);
		if (!t) throw new s("non-precached-url", { url: e });
		return (n) => (n.request = new Request(e), n.params = {
			cacheKey: t,
			...n.params
		}, this.precacheStrategy.handle(n));
	}
	handleRequest({ request: e, event: t }) {
		let n = new URL(e.url, location.href);
		if (!n.protocol.startsWith("http")) return;
		let r = n.origin === location.origin, { params: i, route: a } = this.findMatchingRoute({
			event: t,
			request: e,
			sameOrigin: r,
			url: n
		}), o = a?.handler, s = e.method;
		if (!o && this._defaultHandlerMap.has(s) && (o = this._defaultHandlerMap.get(s)), !o) return;
		let c;
		try {
			c = o.handle({
				url: n,
				request: e,
				event: t,
				params: i
			});
		} catch (e) {
			c = Promise.reject(e);
		}
		let l = a?.catchHandler;
		return c instanceof Promise && (this._catchHandler || l) && (c = c.catch(async (r) => {
			if (l) try {
				return await l.handle({
					url: n,
					request: e,
					event: t,
					params: i
				});
			} catch (e) {
				e instanceof Error && (r = e);
			}
			if (this._catchHandler) return this._catchHandler.handle({
				url: n,
				request: e,
				event: t
			});
			throw r;
		})), c;
	}
	findMatchingRoute({ url: e, sameOrigin: t, request: n, event: r }) {
		let i = this._routes.get(n.method) || [];
		for (let a of i) {
			let i, o = a.match({
				url: e,
				sameOrigin: t,
				request: n,
				event: r
			});
			if (o) return i = o, (Array.isArray(i) && i.length === 0 || o.constructor === Object && Object.keys(o).length === 0 || typeof o == "boolean") && (i = void 0), {
				route: a,
				params: i
			};
		}
		return {};
	}
}, tt = new Xe({ cacheName: "external" }), nt = new Ye({
	cacheName: "external-static",
	plugins: [new Be({
		maxEntries: 4,
		maxAgeSeconds: 31536e3,
		maxAgeFrom: "last-used"
	})]
});
new et({
	precacheEntries: [{"url":"web-app-manifest-maskable-512x512.png","revision":"5e8340221f5cb0e48c4dee50754d2f1f"},{"url":"web-app-manifest-512x512.png","revision":"43dcb74d92ee76d395543b5945c11751"},{"url":"web-app-manifest-192x192.png","revision":"1e0444b1d79d5f0327cb719a3764f54d"},{"url":"sitemap.xml","revision":"eb0e65ff54581db3e66dc9392208d24e"},{"url":"site.webmanifest","revision":"de5ff3bc533f821b0a9fccb590264eea"},{"url":"robots.txt","revision":"521b6aff7a4086393ae622e7cbd5d997"},{"url":"opengraph-image.png","revision":"dc97743f745c6c98b36563d822eeca4b"},{"url":"favicon.svg","revision":"03a60c002e1f68767874b62e972d4587"},{"url":"favicon.ico","revision":"2313ee5e4194cb80bd7c915068f0ac43"},{"url":"favicon-96x96.png","revision":"ec11245acbaf0066cc197b387198b624"},{"url":"apple-touch-icon.png","revision":"781a4717962656bfda4c6a90cd954ea9"},{"url":"VarelaRound.ttf","revision":"3c3c18c24b0bd85a303bc3f2581d53fc"},{"url":"RobotoMono.ttf","revision":"336102a48d996db3d945a346b1790b1f"},{"url":"skin/sounds/hitsounds/tock-2.wav","revision":"7d9c2e8354e6536d528466718b7b1507"},{"url":"skin/sounds/hitsounds/tock-1.ogg","revision":"ecac391cb47197e218497d095e05c595"},{"url":"skin/sounds/hitsounds/snap-1.wav","revision":"d29dd5ac9c33abd91e2484c02571624e"},{"url":"skin/sounds/hitsounds/clack-1.ogg","revision":"efa4855dd453890531ef0330add4ec5a"},{"url":"skin/sounds/fail/power-down-1.mp3","revision":"019ff91cdbf8d6bb910fb58521b06ec7"},{"url":"skin/sounds/applause/applause-1.mp3","revision":"890f687a352fac02544e48a812fd2efd"},{"url":"skin/judgements-osuStable/mania-hit50.png","revision":"c60b770b2f123a5290c9a01c45048955"},{"url":"skin/judgements-osuStable/mania-hit300g.png","revision":"c2fc3a945ebfe984c9a2a5e9ef7638f1"},{"url":"skin/judgements-osuStable/mania-hit300.png","revision":"4ae776e71fa8cf23b701dea54a60705a"},{"url":"skin/judgements-osuStable/mania-hit200.png","revision":"811d49e43b3237362c6f4c4727aef255"},{"url":"skin/judgements-osuStable/mania-hit100.png","revision":"916c532d71b39ad1306c8e637150e221"},{"url":"skin/judgements-osuStable/mania-hit0.png","revision":"28c4262f753d6e4e04716b740da81741"},{"url":"skin/judgements-fnf/mania-hit50.png","revision":"59f73860b7ac6026121818c9dffee478"},{"url":"skin/judgements-fnf/mania-hit300g.png","revision":"aa5c18d7347ed580e2f68f8576043b66"},{"url":"skin/judgements-fnf/mania-hit300.png","revision":"168a6cd1a11b24b24c7dac1bcde9df23"},{"url":"skin/judgements-fnf/mania-hit200.png","revision":"caeec6439ce04077540ee4b0570169b9"},{"url":"skin/judgements-fnf/mania-hit100.png","revision":"6e91701b62cad04880bddc2f1d4de35d"},{"url":"skin/judgements-fnf/mania-hit0.png","revision":"3db4907066541d221129e947ea089008"},{"url":"skin/judgements-chocolate/mania-hit50.png","revision":"cf5404c9eb8b6a7dbdf79b987ad65ba3"},{"url":"skin/judgements-chocolate/mania-hit300g.png","revision":"11c3897805293040407d3aae0d7d42b0"},{"url":"skin/judgements-chocolate/mania-hit300.png","revision":"466ba7201dc02ee8f80644512cd45667"},{"url":"skin/judgements-chocolate/mania-hit200.png","revision":"8926f79c94a3af07996e018c804b400e"},{"url":"skin/judgements-chocolate/mania-hit100.png","revision":"ec2009e24380163c2be0b153cc2d9a52"},{"url":"skin/judgements-chocolate/mania-hit0.png","revision":"b5906fe7751d86fb83eed5079222498d"},{"url":"skin/judgements-bangDream/mania-hit50.png","revision":"f85335acf5245617fb90b51725046f51"},{"url":"skin/judgements-bangDream/mania-hit300g.png","revision":"3274ba41a28a76d030f1d529509b243c"},{"url":"skin/judgements-bangDream/mania-hit300.png","revision":"95d46d62bf4520a1713760161579b35f"},{"url":"skin/judgements-bangDream/mania-hit200.png","revision":"5321905d49f642f0880c67112652e6e7"},{"url":"skin/judgements-bangDream/mania-hit100.png","revision":"bad86e6e14dbea6a15fe92adcffd16c3"},{"url":"skin/judgements-bangDream/mania-hit0.png","revision":"f821d37fd3b779d9d8ccce9270614088"},{"url":"skin/judgements-azureSnowfall/mania-hit50.png","revision":"ac2b6e233641036223e862c9018627b1"},{"url":"skin/judgements-azureSnowfall/mania-hit300g.png","revision":"63f38a4e5631153909cbce1c32c0ec8a"},{"url":"skin/judgements-azureSnowfall/mania-hit300.png","revision":"e7f42901dabe38e51798e54d7e4de67b"},{"url":"skin/judgements-azureSnowfall/mania-hit200.png","revision":"2e71cdc401ec78f316974db0910a8302"},{"url":"skin/judgements-azureSnowfall/mania-hit100.png","revision":"aa112f8c396a437629e5166053063cf9"},{"url":"skin/judgements-azureSnowfall/mania-hit0.png","revision":"e06a32378131df60ef945afe74d74de4"},{"url":"screenshots/mobile-home.png","revision":"227d0d156ab441b8af5bb6de72b20107"},{"url":"screenshots/mobile-gameplay.png","revision":"0bb16d3c811fe17725a61dd10f1be8dc"},{"url":"screenshots/desktop-home.png","revision":"3d69f616835811bafa71db6c66dc64b8"},{"url":"screenshots/desktop-gameplay.png","revision":"69d8a4b444b7ec450905936691fe6b38"},{"url":"assets/webworkerAll-DSyvakv1.js","revision":"682793def2d2c564f2a039e6b9b022da"},{"url":"assets/updates-YsT6-40U.js","revision":"e88da3db25d3da8296118c878dccc8d5"},{"url":"assets/textLink-BlrRM9Ae.js","revision":"d742db9982cf69cca5dd7c2ba9f71f6b"},{"url":"assets/routes-CgcNiQW3.js","revision":"1bcad8e063f512e8c1d800b287b353c4"},{"url":"assets/rolldown-runtime-XKyaHtl9.js","revision":"71e3a2b84b796e5fd8dce0bc5819c147"},{"url":"assets/init-Cd_5n0O3.js","revision":"4667731cf50d1f0b47673a92ffc779e2"},{"url":"assets/index-Be_afNtG.js","revision":"db525018ba01b54c0cf0ac6d51f873ea"},{"url":"assets/globals-fhUU7axs.css","revision":"1372117dcfa111a411fa4e667a857780"},{"url":"assets/getTextureBatchBindGroup-BqnCwvLG.js","revision":"2c6d6320c1e235e23bfd5109100cb61b"},{"url":"assets/getTexelRangeRects-CSgN3BDp.js","revision":"6cf020593889c79f9f4fcdac4672a3bd"},{"url":"assets/footer-DkW8KjXr.js","revision":"4d7764985066c08ea7ca152d6c9a02d6"},{"url":"assets/faq-Brh5tGeU.js","revision":"aa1715caacf989075539e136378d1733"},{"url":"assets/canvasUtils-BTeNVrkD.js","revision":"04eecfafda012fa485f784677f0fe542"},{"url":"assets/browserAll-CK2WMiIh.js","revision":"a2410d72745bacbc2235f15c15c39183"},{"url":"assets/accordion-ClpA8NmM.js","revision":"1161e48d987d9fbb744a996bb31f6a81"},{"url":"assets/___shell-DJ7LAi8J.js","revision":"68cc1586fff493148f2deebdf7aaefe3"},{"url":"assets/WebGPURenderer-Cg0YALJ3.js","revision":"87b19b8d79f1e229e92b5c5ee31ecb9d"},{"url":"assets/WebGLRenderer-Bwkbm9wo.js","revision":"9068fad68b91ea144c7ecb5c10ff7335"},{"url":"assets/StreamSaver-DhFfG1Gb.js","revision":"8ac7508286d6bd0cf3550901d5d44ee9"},{"url":"assets/RenderTargetSystem-PWSqO0n-.js","revision":"35c7a73dc94d0d3ce8e8bc4be184928b"},{"url":"assets/GraphicsContext-DepA9FG-.js","revision":"fb728a4c4ed2259685d1564ce9643427"},{"url":"assets/Geometry-D4I7GmF1.js","revision":"6b6000a039975ce7dd1f91aab1416496"},{"url":"assets/GCManagedHash-BEvuS3lH.js","revision":"783ab81bfdbc66d2077a0d4ccf3260d5"},{"url":"assets/Filter-CRNquZkD.js","revision":"47fec1784b1933ed5d8d809fdb607105"},{"url":"assets/CanvasRenderer-Ci3an_VJ.js","revision":"6e6a329e0ea5f9af5843e12b6fbfe233"},{"url":"assets/Cache-fi5tl8QA.js","revision":"639de7d02f3536015197fdeeb1e2e139"},{"url":"assets/BitmapFont-CO0zyCQW.js","revision":"3472c2bd02015f74d79baa511cf3e74c"},{"revision":"1797690512951","url":"/_shell.html"}],
	skipWaiting: !0,
	clientsClaim: !0,
	navigationPreload: !0,
	runtimeCaching: [
		{
			matcher: ({ request: e }) => e.destination === "document",
			handler: new q()
		},
		{
			matcher: /^https:\/\/(?:fonts\.googleapis\.com|.*onrender.com|gist.githubusercontent.com)\/.*/i,
			handler: tt
		},
		{
			matcher: /^https:\/\/fonts\.gstatic\.com\/.*/i,
			handler: nt
		}
	],
	fallbacks: { entries: [{
		matcher: ({ request: e }) => e.destination === "document",
		url: "/_shell.html"
	}] }
}).addEventListeners();
