import { Star, Quote, Sparkles } from 'lucide-react';

const testimonials = [
  {
    name: 'Rajesh Kumar',
    role: 'Software Developer',
    text: 'Bilkul amazing tool! Mere large assignment files ko compress kiya aur size 80% kam ho gaya. Bahut helpful! Highly recommend for all Indian students.',
    rating: 5,
    avatar: '👨‍💻',
    location: 'Mumbai, India',
  },
  {
    name: 'Priya Sharma',
    role: 'Office Manager',
    text: 'Company mein email attachments ke liye perfect hai. Koi registration bhi nahi, bilkul free. PMO mein daily use karte hain.',
    rating: 5,
    avatar: '👩‍💼',
    location: 'Delhi, India',
  },
  {
    name: 'Amit Patel',
    role: 'Digital Marketer',
    text: 'Client ko documents bhejne se pehle compress karti hoon. Super fast aur reliable. Best free PDF tool I have ever used!',
    rating: 5,
    avatar: '👨‍💻',
    location: 'Ahmedabad, India',
  },
  {
    name: 'Sarah Johnson',
    role: 'Freelancer',
    text: 'Been using this for months. The OCR feature is a game-changer for digitizing old documents. Truly the best free PDF suite online!',
    rating: 5,
    avatar: '👩‍💻',
    location: 'New York, USA',
  },
  {
    name: 'Mohammed Ali',
    role: 'University Professor',
    text: 'My students use this for assignment submissions. The compression quality is unmatched. And its completely FREE! Amazing.',
    rating: 5,
    avatar: '👨‍🏫',
    location: 'Dubai, UAE',
  },
  {
    name: 'Sneha Gupta',
    role: 'Teacher',
    text: 'Students ke PDFs ko organize karna ab bahut aasan ho gaya. Image to PDF feature aur watermark tool life saver hai!',
    rating: 5,
    avatar: '👩‍🏫',
    location: 'Pune, India',
  },
];

export default function Testimonials() {
  return (
    <section className="relative px-4 sm:px-6 lg:px-8 py-24 overflow-hidden bg-white">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full filter blur-3xl opacity-30" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-purple-100 to-pink-100 rounded-full filter blur-3xl opacity-30" />

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-100 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span className="text-sm font-medium text-amber-600">5 Star Reviews</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Loved by Users 
            <span className="gradient-text"> Worldwide</span> 🌍
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Join 50,000+ happy users who trust us with their PDF documents
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="group relative bg-white p-8 rounded-2xl border border-slate-100 hover:border-blue-200 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-100 hover:-translate-y-1"
            >
              {/* Quote Icon */}
              <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote className="w-12 h-12 text-blue-600" />
              </div>

              {/* Rating Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Text */}
              <p className="text-slate-700 mb-6 leading-relaxed relative z-10">
                "{testimonial.text}"
              </p>

              {/* User Info */}
              <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl flex items-center justify-center text-xl shadow-lg shadow-blue-200">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-semibold text-slate-900">{testimonial.name}</div>
                  <div className="text-sm text-slate-500">{testimonial.role}</div>
                  <div className="text-xs text-slate-400">{testimonial.location}</div>
                </div>
              </div>

              {/* Bottom Gradient Line */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-full" />
            </div>
          ))}
        </div>

        {/* Trust Badge */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-6 px-8 py-4 bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl shadow-xl">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
              <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
              <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
              <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
              <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
            </div>
            <div className="text-white">
              <span className="font-bold text-lg">4.9</span>
              <span className="text-slate-300">/5.0 Average Rating</span>
            </div>
            <div className="text-slate-400 text-sm border-l border-slate-700 pl-6">
              Based on <span className="font-semibold text-white">2,847+ reviews</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
