import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    q: "Kya ye tool bilkul free hai?",
    a: "Bilkul! 100% free hai. Koi hidden charges nahi, koi registration nahi, koi limit nahi. Jab chahe tab use karein!"
  },
  {
    q: "Kya mera PDF secure hai?",
    a: "Bilkul secure! Saare files aapke browser mein locally process hote hain. Koi bhi file server par upload nahi hoti. Aapki privacy 100% protected hai."
  },
  {
    q: "Maximum file size kitna ho sakta hai?",
    a: "Koi limit nahi hai! Aap jitna bada file chahe compress kar sakte hain. Lekin mobile par 50MB tak recommend karte hain."
  },
  {
    q: "Kya mobile se bhi use kar sakte hain?",
    a: "Haan! Poori tarah mobile-friendly hai. iOS aur Android dono par perfectly kaam karta hai."
  },
  {
    q: "Kya koi quality loss hota hai compression mein?",
    a: "Bahut minimal. Hamari smart compression technology text clarity maintain karti hai jabki images ko optimize karti hai. Usually 95%+ quality preserve hoti hai."
  },
  {
    q: "Kon si files ko PDF mein convert kar sakte hain?",
    a: "Aap images (JPG, PNG, WebP), Word documents (.doc, .docx), aur almost kisi bhi printable format ko PDF mein convert kar sakte hain."
  },
  {
    q: "OCR kaise kaam karta hai?",
    a: "OCR yaani Optical Character Recognition. Ye scanned documents ya images se text extract karta hai. Accuracy 99%+ hoti hai clear documents ke liye."
  },
  {
    q: "Kya watermark hataya ja sakta hai?",
    a: "Yeh tool only watermark ADD karta hai. Watermark permanent part ban jata hai PDF ka, bahut mushkil se hat sakta hai."
  },
  {
    q: "Kya batch processing available hai?",
    a: "Currently ek file ek time par process hoti hai. Batch processing feature jald aa raha hai!"
  },
  {
    q: "Kaise contact karein?",
    a: "Footer mein diye gaye social media links ya email se contact kar sakte hain. Hum 24 hours mein reply karte hain."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="px-4 sm:px-6 lg:px-8 py-20 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full mb-4">
            <HelpCircle className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-600">FAQ</span>
          </div>
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-slate-600">
            Everything you need to know about our PDF tools
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className={`bg-white rounded-2xl border border-slate-200 transition-all duration-300 overflow-hidden ${
                openIndex === idx ? 'shadow-lg border-blue-300' : 'hover:border-slate-300 hover:shadow-md'
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="font-semibold text-slate-900 pr-4">
                  {faq.q}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 transition-transform duration-300 flex-shrink-0 ${
                    openIndex === idx ? 'rotate-180 text-blue-600' : ''
                  }`}
                />
              </button>
              
              <div
                className={`transition-all duration-300 overflow-hidden ${
                  openIndex === idx ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-6 pb-6">
                  <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-4" />
                  <p className="text-slate-600 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
