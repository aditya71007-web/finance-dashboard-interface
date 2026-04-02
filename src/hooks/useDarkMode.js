import { useState, useEffect } from "react";

export default function useDarkMode() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.body.className = dark ? "bg-black text-white" : "bg-white text-black";
  }, [dark]);

  return { dark, setDark };
}
