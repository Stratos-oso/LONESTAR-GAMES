import http from "node:http";

const PORT = process.env.PORT || 3000;
const OSU_API = "https://osu.ppy.sh";

const CLIENT_ID = process.env.OSU_API_CLIENT_ID;
const CLIENT_SECRET = process.env.OSU_API_CLIENT_SECRET;

const allowedOrigins = (
  process.env.CORS_ORIGINS ||
  "https://stratos-oso.github.io,https://lonestargames.vercel.app"
)
  .split(",")
  .map((origin) => origin.trim());

const allowedDownloadHosts = (
  process.env.ALLOWED_BEATMAP_HOSTS || ""
)
  .split(",")
  .map((host) => host.trim().toLowerCase())
  .filter(Boolean);

const cache = new Map();
const requests = new Map();

let accessToken = null;
let tokenExpiresAt = 0;

function corsHeaders(origin) {
  const allowed = allowedOrigins.includes(origin);

  return {
    "Access-Control-Allow-Origin": allowed ? origin : "null",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Credentials": "true",
    "Access-Control-Expose-Headers": "Content-Disposition",
    "Vary": "Origin"
  };
}

function send(res, status, data, origin) {
  res.writeHead(status, {
    ...corsHeaders(origin),
    "Content-Type": "application/json",
    "Cache-Control": "no-store"
  });

  res.end(JSON.stringify(data));
}

function trimBeatmapSet(set) {
  return {
    artist: set.artist,
    artist_unicode: set.artist_unicode,
    creator: set.creator,
    id: set.id,
    nsfw: set.nsfw,
    offset: set.offset,
    status: set.status,
    title: set.title,
    title_unicode: set.title_unicode,
    user_id: set.user_id,
    track_id: set.track_id,
    play_count: set.play_count,
    favourite_count: set.favourite_count,
    rating: set.rating,
    genre_id: set.genre_id,
    language_id: set.language_id,
    beatmaps: (set.beatmaps || []).map((beatmap) => ({
      beatmapset_id: beatmap.beatmapset_id,
      difficulty_rating: beatmap.difficulty_rating,
      id: beatmap.id,
      mode: beatmap.mode,
      total_length: beatmap.total_length,
      user_id: beatmap.user_id,
      version: beatmap.version,
      bpm: beatmap.bpm,
      cs: beatmap.cs,
      accuracy: beatmap.accuracy,
      drain: beatmap.drain,
      count_circles: beatmap.count_circles,
      count_sliders: beatmap.count_sliders
    }))
  };
}

async function getAccessToken() {
  if (accessToken && Date.now() < tokenExpiresAt) {
    return accessToken;
  }

  if (!CLIENT_ID || !CLIENT_SECRET) {
    throw new Error("Missing osu! API credentials on the backend.");
  }

  const response = await fetch(`${OSU_API}/oauth/token`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      client_id: CLIENT_ID,
      client_secret: CLIENT_SECRET,
      grant_type: "client_credentials",
      scope: "public"
    })
  });

  if (!response.ok) {
    throw new Error(`osu! OAuth failed: ${response.status}`);
  }

  const data = await response.json();

  accessToken = data.access_token;
  tokenExpiresAt = Date.now() + (data.expires_in - 60) * 1000;

  return accessToken;
}

