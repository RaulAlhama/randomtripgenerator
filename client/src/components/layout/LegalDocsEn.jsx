// The English versions of the legal documents in Footer.jsx (PrivacyDoc and
// TermsDoc), which render these when the page is in English. A translation of
// the Spanish text, section by section: the Spanish is the original, so any
// change is made there first and mirrored here. The owner, email, date and the
// review notice are passed in by Footer.jsx, where they are defined once.

export function PrivacyDocEn({ owner, email, updated, notice = null }) {
  return (
    <div className="legal-doc">
      {notice}
      <p className="legal-doc-updated">Last updated: {updated}</p>

      <h3>Who the data controller is</h3>
      <p>
        The controller of the data processed by RandomTrip
        (<a href="https://randomtripgenerator.com">randomtripgenerator.com</a>) is {owner}.
        For any privacy-related matter you can write to {email}.
      </p>

      <h3>What data we process and why</h3>
      <ul>
        <li>
          <strong>Your location:</strong> if you grant the browser permission, we use your coordinates
          to look for nearby places. They are sent to our server to build the route and
          <strong> are not stored</strong> on it.
        </li>
        <li>
          <strong>No user accounts:</strong> the application has no sign-up and no sign-in.
          Until November 2026 there was an optional account, managed by Auth0; if you saved
          routes with it, we keep your user identifier and those routes (city, country, origin
          coordinates, places, distance, duration and date) until you ask us to delete them.
        </li>
        <li>
          <strong>Data on your device:</strong> the routes you build, the places you mark
          as favorites and the light/dark theme are stored in your browser's local storage,
          not on our server. You can delete them by clearing the site's data.
        </li>
        <li>
          <strong>Usage statistics:</strong> we use Umami, an analytics tool
          <strong> without cookies</strong> that collects aggregate data and neither builds profiles
          nor identifies you individually. That is why we do not show a cookie banner.
        </li>
      </ul>

      <h3>Shared routes</h3>
      <p>
        If you use the share button, a public link (<code>/r/…</code>) is created with that route's
        data: city, stops, starting coordinates, distance and duration. Anyone with the link can
        see it, so do not share it if you consider your starting point sensitive.
      </p>

      <h3>Third parties involved</h3>
      <p>To work, the application queries external services, each with its own policy:</p>
      <ul>
        <li><strong>OpenStreetMap</strong> (Overpass and Nominatim) and <strong>Wikipedia/Wikimedia</strong>: places, maps and images.</li>
        <li><strong>Google Maps Platform</strong> (Places): places, photos, ratings, opening hours and city search.</li>
        <li><strong>OpenRouteService</strong> or <strong>OSRM</strong>: calculation of the walking path.</li>
        <li><strong>Open-Meteo</strong>: weather at the destination.</li>
        <li><strong>An AI provider</strong> (currently Google Gemini): writes the description of places that have no Wikipedia article. It receives only the public name of the place and the city; never any data about you.</li>
      </ul>
      <p>
        These services receive the minimum technical information needed to respond (for example,
        your IP address when the maps load), in line with how each of them works.
      </p>

      <h3>Affiliate links</h3>
      <p>
        Some sections include links to tourist activity platforms, marked as sponsored. If you
        book through them we may receive a commission, at no extra cost to you. When you follow
        them, you move to the provider's website and its terms apply.
      </p>

      <h3>Where the data is hosted</h3>
      <p>
        The application is hosted on Render (servers in Frankfurt, Germany) and the database on
        Neon (European Union/United Kingdom). Routes saved with the former accounts are
        kept until their owner asks for them to be deleted.
      </p>

      <h3>Your rights</h3>
      <p>
        You can exercise your rights of access, rectification, erasure, portability, restriction and
        objection by writing to {email}. Routes saved on your device can be deleted
        directly in the application. If you believe we have not handled your request
        properly, you can lodge a complaint with the competent data protection authority
        (in Spain, the AEPD).
      </p>

      <h3>Minors</h3>
      <p>
        The service is not aimed at children under 14 and we do not knowingly collect data from
        people of that age.
      </p>
    </div>
  );
}

export function TermsDocEn({ owner, email, updated, notice = null }) {
  return (
    <div className="legal-doc">
      {notice}
      <p className="legal-doc-updated">Last updated: {updated}</p>

      <h3>What this service is</h3>
      <p>
        RandomTrip is a free web application that suggests nearby places and plots a walking route
        between them. By using it you accept these terms. Owner of the service: {owner}.
        Contact: {email}.
      </p>

      <h3>Responsible use of the information</h3>
      <p>
        The routes and the data about each place are generated automatically from external
        sources (OpenStreetMap, Google, Wikipedia) and from a language model, so they
        <strong> may contain errors, be out of date or be inaccurate</strong>:
        opening hours, ratings, accessibility or even whether a place exists. Always check
        important information before you set out.
      </p>
      <p>
        The paths shown are a guide and <strong>are not navigation directions</strong>. You are
        responsible for your own safety and for moving around in compliance with traffic rules and
        the conditions of the terrain. We are not liable for any damage or loss arising from the use
        of the routes.
      </p>

      <h3>Conditions of use</h3>
      <ul>
        <li>Use the service personally and not in an automated way: scraping content or flooding the API with mass requests is not allowed.</li>
        <li>There are usage limits for security and cost reasons; if they are reached, some features may be temporarily degraded.</li>
        <li>We do not guarantee continuous availability: the service depends on third-party APIs and may be interrupted or change without notice.</li>
        <li>We may modify or withdraw features, and update these terms; the date above indicates the latest version.</li>
      </ul>

      <h3>Attribution and intellectual property</h3>
      <p>
        Place data comes from Google Maps Platform and from OpenStreetMap (the latter under the
        ODbL license), and the texts and images from Wikipedia and Wikimedia Commons under their
        respective licenses. Places, photos, ratings and opening hours from Google Maps Platform
        are subject to its terms.
        Weather data comes from Open-Meteo (CC BY 4.0 license), route paths from
        OpenRouteService and city photos from Unsplash. The name, design and code of
        RandomTrip belong to its owner.
      </p>

      <h3>Affiliate links</h3>
      <p>
        The application may show sponsored links to tourist activity platforms, for which we may
        receive a commission. They do not influence the places suggested to you, which are
        selected from map data and how popular each place is.
      </p>

      <h3>Governing law</h3>
      <p>
        These terms are governed by Spanish law. Any dispute will be heard by the courts and
        tribunals that have jurisdiction under the applicable consumer regulations.
      </p>
    </div>
  );
}
