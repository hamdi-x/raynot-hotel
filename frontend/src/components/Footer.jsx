export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-6 mt-10">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-3">
        <p className="text-sm">
          © {new Date().getFullYear()} Raynott Hotels. All rights reserved.
        </p>
        <p className="text-sm">
          International Luxury Stays in Dubai · Paris · Singapore · Mumbai
        </p>
      </div>
    </footer>
  );
}
