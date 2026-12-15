import { redirect } from "next/navigation";
import { loginPath } from "@/config/routes";

type LoginRedirectProps = {
  searchParams: Promise<{ next?: string }>;
};

export default async function LoginRedirectPage({ searchParams }: LoginRedirectProps) {
  const params = await searchParams;
  redirect(loginPath(params.next));
}