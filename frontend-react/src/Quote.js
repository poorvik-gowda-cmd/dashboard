import { useEffect, useState } from "react";

export default function Quote() {
  const [quote, setQuote] = useState("Loading...");

  useEffect(() => {
    fetch("http://localhost:5000/quote")
      .then(res => res.json())
      .then(data => setQuote(data.quote))
      .catch(() => setQuote("Quote unavailable"));
  }, []);

  return (
    <>
      <p>{quote}</p>
    </>
  );
}
