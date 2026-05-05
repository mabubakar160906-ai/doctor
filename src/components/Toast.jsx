import { useEffect, useState } from "react";

export default function Toast({ message, onDone }) {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => { setShow(false); onDone?.(); }, 3200);
    return () => clearTimeout(t);
  }, [onDone]);
  if (!show) return null;
  return <div className="toast">{message}</div>;
}
