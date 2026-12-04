import type { APIRoute } from "astro";
import { u } from "../../lib/url";
import { site } from "../../data/site";
import show from "../../data/culturemachine.json";

/**
 * The Culture Machine Live podcast feed: RSS 2.0 with the Apple Podcasts (itunes:) and Podcasting 2.0
 * (podcast:) tags that Apple, Spotify, Pocket Casts, Overcast and the rest read.
 *
 * The audio lives on the Internet Archive (see archiveItem in culturemachine.json), because 12 hours of it
 * would not fit inside a GitHub Pages site. Episode GUIDs are the original Podbean ones, so an app that
 * followed the old feed does not list every episode twice.
 *
 * The show finished in 2015, so the feed says itunes:complete: Apple then stops expecting new episodes.
 * Take that out if the show ever comes back.
 */

// Shows an owner email in the feed when set. Spotify sends its ownership code to this address, and it is public.
// Added 2026-12-04 so Spotify can send its verification code; can be emptied again once the show is claimed.
const OWNER_EMAIL = "woodbridgepj@gmail.com";
// Podcasting 2.0 GUID: UUIDv5 of "petewoodbridge.com/culturemachine/feed.xml". Fixed, so it survives a domain move.
const PODCAST_GUID = "95711f8e-fb1a-5275-8eef-8a5c0415b3f6";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const cdata = (s: string) => `<![CDATA[${s.replace(/]]>/g, "]]]]><![CDATA[>")}]]>`;

export const GET: APIRoute = ({ site: siteUrl }) => {
  const origin = siteUrl?.toString().replace(/\/+$/, "") ?? "";
  const abs = (p: string) => `${origin}${u(p)}`;
  const page = abs("/culturemachine/");
  const self = abs("/culturemachine/feed.xml");
  // No ?v= cache-buster here: Apple's validator wants the artwork URL to end in .jpg or .png.
  const cover = `${origin}${import.meta.env.BASE_URL.replace(/\/+$/, "")}/img/culturemachine/cover.jpg`;
  const latest = show.episodes[0].pubDate;

  const items = show.episodes.map((e) => `
    <item>
      <title>${esc(e.title)}</title>
      <itunes:title>${esc(e.title)}</itunes:title>
      <link>${page}#${e.slug}</link>
      <guid isPermaLink="false">${esc(e.guid)}</guid>
      <pubDate>${e.pubDate}</pubDate>
      <description>${cdata(e.html)}</description>
      <content:encoded>${cdata(e.html)}</content:encoded>
      <itunes:summary>${esc(e.text)}</itunes:summary>
      <enclosure url="${esc(e.audio)}" length="${e.bytes}" type="audio/mpeg"/>
      <itunes:duration>${e.duration}</itunes:duration>
      <itunes:explicit>false</itunes:explicit>
      <itunes:episodeType>full</itunes:episodeType>
      <itunes:image href="${cover}"/>
    </item>`).join("");

  // feed.css (in public/culturemachine/) styles the feed for anyone who opens it in a browser; podcast apps ignore it.
  // itunes:summary above is the plain-text version of the notes that the stylesheet shows, since CSS cannot render the HTML.
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/css" href="feed.css"?>
<rss version="2.0"
  xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd"
  xmlns:content="http://purl.org/rss/1.0/modules/content/"
  xmlns:atom="http://www.w3.org/2005/Atom"
  xmlns:podcast="https://podcastindex.org/namespace/1.0">
  <channel>
    <title>${esc(show.title)}</title>
    <link>${page}</link>
    <atom:link href="${self}" rel="self" type="application/rss+xml"/>
    <description>${esc(show.description)}</description>
    <language>${show.language}</language>
    <copyright>${esc(show.copyright)}</copyright>
    <pubDate>${latest}</pubDate>
    <lastBuildDate>${latest}</lastBuildDate>
    <image>
      <url>${cover}</url>
      <title>${esc(show.title)}</title>
      <link>${page}</link>
    </image>
    <itunes:author>${esc(show.author)}</itunes:author>
    <itunes:summary>${esc(show.description)}</itunes:summary>
    <itunes:owner>
      <itunes:name>${esc(site.name)}</itunes:name>${OWNER_EMAIL ? `
      <itunes:email>${esc(OWNER_EMAIL)}</itunes:email>` : ""}
    </itunes:owner>
    <itunes:image href="${cover}"/>
    <itunes:category text="Society &amp; Culture">
      <itunes:category text="Philosophy"/>
    </itunes:category>
    <itunes:category text="Education"/>
    <itunes:explicit>false</itunes:explicit>
    <itunes:type>episodic</itunes:type>
    <itunes:complete>Yes</itunes:complete>
    <podcast:guid>${PODCAST_GUID}</podcast:guid>
    <podcast:locked>no</podcast:locked>
    <podcast:license url="${show.licenseUrl}">CC BY 2.0 UK</podcast:license>${items}
  </channel>
</rss>
`;
  return new Response(body, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
};
