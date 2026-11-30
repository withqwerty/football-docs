---
source_url: https://docs.sportmonks.com/football/llms-full.txt
archived_url: https://web.archive.org/web/20261130182242/https://docs.sportmonks.com/v3/llms-full.txt
source_type: llms_txt
upstream_version: v3
crawled_at: 2026-11-30T18:17:11.844Z
---
# Rate limit

Your rate limit defines how many API calls you can make per entity per hour, based on your active plan and any API call add-ons you’ve purchased.

**Rate limits per plan**

Each plan includes a fixed number of API calls per entity per hour:

* **Free**: 3,000 API calls / entity / hour — covers the Danish Superliga and Scottish Premiership, no credit card required, no expiry
* **Starter**: 2,000 API calls / entity / hour
* **Growth:** 2,500 API calls / entity / hour
* **Pro**: 3,000 API calls / entity / hour
* **Enterprise**: 5,000 API calls / entity / hour

If you’ve purchased API call add-ons, these increase your hourly limit accordingly.

{% hint style="info" %}
Want access to more leagues than the Free plan covers? Start a 14-day free trial of any paid plan, no credit card required upfront, cancel any time before day 14 and you won't be charged.
{% endhint %}

Understanding and optimising your API usage is critical for building reliable applications. This guide explains how rate limits work, how to stay within them, and strategies for maximum efficiency.

#### Quick summary

**Default limits:**

* Limits are per entity, not per endpoint
* Treat each entity as a separate hourly budget
* Read the response snapshot to monitor the requested entity

**When you hit the limit:**

* You receive a `429 Too Many Requests` error
* You can still call other entities
* Use available reset metadata before scheduling another attempt

Use includes, caching, batching, pagination, and polling only where each suits the data.

#### 1. How rate limits work

**Key points:**

* Limits are **per entity** (Fixture, Team, Player, etc.)
* The hour starts from your **first request** to that entity
* After 1 hour from the first request, your limit **resets**
* Different entities have **separate limits**

**Illustrative timeline**

```
18:18 UTC - First Fixture request → 2,999 remaining from an illustrative 3,000 allowance
18:30 UTC - 50 more Fixture requests → 2,949 remaining
19:00 UTC - 200 more Fixture requests → 2,749 remaining
19:18 UTC - The Fixture allowance resets
```

**What counts as a request?**

**Each of these counts as ONE request:**

* `GET /fixtures/123`
* `GET /fixtures/date/2026-03-02`
* `GET /fixtures/123?include=participants;events;statistics`
* Each page in paginated results
* A request that returns no results (a valid query with an empty result set still consumes one request against the relevant entity)

**These count as SEPARATE requests:**

* `GET /fixtures/123` (1 Fixture request)
* `GET /teams/456` (1 Team request)
* Different entities = different rate limit buckets

{% hint style="info" %}
Validation errors can omit `rate_limit` metadata. Do not infer whether an invalid request counted from a missing object. Validate request options before deployment.
{% endhint %}

#### 2. Understanding entities vs endpoints <a href="#entities-vs-endpoints" id="entities-vs-endpoints"></a>

This is crucial: **Rate limits are per entity, not per endpoint.**

**Entity examples**

<table data-search="false"><thead><tr><th>Entity</th><th>Endpoints That Use This Entity</th></tr></thead><tbody><tr><td><strong>Fixture</strong></td><td><code>/fixtures</code>, <code>/fixtures/{id}</code>, <code>/fixtures/date/{date}</code>, <code>/livescores</code></td></tr><tr><td><strong>Team</strong></td><td><code>/teams</code>, <code>/teams/{id}</code>, <code>/teams/search/{name}</code></td></tr><tr><td><strong>Player</strong></td><td><code>/players</code>, <code>/players/{id}</code>, <code>/players/search/{name}</code></td></tr><tr><td><strong>League</strong></td><td><code>/leagues</code>, <code>/leagues/{id}</code>, <code>/leagues/search/{name}</code></td></tr><tr><td><strong>Season</strong></td><td><code>/seasons</code>, <code>/seasons/{id}</code>, <code>/seasons/search/{name}</code></td></tr><tr><td><strong>Type</strong></td><td><code>/core/types</code>, <code>/core/types/{id}</code></td></tr><tr><td><strong>Venue</strong></td><td><code>/football/venues</code>, <code>/football/venues/{id}</code></td></tr><tr><td><strong>Coach</strong></td><td><code>/football/coaches</code>, <code>/football/coaches/{id}</code></td></tr><tr><td><strong>Referee</strong></td><td><code>/football/referees</code>, <code>/football/referees/{id}</code></td></tr></tbody></table>

