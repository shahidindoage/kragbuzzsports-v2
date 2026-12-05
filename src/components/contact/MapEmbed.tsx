import { mapEmbedUrl } from "../../data/contact";
import "./MapEmbed.css";

/** Full-width map of the KragBuzz premises, as at the end of the original page. */
export default function MapEmbed() {
  return (
    <section className="map-embed" aria-label="Find us on the map">
      <iframe
        src={mapEmbedUrl}
        title="KragBuzz Sports, New Mandoli Industrial Area, New Delhi"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
    </section>
  );
}
