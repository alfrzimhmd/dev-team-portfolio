export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 mt-16">
      <div className="max-w-4xl mx-auto px-4 py-6 text-sm text-gray-500">
        © {new Date().getFullYear()} Dev Team Portfolio — built with Next.js
      </div>
    </footer>
  );
}