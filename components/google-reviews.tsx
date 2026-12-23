const googleProfileUrl =
  "https://www.google.com/search?q=LinkLady.cz&stick=H4sIAAAAAAAAAONgU1I1qDAxN7C0sExLNDS1sDQ3TEmxMqhIMTMwsDCwMDNKMjI2tjQ3WcTK7ZOZl-2TmFKpl1wFAJbsj8g3AAAA";

// Public Google profile checked on 2026-10-15. Quotes are short excerpts.
// Keep this visible snapshot separate from structured data: self-serving
// business reviews are not eligible for Google's review rich results.
const reviews = [
  {
    author: "Filip Martínek",
    quote: "… finální výsledek předčil má očekávání.",
  },
  { author: "Viktorie Vodáková", quote: "… lidské jednání a férový přístup." },
  {
    author: "Petra Dicová",
    quote: "Výsledná stránka vypadá přesně podle mých představ.",
  },
];

export default function GoogleReviews() {
  return (
    <section
      className="client-reviews"
      id="recenze"
      aria-labelledby="google-reviews-heading"
    >
      <div className="review-heading">
        <h2 id="google-reviews-heading">Co říkají klienti</h2>
        <a href={googleProfileUrl}>Všechny recenze na Googlu</a>
      </div>
      <div className="review-quotes">
        {reviews.map(({ author, quote }) => (
          <figure key={author}>
            <blockquote>„{quote}“</blockquote>
            <figcaption>{author}</figcaption>
          </figure>
        ))}
      </div>
      <p className="review-rating">
        <span aria-hidden="true">★★★★★</span>
        <span>
          <strong>5,0 z 5</strong> · 4 recenze na Googlu k{" "}
          <time dateTime="2026-10-15">15. 10. 2026</time>
        </span>
      </p>
    </section>
  );
}
