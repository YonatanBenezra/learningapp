import { redirect } from "next/navigation";
import { loginPath } from "@/config/routes";

type RootPageProps = {
  searchParams: Promise<{ next?: string }>;
};

/** App root → canonical sign-in (`/sign-in`). */
export default async function RootPage({ searchParams }: RootPageProps) {
  const params = await searchParams;
  redirect(loginPath(params.next));
}