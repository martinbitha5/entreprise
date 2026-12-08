import { notFound } from "next/navigation";

/** Any unknown URL under a language prefix renders the localised 404 page. */
export default function CatchAll() {
  notFound();
}