async function osuFetch(url) {
  const token = await getAccessToken();

  return fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`
    },
    signal: AbortSignal.timeout(20000)
  });
}

function rateLimit(req) {
  const ip = req.headers["x-forwarded-for"]?.split(",")[0]?.trim()
    || req.socket.remoteAddress
    || "unknown";

  const now = Date.now();
  const previous = (requests.get(ip) || []).filter(
    (time) => now - time < 60000
  );

  previous.push(now);
  requests.set(ip, previous);

  return previous.length <= 60;
}

async function getBeatmaps(url) {
  const allowed = new Set([
    "q", "m", "sort", "cursor_string",
    "s", "nsfw", "g", "l"
  ]);

  const params = new URLSearchParams();

  for (const [key, value] of url.searchParams) {
    if (allowed.has(key)) {
      params.set(key, value);
    }
  }

  params.sort();

  const key = `search:${params.toString()}`;
  const cached = cache.get(key);

  if (cached && cached.expires > Date.now()) {
    return cached.data;
  }

  const response = await osuFetch(
    `${OSU_API}/api/v2/beatmapsets/search?${params}`
  );

  if (!response.ok) {
    throw new Error(`osu! beatmap search failed: ${response.status}`);
  }

  const data = await response.json();

  data.beatmapsets = (data.beatmapsets || []).map(trimBeatmapSet);

  cache.set(key, {
    data,
    expires: Date.now() + 60 * 60 * 1000
  });

  return data;
}

async function getBeatmap(url) {
  const id = url.searchParams.get("beatmapSetId");

  if (!id || !/^\d+$/.test(id)) {
    throw new Error("Invalid beatmapSetId.");
  }

  const key = `beatmap:${id}`;
  const cached = cache.get(key);

  if (cached && cached.expires > Date.now()) {
    return cached.data;
  }

  const response = await osuFetch(
    `${OSU_API}/api/v2/beatmapsets/${id}`
  );

  if (!response.ok) {
    throw new Error(`osu! beatmap details failed: ${response.status}`);
  }

  const data = trimBeatmapSet(await response.json());

  cache.set(key, {
    data,
    expires: Date.now() + 24 * 60 * 60 * 1000
  });

  return data;
}

async function downloadBeatmap(url, res, origin) {
  const destination = url.searchParams.get("destinationUrl");

  if (!destination) {
    return send(res, 400, { error: "Missing destinationUrl." }, origin);
  }

  let target;

  try {
    target = new URL(destination);
  } catch {
    return send(res, 400, { error: "Invalid download URL." }, origin);
  }

  if (
    target.protocol !== "https:" ||
    !allowedDownloadHosts.includes(target.hostname.toLowerCase())
  ) {
    return send(
      res,
      403,
      { error: "This download provider is not allowed." },
      origin
    );
  }

  try {
    const response = await fetch(target, {
      headers: {
        "User-Agent": "WebOsuMania"
      },
      redirect: "manual",
      signal: AbortSignal.timeout(60000)
    });

    if (response.status >= 300 && response.status < 400) {
      return send(
        res,
        502,
        { error: "The provider redirected the download. Add its redirect host to ALLOWED_BEATMAP_HOSTS." },
        origin
      );
    }

    if (!response.ok || !response.body) {
      return send(
        res,
        response.status || 502,
        { error: `Beatmap provider returned ${response.status}.` },
        origin
      );
    }

    res.writeHead(200, {
      ...corsHeaders(origin),
      "Content-Type": response.headers.get("content-type") || "application/octet-stream",
      "Content-Disposition": response.headers.get("content-disposition") || "attachment",
      "Cache-Control": "no-store"
    });

    for await (const chunk of response.body) {
      if (!res.write(chunk)) {
        await new Promise((resolve) => res.once("drain", resolve));
      }
    }

    res.end();
  } catch (error) {
    send(res, 502, { error: error.message }, origin);
  }
}

const server = http.createServer(async (req, res) => {
  const origin = req.headers.origin || "";

  if (req.method === "OPTIONS") {
    res.writeHead(204, corsHeaders(origin));
    return res.end();
  }

  if (!allowedOrigins.includes(origin) && origin !== "") {
    return send(res, 403, { error: "Origin not allowed." }, origin);
  }

  if (req.method !== "GET") {
    return send(res, 405, { error: "Method not allowed." }, origin);
  }

  if (req.url === "/health") {
    return send(res, 200, { status: "ok" }, origin);
  }

  if (!rateLimit(req)) {
    return send(res, 429, { error: "Too many requests." }, origin);
  }

  const url = new URL(req.url, `http://${req.headers.host}`);

  try {
    if (url.pathname === "/api/getBeatmaps") {
      return send(res, 200, await getBeatmaps(url), origin);
    }

    if (url.pathname === "/api/getBeatmap") {
      return send(res, 200, await getBeatmap(url), origin);
    }

    if (url.pathname === "/api/downloadBeatmap") {
      return await downloadBeatmap(url, res, origin);
    }

    return send(res, 404, { error: "API route not found." }, origin);
  } catch (error) {
    console.error(error);
    return send(res, 502, { error: error.message }, origin);
  }
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Web osu!mania API running on port ${PORT}`);
});