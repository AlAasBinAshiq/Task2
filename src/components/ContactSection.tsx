import { Phone, MessageSquare, Video, Mail } from "lucide-react";
import Image from "next/image";

export default function ContactSection() {
  return (
    <section id="contact" className="w-full bg-white py-16 px-4 md:px-10 lg:px-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
       
        <div>
          <h2 className="text-orange-400 font-bold text-base mb-2">Our Contact Us</h2>
          <h2 className="text-2xl md:text-3xl font-extrabold text-blue-950 mb-3">
            Easy to contact us
          </h2>
          <p className="text-gray-600 mb-8 max-w-md text-sm leading-relaxed">
            We always ready to help by providing the best services for you.
            We believe a good place to live can make your life better.
          </p>

        
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              { icon: <Phone className="text-blue-600 w-5 h-5" />, title: "Call", action: "Call now" },
              { icon: <MessageSquare className="text-blue-600 w-5 h-5" />, title: "Chat", action: "Chat now" },
              { icon: <Video className="text-blue-600 w-5 h-5" />, title: "Video Call", action: "Video Call now" },
              { icon: <Mail className="text-blue-600 w-5 h-5" />, title: "Message", action: "Message now" },
            ].map((item, i) => (
              <div
                key={i}
                className="border rounded-lg p-3 shadow-sm bg-white hover:shadow-md hover:scale-105 transition-transform duration-300 ease-in-out"
              >
                <div className="flex items-center gap-2 mb-2">
                  {item.icon}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-800">{item.title}</h4>
                    <p className="text-xs text-gray-500">021 123 145 14</p>
                  </div>
                </div>
                <button className="w-full py-1.5 text-xs px-2 rounded-md bg-blue-100 text-blue-700 font-medium hover:bg-blue-200 transition">
                  {item.action}
                </button>
              </div>
            ))}
          </div>
        </div>

        
        <div className="flex justify-center">
          <Image
            src="/property2.jpeg"
            alt="Contact"
            width={400}
            height={480}
            className="rounded-t-[400px] shadow-lg object-cover"
          />
        </div>
      </div>
    </section>
  );
}