**Example Scenario**

These HTTP paths use the **Fixture** bucket: `/fixtures/123`, `/fixtures/date/2026-03-02`, `/fixtures/multi/123,456,789`, and `/livescores/inplay`. Fixtures and livescores share this bucket.

**Why this matters**

On Growth, four separate buckets can each allow 2,500 calls:

* 2,500 Fixture requests
* 2,500 Team requests
* 2,500 Player requests
* 2,500 League requests

**= 10,000 requests per hour** across those four buckets. This is not a shared allowance.

#### 2a. My Sportmonks endpoints and entity buckets

`/my/*` routes may report their effective entity in the response snapshot. Inspect `rate_limit.requested_entity` when it is present. Do not assume a fixed bucket mapping from the URL.

#### 3. Monitoring your usage

**Read the response snapshot**

A successful response can contain a `rate_limit` object:

```json
{
  "data": { ... },
  "rate_limit": {
    "resets_in_seconds": 1847,
    "remaining": 2749,
    "requested_entity": "Fixture"
  }
}
```

**Fields explained:**

* `resets_in_seconds` - Time until limit resets (in seconds)
* `remaining` - Requests left for this entity
* `requested_entity` - Which entity this applies to

`x-ratelimit-limit` and `x-ratelimit-remaining` can also be available in response headers. Do not assume every error includes a `rate_limit` object. Cached responses need not expose matching header values.

**Track in your code**

```javascript
async function makeRequest(url) {
  const response = await fetch(url);
  const data = await response.json();
  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  const { remaining, resets_in_seconds, requested_entity } = data.rate_limit ?? {};
  if (remaining === undefined) return data;

  console.log(`${requested_entity}: ${remaining} requests remaining`);
  console.log(`Resets in: ${Math.floor(resets_in_seconds / 60)} minutes`);

  if (remaining < 100) {
    console.warn(`Low on ${requested_entity} requests.`);
  }
  return data;
}
```

**Usage dashboard**

Check real-time usage at:

