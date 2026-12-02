"use client";

import { useEffect, useState } from "react";

// Types out each word, pauses, deletes it, then moves to the next one.
export default function TypeWriter({ words }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    let timer;

    if (!deleting && text === word) {
      timer = setTimeout(() => setDeleting(true), 1600);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIndex((n) => n + 1);
    } else {
      timer = setTimeout(
        () =>
          setText(
            deleting
              ? word.slice(0, text.length - 1)
              : word.slice(0, text.length + 1)
          ),
        deleting ? 40 : 80
      );
    }

    return () => clearTimeout(timer);
  }, [text, deleting, index, words]);

  return (
    <span className="typed">
      {text}
      <span className="caret" aria-hidden="true" />
    </span>
  );
}
