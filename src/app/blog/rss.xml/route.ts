import { GET as getRss } from "@/app/rss.xml/route";

export function GET() {
  return getRss();
}
