export default function Footer() {
  return (
    <footer className="bg-black text-gray-300 py-8">
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Social Links */}
        <div className="flex justify-center space-x-6 mb-4">
          <a
            href="https://github.com/emreesahin"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            <i className="fab fa-github text-2xl"></i>
          </a>
          <a
            href="https://linkedin.com/in/emresahinn"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#0A66C2] transition"
          >
            <i className="fab fa-linkedin text-2xl"></i>
          </a>
          <a
            href="mailto:emreshn10@icloud.com"
            className="hover:text-[#EA4335] transition"
          >
            <i className="fas fa-envelope text-2xl"></i>
          </a>
        </div>

        {/* Copyright */}
        <p className="text-sm">
          © {new Date().getFullYear()} Emre Şahin — All Rights Reserved
        </p>
      </div>
    </footer>
  );
}
