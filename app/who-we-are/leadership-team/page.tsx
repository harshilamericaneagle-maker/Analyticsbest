import { redirect } from "next/navigation";

export default function LeadershipTeamPageRedirect() {
  redirect("/our-story?tab=leadership");
}
