---
source_url: https://developer.sportradar.com/soccer/docs/soccer-ig-push
archived_url: https://web.archive.org/web/20261126062022/https://developer.sportradar.com/soccer/docs/soccer-ig-push
source_type: llms_txt
upstream_version: Soccer v4 / Soccer Extended v4
crawled_at: 2026-12-09T11:47:35.256Z
---
# Push Feeds

With our RESTful endpoints, you make an API request each time you want new data. Push feeds let you open a connection with a single call and receive continuous live updates. Once this connection opens, it remains open indefinitely.

Push feeds are an efficient option to retrieve live Soccer match data. You need not worry about API pull frequency: you only need to "listen" for match updates.

  ### Access

  Soccer Push feeds are available for Sportradar _Realtime_ customers only. They are an add-on service, available exclusively for **Realtime plans**, and are not part of the self-issued Soccer trial within [your account](https://console.sportradar.com/). Reach out to a [sales representative](mailto:sales@sportradar.com) for trial access or for more information.

<br />

***

## Push and RESTful Together

Each Push update comes in the form of a **JSON or XML** payload, which mimics the structure of a similar RESTful Soccer API endpoint. Payloads are delivered for **changes to events and statistics**, but **not match status updates**.

The Push feeds and their RESTful counterparts:

| Push feed                                                                                                  | RESTful counterparts                                                                                                                                                                                                               |
| ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Push Events             | Live Timelines, Sport Event Timeline |
| Push Statistics | Live Summaries, Sport Event Summary    |

The Push service is not meant to replace the RESTful API, but to complement it. Push has no stateful session: there is no memory of, or method to access, data sent previously. If you are disconnected from a Push session, use the corresponding RESTful API feed to catch up or recover from the disconnection. For example, if you are disconnected from a match while using **Push Events**, request the RESTful **Live Timelines** or **Sport Event Timeline** endpoints to retrieve the events missed during the disconnection.

Push feeds correlate to RESTful endpoints, but are not necessarily a 1:1 parity for all Soccer data. For a complete Soccer experience, you will need to make use of RESTful endpoints.

Coverage is declared at three levels: competition, group, and sport event. The sport event level describes the data depth of a specific match. See the Coverage section of the FAQ for how to read each level, and the Season Info data dictionary for the definition of each coverage property.

<br />

***

## Making a Request

Each Push feed starts with a URL request, as with the RESTful API endpoints:

```shell Soccer Push Feed Syntax
curl -L -X GET 'https://api.sportradar.com/soccer/{access_level}/{version}/stream/events/subscribe' \
  -H 'x-api-key: {your_api_key}'
```

When constructed, the call opens an HTTP redirect connection, returning all Push data for the requested feed. To [filter](https://developer.sportradar.com/soccer/docs/soccer-ig-push#filtering) results to a smaller data set, include an optional query string.

There are no restrictions on the number of connections you may have open. You can filter requests to individual matches and close the connections when matches complete, or keep a single unfiltered connection open indefinitely.

Visit the feed endpoints pages for complete syntax instructions.

<br />

### Filtering

By default, a Push feed provides all data available. For example, a Push Events connection streams **all** Soccer matches in progress to your application. If needed, you can filter the data returned by including query strings.

For example, to restrict your connection to one Soccer match in progress, construct your call as normal and add the unique match `id` to the query string:

```shell Soccer Push Events Sample Request
curl -L -X GET 'https://api.sportradar.com/soccer/trial/v4/stream/events/subscribe?&format=json&sport_event_id=sr:sport_event:13468929' \
  -H 'x-api-key: {your_api_key}'
```

Visit the feed endpoints pages for complete query string syntax instructions.

<br />

### Technical Requirements

To accept data from the Push feeds, ensure that your application can:

* Follow an HTTP redirect, or use the location provided in the feed's header, within one minute of your initial request
* Accept HTTP data transfer encoded as chunked

<br />

***

## Payloads

Push services are delivered by HTTP Streaming with chunked encoding, also commonly called [HTTP Chunked](https://en.wikipedia.org/wiki/Chunked_transfer_encoding). The streaming of data is based on a long HTTP response. Chunked streaming allows you to act on the chunks immediately instead of waiting for or requesting a full file.

When new feed content is available, the server pushes that information out to your client. When no new information is available on a feed, a heartbeat message is sent every 5 seconds to keep the connection active.

Messages are delivered in JSON or XML, set by the `format` query parameter.

A heartbeat on the Push Events stream, in each format:

```json Heartbeat (json)
{
  "heartbeat": {
    "from": 1796208878,
    "interval": 5,
    "to": 1796208883,
    "type": "events",
    "package": "soccer-v4"
  }
}
```
```xml Heartbeat (xml)
<?xml version="1.0" encoding="UTF-8"?>
<heartbeat from="1796208873" interval="5" to="1796208878" type="events" package="soccer-v4"></heartbeat>
```

A Push Events message for a `substitution`. It holds a `payload` with the match's `sport_event_status` and the `event`, followed by the `metadata`. In XML, a `root` element wraps the message:

```json Push Events Message (json)
{
  "payload": {
    "sport_event_status": {
      "status": "live",
      "match_status": "halftime",
      "home_score": 0,
      "away_score": 1,
      "period_scores": [
        {
          "home_score": 0,
          "away_score": 1,
          "type": "regular_period",
          "number": 1
        }
      ],
      "ball_locations": [
        {
          "order": 1,
          "x": 5,
          "y": 50,
          "qualifier": "home"
        },
        {
          "order": 2,
          "x": 9,
          "y": 44,
          "qualifier": "away"
        },
        {
          "order": 3,
          "x": 5,
          "y": 50,
          "qualifier": "home"
        },
        {
          "order": 4,
          "x": 73,
          "y": 77,
          "qualifier": "away"
        },
        {
          "order": 5,
          "x": 73,
          "y": 77,
          "qualifier": "away"
        }
      ],
      "match_situation": {
        "status": "safe",
        "qualifier": "away",
        "updated_at": "2026-12-02T10:47:16+00:00"
      },
      "clock": {
        "played": "45:00"
      }
    },
    "event": {
      "id": 3016956824,
      "type": "substitution",
      "time": "2026-12-02T11:02:25+00:00",
      "match_time": 46,
      "match_clock": "45:00",
      "competitor": "home",
      "period": 2,
      "period_type": "regular_period",
      "updated": true,
      "updated_time": "2026-12-02T11:02:30+00:00"
    }
  },
  "metadata": {
    "format": "json",
    "sport_event_id": "sr:sport_event_id:73879034",
    "event_id": "substitution",
    "channel": "soccer",
    "competition_id": "sr:competition:668",
    "sport_id": "sr:sport:1",
    "season_id": "sr:season:143524"
  }
}
```
```xml Push Events Message (xml)
<?xml version="1.0" encoding="UTF-8"?>
<root generated_at="2026-12-02T11:02:31+00:00">
  <payload>
    <sport_event_status status="live" match_status="halftime" home_score="0" away_score="1">
      <period_scores>
        <period_score home_score="0" away_score="1" type="regular_period" number="1"/>
      </period_scores>
      <ball_locations>
        <ball_location order="1" x="5" y="50" qualifier="home"/>
        <ball_location order="2" x="9" y="44" qualifier="away"/>
        <ball_location order="3" x="5" y="50" qualifier="home"/>
        <ball_location order="4" x="73" y="77" qualifier="away"/>
        <ball_location order="5" x="73" y="77" qualifier="away"/>
      </ball_locations>
      <match_situation status="safe" qualifier="away" updated_at="2026-12-02T10:47:16+00:00"/>
      <clock played="45:00"/>
    </sport_event_status>
    <event id="3016956824" type="substitution" time="2026-12-02T11:02:25+00:00" match_time="46" match_clock="45:00" competitor="home" period="2" period_type="regular_period" updated="true" updated_time="2026-12-02T11:02:30+00:00"/>
  </payload>
  <metadata format="xml" sport_event_id="sr:sport_event_id:73879034" event_id="substitution" channel="soccer" competition_id="sr:competition:668" sport_id="sr:sport:1" season_id="sr:season:143524"/>
</root>
```

<br />

### Disconnections

Should you stop receiving heartbeat messages, or be disconnected from the Push service for any reason, reconnect using your same initial request. Then use the RESTful counterparts to recover what you missed, as described under Push and RESTful Together.

<br />

### Metadata

Each payload includes a metadata header message. The metadata includes information on the type of payload and possible filtering options, saving processing and integration time.

The metadata of a Push Events `period_start` message, with the payload left out:

```json Metadata (json)
{
  "metadata": {
    "format": "json",
    "sport_event_id": "sr:sport_event_id:72045852",
    "event_id": "period_start",
    "channel": "soccer",
    "competition_id": "sr:competition:199",
    "sport_id": "sr:sport:1",
    "season_id": "sr:season:142638"
  }
}
```
```xml Metadata (xml)
<?xml version="1.0" encoding="UTF-8"?>
<root generated_at="2026-12-02T11:01:13+00:00">
  <!-- ... omitted for brevity -->
  <metadata format="xml" sport_event_id="sr:sport_event_id:72045852" event_id="period_start" channel="soccer" competition_id="sr:competition:199" sport_id="sr:sport:1" season_id="sr:season:142638"/>
</root>
```

`event_id` holds the event's `type`, as in the full message above. Push Statistics messages carry the same metadata fields: `format`, `sport_event_id`, `event_id`, `channel`, `competition_id`, `sport_id`, and `season_id`.

Visit the Endpoints documentation for each feed to view all available data points.

<br />

***

## Code and Data Samples

To best utilize Push feeds, see the code samples below in Ruby and Java. They provide an example of a method to consume the feeds. Using these samples outputs the feed content to STDOUT.

For Java, a [Stream Client](https://api-docs.sportradar.us/push/stream-client.zip) is also provided to assist your integration. In the provided Java sample, replace "URL GOES HERE" with the desired Push feed URL.

```ruby
require 'httpclient'

module Sportradar
  module HTTP
    module Stream
      class Client
        attr_reader :url, :logger

        def initialize(url, api_key, logger)
          @url = url
          @logger = logger
          @api_key = api_key
          @client = ::HTTPClient.new(agent_name: 'SportsData/1.0')
        end

        def start
          @thread ||= Thread.new do
            logger.debug "Starting loop"
            headers = {
              'x-api-key' => @api_key
            }
            @client.get_content(url, header: headers, follow_redirect: true) do |chunk|
              @publisher.publish(::JSON.parse(chunk)) if @publisher
            end
            logger.debug "finished loop"
          end
        end

        def stop
          @thread.terminate if @thread
        end
      end
    end
  end
end

```
```java
package com.sportradar.http.stream.client;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;

public class StreamClient {

    private Thread streamThread;
    private volatile boolean running = false;
    private String apiKey;

    public void setApiKey(String apiKey) {
        this.apiKey = apiKey;
    }

    public void stream(String serviceUrl, Handler handler) {
        running = true;
        streamThread = new Thread(() -> {
            try {
                URL url = new URL(serviceUrl);
                HttpURLConnection connection = (HttpURLConnection) url.openConnection();
                connection.setRequestMethod("GET");
                connection.setRequestProperty("User-Agent", "SportsData/1.0");

                if (apiKey != null && !apiKey.isEmpty()) {
                    connection.setRequestProperty("x-api-key", apiKey);
                }

                try (BufferedReader reader = new BufferedReader(new InputStreamReader(connection.getInputStream()))) {
                    String line;
                    while (running && (line = reader.readLine()) != null) {
                        if (!line.trim().isEmpty()) {
                            handler.handle(line);
                        }
                    }
                }
            } catch (Exception e) {
                e.printStackTrace();
            }
        });

        streamThread.start();
    }

    public void terminate() {
        running = false;
        if (streamThread != null) {
            streamThread.interrupt();
        }
    }
}

```

Complete data samples of a full match are available for [Push Events](https://api-docs.sportradar.us/soccer/Soccer_v4_Push_Events.json) and [Push Statistics](https://api-docs.sportradar.us/soccer/Soccer_v4_Push_Statistics.json).

<br />

***

## Testing Push

Since Push feeds only deliver data during live matches, the [Simulations](https://developer.sportradar.com/getting-started/docs/simulations) tool is the best way to test your Push integration outside of live windows. Simulations let you replay recorded matches on demand against both REST and Push feeds. You can validate how your application handles streaming events, statistics updates, heartbeats, and disconnections without waiting for a live match.

See the [Simulations documentation](https://developer.sportradar.com/getting-started/docs/simulations) for available recordings, supported endpoints, and session handling.

<br />

***

## Endpoint Docs

Visit the links below for syntax structure, data samples, and data dictionaries for all Soccer Push feeds:

* Push Events: detailed, real-time information on every live match event
* Push Statistics: detailed, real-time match stats at the team and player level for all live matches
