// Renders schema.org structured data as a JSON-LD script tag.
// "<" is escaped so content can never close the script tag (XSS safety).
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
