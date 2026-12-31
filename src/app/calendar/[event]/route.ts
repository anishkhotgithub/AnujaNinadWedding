import { wedding } from "@/config/wedding";
import { buildIcs, eventIds, isEventId } from "@/lib/calendar";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return eventIds.map((id) => ({ event: `${id}.ics` }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ event: string }> },
) {
  const { event } = await params;
  const id = event.replace(/\.ics$/, "");
  if (!isEventId(id)) return new Response("Not found", { status: 404 });

  return new Response(buildIcs(wedding.events[id]), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `inline; filename="ninaad-anuja-${id}.ics"`,
    },
  });
}
