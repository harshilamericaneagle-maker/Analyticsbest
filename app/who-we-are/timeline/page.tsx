import { redirect } from "next/navigation";

export default function TimelinePageRedirect() {
  redirect("/our-story?tab=timeline");
}