* **MySportmonks dashboard:** [my.sportmonks.com](https://my.sportmonks.com/)
* **API endpoint:** [`GET /my/usage`](https://docs.sportmonks.com/v3/core-api/my-sportmonks/get-my-usage) — programmatic usage data aggregated every five minutes.

Use an authenticated server-side request:

```bash
curl -H "Authorization: $SPORTMONKS_TOKEN" \
  "https://api.sportmonks.com/v3/my/usage"
```

My Usage is paginated. The supplied response returns `count: 25`, `per_page: 25`, `has_more: true`, `current_page: 1`, `next_page: https://api.sportmonks.com/v3/my/usage?page=2`, and `next_cursor`.

Each data record represents a five-minute period. Records include `id`, `endpoint`, `count`, `entity`, `remaining_requests`, `period_start`, and `period_end`. The period timestamps are numeric Unix values.

Inspect `pagination.has_more` after every response. When it is `true`, follow the returned `next_page` or `next_cursor`. Stop when it is `false`. Treat the cursor as opaque.

#### 4. Optimisation strategies

**Strategy 1: Use includes**

Use `include=participants` on a Fixture request when the included participant data meets the need. This can replace a Fixture request plus two Team requests. The arithmetic is **three requests to one** for that specific workflow.

**Strategy 2: Cache reference data**

**Reference data changes rarely - cache it!**

**What to cache:**

* Types (statistics types, event types, etc.)
* States (fixture states)
* Leagues (your available leagues)
* Venues (stadium information)
* Markets & Bookmakers (if using odds)

**How long to cache:**

Choose a TTL based on the data and your freshness need. Reference catalogues can have longer TTLs. Live injuries and statistics need a shorter TTL or a fresh request.

**Example implementation:**

```javascript
// Server-side example. `fetchPage` adds the raw token from server configuration.
async function loadTypes(fetchPage, cache, tokenScope) {
  const cached = cache.get(`types:${tokenScope}`);
  if (cached && Date.now() - cached.at < 24 * 60 * 60 * 1000) return cached.data;

  const all = [];
  let page = 1;
  for (;;) {
    const response = await fetchPage('/v3/core/types', { page });
    if (!response.ok) throw new Error(`Type catalogue failed: ${response.status}`);
    const payload = await response.json();
    if (!Array.isArray(payload.data)) throw new Error('Invalid type catalogue response');
    all.push(...payload.data);
    if (!payload.pagination?.has_more) break;
    page += 1;
  }
  cache.set(`types:${tokenScope}`, { data: all, at: Date.now() });
  return all;
}
```

Cache only a successful, complete catalogue. Refresh an unknown ID or expired entry. Never cache errors or partial data. Scope cache keys to the token or subscription.

**Strategy 3: Batch operations**

**Use Multi-ID endpoints:**

The multiple-fixture endpoint can request several fixture IDs together. Ten individual calls versus one collection call is **10 versus 1** when that endpoint supplies the data you need.

**Strategy 4: Smart polling for livescores**

[`GET Latest Updated Livescores`](https://docs.sportmonks.com/v3/endpoints-and-entities/endpoints/livescores/get-latest-updated-livescores) uses a fixed ten-second lookback. It tracks `state_id`, `venue_id`, `name`, `starting_at`, `starting_at_timestamp`, `result_info`, `leg`, and `length`. Included event or statistic changes alone do not list a fixture.

Use five to eight seconds as an application starting interval. It is below the window, not an SLA or a guarantee against misses. Recover from latency, outages, or delays with a snapshot resync. Refresh included data independently when it needs separate freshness.

Share one upstream poll among users. One collection response is one request. Individual fixture fetches are separate calls.

| Interval   | Collection polls/hour | Latest-endpoint note      |
| ---------- | --------------------: | ------------------------- |
| 5 seconds  |                   720 | Below the lookback window |
| 8 seconds  |                   450 | Below the lookback window |
| 10 seconds |                   360 | No overlap margin         |
| 30 seconds |                   120 | Gaps for latest polling   |

Ten individual Fixture requests every five seconds cost `3600 / 5 × 10 = 7,200` requests/hour. One collection request costs `720`/hour when the endpoint covers the required data. Pagination, details, retries, and refreshes add cost.

**Strategy 5: Pagination optimisation**

**Follow the pagination returned by the endpoint:**

```javascript
// `page` and `cursor` are request parameters, not filters.
// Follow `has_more` and the supplied `next_page` or `next_cursor`.
// Each fetched page costs one request.
```

Use the documented `populate` option only where the selected endpoint supports it. Do not assume a universal page size. [Pagination](https://docs.sportmonks.com/v3/tutorials-and-guides/tutorials/introduction/pagination) documents continuation values.

#### 5. Handling rate limit errors

**What happens when you hit the limit?**

**You receive an HTTP `429 Too Many Requests` response.**

```http
HTTP/1.1 429 Too Many Requests
```

This is intentionally a minimal schematic, not a wire-payload example. Inspect the actual error JSON and available reset metadata. Do not exhaust a quota to test this.

```javascript
async function fetchWithRetry(request, maxAttempts = 2, maxWaitMs = 60 * 60 * 1000) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const response = await request(); // The request passes through the local limiter.
    if (response.status !== 429) return response;

    let payload = {};
    try { payload = await response.json(); } catch {}
    const resetSeconds = payload.rate_limit?.resets_in_seconds;
    const retryAfterHeader = response.headers.get('retry-after');
    const retryAfterSeconds = retryAfterHeader?.trim()
      ? Number(retryAfterHeader)
      : NaN;
    const seconds = Number.isFinite(resetSeconds) ? resetSeconds : retryAfterSeconds;

    if (!Number.isFinite(seconds) || seconds < 0 || attempt === maxAttempts) {
      throw new Error('Rate limited: defer work for scheduler or manual review.');
    }
    const waitMs = seconds * 1000;
    if (waitMs > maxWaitMs) {
      throw new Error('Rate limited: reset exceeds this application wait limit.');
    }
    await sleep(waitMs);
  }
  throw new Error('Rate limited: maximum attempts reached.');
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
```

**Client-side rate limiting**

**Prevent hitting limits in the first place:**

```javascript
class RateLimiter {
  constructor(maxRequests, windowMs = 3600000) {
    if (!Number.isInteger(maxRequests) || maxRequests <= 0) {
      throw new Error('maxRequests must be a positive integer.');
    }
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
    this.requests = new Map(); // entity -> [timestamps]
  }
  
  async throttle(entity) {
    for (;;) {
      const now = Date.now();
      const history = (this.requests.get(entity) ?? []).filter(
        time => now - time < this.windowMs
      );
      if (history.length < this.maxRequests) {
        history.push(now);
        this.requests.set(entity, history);
        return;
      }
      await sleep(this.windowMs - (now - history[0]));
    }
  }
}

// Configure below your actual entity allowance with intentional headroom.
const limiter = new RateLimiter(
  Number(process.env.SPORTMONKS_ENTITY_BUDGET),
  3600000
);

async function makeRequest(url, entity) {
  await limiter.throttle(entity);
  return fetch(url);
}

// These will be automatically throttled
await makeRequest('https://api.sportmonks.com/v3/football/fixtures/123', 'Fixture');
await makeRequest('https://api.sportmonks.com/v3/football/teams/456', 'Team');
```

This is a conservative, single-process guard. It is not the provider's exact window or a global account limit. Concurrent processes need a shared queue or counter. Other traffic uses the same quota. Every retry must pass through this limiter.

#### 6. Code examples

These examples require Node.js with `fetch` and `.mjs` or top-level `await`, Python with `requests`, or PHP 8+ with cURL. The earlier retry section provides `sleep`.

{% tabs %}
{% tab title="Javascript" %}

```javascript
class SportmonksAPI {
  constructor(apiToken, options = {}) {
    if (!Number.isInteger(options.maxRequests) || options.maxRequests <= 0) {
      throw new Error('options.maxRequests must be a positive integer.');
    }
    this.token = apiToken;
    this.baseURL = 'https://api.sportmonks.com/v3/football';
    this.cache = new Map();
    this.rateLimiter = new RateLimiter(
      options.maxRequests, // Set below the actual allowance with headroom
      options.windowMs || 3600000
    );
  }
  
  async request(endpoint, params = {}, entity = 'default') {
    // Build URL
    const url = endpoint.startsWith('http')
      ? new URL(endpoint)
      : new URL(`${this.baseURL}${endpoint}`);
    
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.append(key, value);
    });
    
    // Make request with retry
    try {
      const response = await this.fetchWithRetry(url.toString(), entity);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      
      // Log rate limit info
      this.logRateLimit(data.rate_limit);
      
      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }
  
  async fetchWithRetry(url, entity, maxAttempts = 2, maxWaitMs = 3600000) {
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      await this.rateLimiter.throttle(entity);
      const response = await fetch(url, { headers: { Authorization: this.token } });
      if (response.status !== 429) return response;
      let body = {};
      try { body = await response.clone().json(); } catch {}
      const reset = body.rate_limit?.resets_in_seconds;
      const retryAfterHeader = response.headers.get('retry-after');
      const retryAfter = retryAfterHeader?.trim() ? Number(retryAfterHeader) : NaN;
      const seconds = Number.isFinite(reset) ? reset : retryAfter;
      if (!Number.isFinite(seconds) || seconds < 0 || attempt === maxAttempts) {
        throw new Error('Rate limited: defer work for scheduler or manual review.');
      }
      if (seconds * 1000 > maxWaitMs) throw new Error('Rate-limit reset exceeds application wait limit.');
      await sleep(seconds * 1000);
    }
    throw new Error('Rate limited: maximum attempts reached.');
  }
  
  logRateLimit(rateLimit) {
    if (!rateLimit) return;
    
    const { remaining, requested_entity } = rateLimit;
    console.log(`${requested_entity}: ${remaining} remaining`);
    
    if (remaining < 200) {
      console.warn(`⚠️ Low on ${requested_entity} requests!`);
    }
  }
  
  // Cached method for types
  async getTypes() {
    const cacheKey = `types:${this.token}`;
    
    if (this.cache.has(cacheKey)) {
      const { data, timestamp } = this.cache.get(cacheKey);
      if (Date.now() - timestamp < 7 * 24 * 60 * 60 * 1000) {
        return data;
      }
    }
    
    const all = [];
    let page = 1;
    for (;;) {
      const response = await this.request(
        'https://api.sportmonks.com/v3/core/types', { page }, 'Type'
      );
      if (!Array.isArray(response.data)) throw new Error('Invalid type catalogue response.');
      all.push(...response.data);
      if (!response.pagination?.has_more) break;
      page += 1;
    }
    this.cache.set(cacheKey, {
      data: all,
      timestamp: Date.now()
    });
    
    return all;
  }
}

// Usage
const api = new SportmonksAPI(process.env.SPORTMONKS_TOKEN, {
  maxRequests: Number(process.env.SPORTMONKS_ENTITY_BUDGET)
});

// Automatically throttled and cached
const fixtures = await api.request('/fixtures', {
  filters: 'fixtureLeagues:501',
  include: 'participants;scores;events'
}, 'Fixture');

const types = await api.getTypes(); // Cached for 1 week
```

{% endtab %}

{% tab title="Python" %}

```python
import os
import math
import time
import requests
from datetime import datetime, timedelta
from typing import Dict, List, Optional

class RateLimiter:
    def __init__(self, max_requests: int, window_seconds: int = 3600):
        if not isinstance(max_requests, int) or max_requests <= 0:
            raise ValueError("max_requests must be a positive integer")
        self.max_requests = max_requests
        self.window_seconds = window_seconds
        self.requests: Dict[str, List[float]] = {}
    
    def throttle(self, entity: str = 'default'):
        while True:
            now = time.time()
            history = [
                stamp for stamp in self.requests.get(entity, [])
                if now - stamp < self.window_seconds
            ]
            if len(history) < self.max_requests:
                history.append(now)
                self.requests[entity] = history
                return
            time.sleep(max(0, self.window_seconds - (now - history[0])))

class SportmonksAPI:
    def __init__(self, api_token: str):
        self.token = api_token
        self.base_url = 'https://api.sportmonks.com/v3/football'
        self.cache = {}
        self.limiter = RateLimiter(max_requests=int(os.environ["SPORTMONKS_ENTITY_BUDGET"]))
    
    def request(self, endpoint: str, params: Optional[Dict] = None, entity: str = 'default'):
        # Build request
        url = endpoint if endpoint.startswith("http") else f"{self.base_url}{endpoint}"
        if params is None:
            params = {}
        # Make request with retry
        for attempt in range(2):
            try:
                self.limiter.throttle(entity)  # Every retry is counted locally.
                response = requests.get(
                    url, params=params, headers={"Authorization": self.token}, timeout=30
                )
                
                if response.status_code == 429:
                    try:
                        reset = response.json().get("rate_limit", {}).get("resets_in_seconds")
                    except ValueError:
                        reset = None
                    retry_after = response.headers.get("Retry-After")
                    try:
                        header_delay = float(retry_after) if retry_after and retry_after.strip() else None
                    except ValueError:
                        header_delay = None
                    delay = reset if isinstance(reset, (int, float)) else header_delay
                    if delay is None or not math.isfinite(delay) or delay < 0 or attempt == 1:
                        raise RuntimeError("Rate limited: defer work for scheduler or manual review.")
                    if delay > 3600:
                        raise RuntimeError("Rate-limit reset exceeds application wait limit.")
                    time.sleep(delay)
                    continue
                
                response.raise_for_status()
                data = response.json()
                
                # Log rate limit
                if 'rate_limit' in data:
                    remaining = data['rate_limit']['remaining']
                    print(f"{entity}: {remaining} remaining")
                
                return data
            
            except requests.exceptions.RequestException:
                raise
        raise RuntimeError("Rate limited: maximum attempts reached.")
    
    def get_types(self):
        cache_key = f'types:{self.token}'
        cache_duration = timedelta(weeks=1)
        
        if cache_key in self.cache:
            data, timestamp = self.cache[cache_key]
            if datetime.now() - timestamp < cache_duration:
                print("Using cached types")
                return data
        
        all_types = []
        page = 1
        while True:
            response = self.request(
                'https://api.sportmonks.com/v3/core/types',
                {'page': page},
                'Type'
            )
            if not isinstance(response.get('data'), list):
                raise ValueError('Invalid type catalogue response')
            all_types.extend(response['data'])
            if not response.get('pagination', {}).get('has_more'):
                break
            page += 1
        self.cache[cache_key] = (all_types, datetime.now())
        return all_types

# Usage
api = SportmonksAPI(os.environ["SPORTMONKS_TOKEN"])

fixtures = api.request('/fixtures', {
    'filters': 'fixtureLeagues:501',
    'include': 'participants;scores'
}, 'Fixture')

types = api.get_types()  # Cached
```

{% endtab %}

{% tab title="PHP" %}

```php
<?php

class RateLimiter {
    private $maxRequests;
    private $windowSeconds;
    private $requests = [];
    
    public function __construct($maxRequests, $windowSeconds = 3600) {
        if (filter_var($maxRequests, FILTER_VALIDATE_INT) === false || $maxRequests <= 0) {
            throw new InvalidArgumentException('maxRequests must be a positive integer.');
        }
        $this->maxRequests = $maxRequests;
        $this->windowSeconds = $windowSeconds;
    }
    
    public function throttle($entity = 'default') {
        $now = time();
        
        // Initialise entity if needed
        if (!isset($this->requests[$entity])) {
            $this->requests[$entity] = [];
        }
        
        // Remove old requests outside the window
        $this->requests[$entity] = array_filter(
            $this->requests[$entity],
            function($timestamp) use ($now) {
                return ($now - $timestamp) < $this->windowSeconds;
            }
        );
        
        // Check if at limit
        while (count($this->requests[$entity]) >= $this->maxRequests) {
            $oldestRequest = min($this->requests[$entity]);
            $waitTime = $this->windowSeconds - ($now - $oldestRequest);
            
            echo "Throttling {$entity}: waiting {$waitTime}s\n";
            sleep(max(1, $waitTime));
            $now = time();
            $this->requests[$entity] = array_values(array_filter(
                $this->requests[$entity],
                function($timestamp) use ($now) {
                    return ($now - $timestamp) < $this->windowSeconds;
                }
            ));
        }
        
        // Add this request to history
        $this->requests[$entity][] = $now;
    }
}

class SportmonksAPI {
    private $token;
    private $baseUrl = 'https://api.sportmonks.com/v3/football';
    private $cache = [];
    private $limiter;
    
    public function __construct($apiToken, $maxRequests) {
        $this->token = $apiToken;
        $this->limiter = new RateLimiter($maxRequests);
    }
    
    public function request($endpoint, $params = [], $entity = 'default') {
        // Build URL
        $base = str_starts_with($endpoint, 'http') ? $endpoint : $this->baseUrl . $endpoint;
        $url = $base . '?' . http_build_query($params);
        
        $response = $this->fetchWithRetry($url, $entity);
        $data = json_decode($response, true);
        if (!is_array($data)) {
            throw new UnexpectedValueException('Invalid JSON response.');
        }
        if (isset($data['rate_limit'])) {
            $this->logRateLimit($data['rate_limit']);
        }
        return $data;
    }
    
    private function fetchWithRetry($url, $entity) {
        $this->limiter->throttle($entity);
        $ch = curl_init();
        curl_setopt($ch, CURLOPT_URL, $url);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_TIMEOUT, 30);
        curl_setopt($ch, CURLOPT_HTTPHEADER, ["Authorization: {$this->token}"]);
        
        $response = curl_exec($ch);
        if ($response === false) {
            $error = curl_error($ch);
            curl_close($ch);
            throw new RuntimeException("cURL request failed: {$error}");
        }
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);
        
        if ($httpCode === 429) {
            throw new RuntimeException("Rate limited: defer work for scheduler or manual review.");
        }
        
        if ($httpCode !== 200) {
            throw new RuntimeException("HTTP {$httpCode}");
        }
        
        return $response;
    }
    
    private function logRateLimit($rateLimit) {
        $remaining = $rateLimit['remaining'] ?? '?';
        $entity = $rateLimit['requested_entity'] ?? 'Unknown';
        
        echo "{$entity}: {$remaining} requests remaining\n";
        
        if ($remaining < 200) {
            echo "⚠️ Low on {$entity} requests! Optimize your calls.\n";
        }
    }
    
    // Cached method for types
    public function getTypes() {
        $cacheKey = 'types:' . hash('sha256', $this->token);
        $cacheDuration = 7 * 24 * 60 * 60; // 1 week
        
        if (isset($this->cache[$cacheKey])) {
            $cached = $this->cache[$cacheKey];
            if (time() - $cached['timestamp'] < $cacheDuration) {
                echo "Using cached types\n";
                return $cached['data'];
            }
        }
        
        $all = [];
        for ($page = 1; ; $page++) {
            $response = $this->request(
                'https://api.sportmonks.com/v3/core/types',
                ['page' => $page],
                'Type'
            );
            if (!isset($response['data']) || !is_array($response['data'])) {
                throw new UnexpectedValueException('Invalid Type catalogue response.');
            }
            $all = array_merge($all, $response['data']);
            if (empty($response['pagination']['has_more'])) {
                break;
            }
        }
        $this->cache[$cacheKey] = [
            'data' => $all,
            'timestamp' => time()
        ];
        
        return $all;
    }
    
    // Helper method for batched requests
    public function getFixturesByIds($ids) {
        if (empty($ids)) {
            return [];
        }
        
        $idsString = implode(',', $ids);
        return $this->request("/fixtures/multi/{$idsString}", [], 'Fixture');
    }
}

// Usage Example
try {
    $api = new SportmonksAPI(
        getenv('SPORTMONKS_TOKEN'),
        (int) getenv('SPORTMONKS_ENTITY_BUDGET')
    );
    
    // Single fixture with includes
    $fixture = $api->request('/fixtures/123', [
        'include' => 'participants;scores;events'
    ], 'Fixture');
    
    echo "Fixture: {$fixture['data']['name']}\n";
    
    // Batched request
    $multipleFixtures = $api->getFixturesByIds([123, 456, 789]);
    echo "Fetched " . count($multipleFixtures['data']) . " fixtures\n";
    
    // Cached types (only fetches once)
    $types = $api->getTypes();
    echo "Got " . count($types) . " types\n";
    
    // Types from cache (0 API calls)
    $typesAgain = $api->getTypes();
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
?>
```

{% endtab %}
{% endtabs %}

#### 7. Common scenarios

**Scenario 1: Building a livescore app**

**Challenge:** Need frequent updates without hitting limits

**Solution:**

```javascript
// Application pseudocode. Do not overlap requests.
async function updateLivescores() {
  const response = await api.request('/livescores/latest', {
    include: 'scores;events'
  }, 'Fixture');
  updateChangedMatches(response.data);
}

async function startPolling() {
  for (;;) {
    try {
      await updateLivescores();
    } catch (error) {
      await resyncSnapshot(error);
    }
    await sleep(5000); // Starting choice, not a delivery guarantee.
  }
}
```

**API calls:** `720 × pages` per hour before detail requests, retries, and refreshes.

**Scenario 2: Populating database**

**Challenge:** Need to fetch thousands of fixtures

**Solution:**

```javascript
// Use documented populate support only for this endpoint.
async function populateFixtures(seasonId) {
  let hasMore = true;
  let page = 1;
  
  while (hasMore) {
    const response = await api.request('/fixtures', {
      filters: `populate;fixtureSeasons:${seasonId}`,
      page
    }, 'Fixture');
    
    // Save to database
    await saveToDB(response.data);
    
    hasMore = response.pagination.has_more;
    page = response.pagination.next_page;
    if (hasMore && !page) throw new Error('Missing next_page');
  }
}
```

**API calls:** One request per returned page. Do not assume a fixed count or page size.

**Scenario 3: Statistics dashboard**

**Challenge:** Need lots of statistics data

**Solution:**

```javascript
// Cache types once, use includes efficiently
const types = await api.getTypes(); // Cached - 0 API calls after first
const typesMap = new Map(types.map(t => [t.id, t]));

// Get fixture with all stats in one call
const fixture = await api.request('/fixtures/123', {
  include: 'statistics;participants;scores'
}, 'Fixture');

// Decode the included statistic array with a safe fallback.
(fixture.data.statistics ?? []).forEach(stat => {
  stat.typeName = typesMap.get(stat.type_id)?.name ?? 'Unknown type';
});
```

**API calls:** One Fixture request plus a Type catalogue refresh when required.

#### Best practices summary

**DO**

* Use includes to combine data
* Cache reference data (types, states, leagues)
* Implement client-side rate limiting
* Monitor your usage regularly
* Use `filters=populate` for bulk operations
* Handle 429 errors gracefully with retry logic
* Poll intelligently (only what's needed, when needed)
* Batch requests with multi-ID endpoints

**DON'T**

* Poll every endpoint every 5 seconds
* Fetch types/states/leagues repeatedly
* Make separate requests when includes work
* Ignore rate limit warnings
* Request more data than you need
* Skip error handling

#### Quick checklist

Use this to optimise your implementation:

```
□ Using includes to combine related data
□ Caching types, states, and leagues
□ Implemented rate limit monitoring
□ Handling 429 errors with retry logic
□ Using /livescores/latest instead of /livescores
□ Latest polling starts at 5–8 seconds, with snapshot recovery
□ Using filters=populate for database population
□ Batching requests with multi-ID endpoints
□ Logging rate limit info for debugging
□ Have fallback for when limits are hit
```

#### See also

* [Error Codes - 429 Too Many Requests](https://docs.sportmonks.com/v3/api/error-codes#429-too-many-requests) - Handle rate limit errors
* [Includes Tutorial](https://docs.sportmonks.com/v3/tutorials-and-guides/tutorials/includes) - Combine data efficiently
* [Best Practices](https://docs.sportmonks.com/v3/welcome/best-practices) - General optimisation
* [Pagination](https://docs.sportmonks.com/v3/tutorials-and-guides/tutorials/introduction/pagination) - Use populate filter
* [MySportmonks](https://my.sportmonks.com/) - Monitor usage

**Need Help?**

* Email: <support@sportmonks.com>

**For Enterprise plans**

Plan around the returned allowance and any written agreement. Confirm burst arrangements with your account manager; do not assume extra capacity, notifications, or a review policy.