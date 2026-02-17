import Image from "next/image";
import Link from "next/link";
import { FaAngleRight } from "react-icons/fa";

export default function Home() {
  return (
    <section className="w-full py-16 bg-white">
      <div className="max-w-7xl mx-auto px-5">
        {/* Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* LEFT CONTENT */}
          <div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6">
              AI Customer Support <br />
              Built for Modern <br />
              Websites
            </h1>

            <p className="text-zinc-600 text-lg md:text-xl mb-8 max-w-xl">
              Enhance your customer service experience using cutting-edge AI
              technology designed to provide instant, accurate, and personalized
              support.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-black text-white px-6 py-3 rounded-xl hover:bg-zinc-800 transition">


                <Link href="/dashboard">
                  Get Started
                </Link>
              </button>

              <button className="border px-6 py-3 flex items-center gap-2 rounded-xl hover:bg-zinc-100 transition">
                Learn more <FaAngleRight />
              </button>
            </div>
          </div>

          {/* RIGHT CHAT PREVIEW */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="flex flex-col gap-3 bg-gradient-to-b from-zinc-50 to-zinc-100 border border-zinc-200 rounded-xl p-5 space-y-4 max-w-md w-full shadow-2xl">
              {/* Bot */}
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-zinc-900 rounded-full flex items-center justify-center text-white text-xs shrink-0">
                  🤖
                </div>
                <div className="bg-white rounded-lg p-3 max-w-xs border">
                  <p className="text-sm text-zinc-700">
                    Hello! How can I assist you today?
                  </p>
                </div>
              </div>

              {/* User */}
              <div className="flex justify-end">
                <div className="bg-zinc-900 text-white rounded-lg p-3 max-w-xs">
                  <p className="text-sm">
                    I need help integrating AI support into my website
                  </p>
                </div>
              </div>

              {/* Bot */}
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-zinc-900 rounded-full flex items-center justify-center text-white text-xs shrink-0">
                  🤖
                </div>
                <div className="bg-white rounded-lg p-3 max-w-xs border">
                  <p className="text-sm text-zinc-700">
                    Great! Just add our script and you're ready 🚀
                  </p>
                </div>
              </div>

              {/* Input */}
              <div className="flex gap-2 pt-2">
                <input
                  type="text"
                  placeholder="Type your message..."
                  className="flex-1 bg-white border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
                />
                <button className="bg-black text-white rounded-lg px-4 py-2 hover:bg-zinc-800 transition">
                  Send
                </button>
              </div>
            </div>

            {/* Floating Bot Button */}
            <button className="absolute -bottom-12 right-6 shadow-xl p-3 bg-black text-white rounded-full">
              🤖
            </button>
          </div>
        </div>
      </div>

      <Card />
    </section>
  );
}

function Card() {
  const features = [
    {
      title: "24/7 Availability",
      desc: "Round-the-clock support without human limitations",
    },
    {
      title: "Cost Reduction",
      desc: "Reduce support costs by up to 60% with automated responses",
    },
    {
      title: "Fast Response Time",
      desc: "Instant answers to customer queries in milliseconds",
    },
    {
      title: "Admin Controlled",
      desc: "Easily manage conversations and responses from dashboard",
    },
  ];
  return (
    <div className="bg-zinc-50 p-10">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h3 className="text-2xl md:text-3xl font-bold text-center text-zinc-900 my-30">
          Why Businesses Choose SupportAI
        </h3>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-9">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-white border border-zinc-200 rounded-xl p-6 shadow-md hover:shadow-xl transition duration-300"
            >
              <h4 className="text-lg font-semibold text-zinc-900 mb-2">
                {item.title}
              </h4>
              <p className="text-sm text-zinc-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
