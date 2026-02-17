import React from "react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#18181b] text-white">
      <div className="max-w-7xl mx-auto px-5 py-10">
        {/* Top Section */}
        <div className="grid md:grid-cols-3 gap-10 border-b border-gray-700 pb-8">
          {/* About */}
          <div>
            <h1 className="font-bold text-2xl mb-3">SupportAI</h1>
            <p className="text-[#89909c] text-sm leading-6">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis
              soluta fugiat unde. Est modi cumque dicta maxime voluptate ab!
              Vitae distinctio.
            </p>
          </div>

          {/* Links */}
          <div className="md:text-center">
            <h2 className="font-semibold text-xl mb-3">Quick Links</h2>
            <ul className="text-[#89909c] space-y-2">
              <li className="hover:text-white cursor-pointer">Home</li>
              <li className="hover:text-white cursor-pointer">Features</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="font-semibold text-xl mb-3">Contact</h2>
            <ul className="text-[#89909c] space-y-2">
              <li>Email: support@chatbot.com</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <p className="text-center text-sm text-gray-400 mt-6">
          © 2026 SupportAI. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
