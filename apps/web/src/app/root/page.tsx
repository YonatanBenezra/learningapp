import { redirect } from "next/navigation";
import { loginPath } from "@/config/routes";

type RootAliasPageProps = {
  searchParams: Promise<{ next?: string }>;
};

/** `/root` → same as `/` → sign-in. */
export default async function RootAliasPage({ searchParams }: RootAliasPageProps) {
  const params = await searchParams;
  redirect(loginPath(params.next));
}