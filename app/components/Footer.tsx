export default function Footer() {
  return (
    <footer className="mt-8 border-t border-gray-200">
      <div className="max-w-5xl mx-auto px-4 py-4 text-xs text-gray-600 flex flex-col md:flex-row items-center justify-between gap-2">
        <p>© {new Date().getFullYear()} News Clone. All rights reserved.</p>
        <p>
          Built with <span className="font-semibold">Next.js</span> &{" "}
          <span className="font-semibold">Tailwind CSS</span>.
        </p>
      </div>
    </footer>
  );
}
