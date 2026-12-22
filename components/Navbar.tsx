import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-4xl mx-auto flex items-center justify-between px-4 py-4">
        <Link href="/" className="font-bold text-lg">
          Dev Team Portfolio
        </Link>
        <div className="flex gap-6 text-sm">
          <Link href="/" className="hover:underline">Home</Link>
          <Link href="/about" className="hover:underline">About</Link>
          <Link href="/projects" className="hover:underline">Projects</Link>
        </div>
      </div>
    </nav>
  );
}