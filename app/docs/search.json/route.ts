import { listSearchEntries } from "../_lib/pages";

/** What the search looks through. It is a file of its own so that pages don't carry it. */
export function GET() {
  return Response.json(listSearchEntries());
}
