import Link from "next/link";
import Dashboard from "./Dashboard";

export default async function Header({ user }: { user: any }) {

  console.log("User in header", user);

  return (
    <div className="w-full  bg-gray-100 sticky top-0 z-10 border-b">
      <div className="max-w-7xl mx-auto  flex items-center justify-between h-full py-5">
        <div className="cursor-pointer font-bold text-xl">
          <Link href="/">SupportAI</Link>
        </div>
        <div>
          {user ? (
            <Dashboard user={user} />
          ) : (
            <Link
              href="/api/auth/login"
              className="bg-black text-white rounded-3xl px-8 py-2 inline-block"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </div >
  );
}

