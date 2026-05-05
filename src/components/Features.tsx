import { Zap, Shield, Smartphone, Lock, Download, Clock, Sparkles, Globe, Layers, Crown } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Compress PDFs instantly in your browser without uploading to servers',
    gradient: 'from-amber-400 to-orange-500',
    bgLight: 'from-amber-50 to-orange-50',
  },
  {
    icon: Shield,
    title: '100% Secure',
    description: 'All processing happens locally. Your files never leave your device',
    gradient: 'from-emerald-400 to-teal-500',
    bgLight: 'from-emerald-50 to-teal-50',
  },
  {
    icon: Smartphone,
    title: 'Mobile Friendly',
    description: 'Works perfectly on all devices - desktop, tablet, and mobile phones',
    gradient: 'from-blue-400 to-indigo-500',
    bgLight: 'from-blue-50 to-indigo-50',
  },
  {
    icon: Lock,
    title: 'Privacy First',
    description: 'No registration, no account needed. Complete anonymity guaranteed',
    gradient: 'from-purple-400 to-violet-500',
    bgLight: 'from-purple-50 to-violet-50',
  },
  {
    icon: Download,
    title: 'Easy Download',
    description: 'Get your compressed files instantly with just one click',
    gradient: 'from-rose-400 to-pink-500',
    bgLight: 'from-rose-50 to-pink-50',
  },
  {
    icon: Clock,
    title: '24/7 Available',
    description: 'Use anytime, anywhere - no downtime, always accessible online',
    gradient: 'from-cyan-400 to-sky-500',
    bgLight: 'from-cyan-50 to-sky-50',
  },
  {
    icon: Globe,
    title: 'Multi-Language',
    description: 'Supports all languages and character sets including Hindi, Arabic, Chinese',
    gradient: 'from-emerald-400 to-green-500',
    bgLight: 'from-emerald-50 to-green-50',
  },
  {
    icon: Layers,
    title: 'Batch Processing',
    description: 'Process multiple files simultaneously with our advanced queuing system',
    gradient: 'from-fuchsia-400 to-purple-500',
    bgLight: 'from-fuchsia-50 to-purple-50',
  },
  {
    icon: Crown,
    title: 'Premium Quality',
    description: 'Enterprise-grade compression with no watermarks or file size limits',
    gradient: 'from-amber-400 to-yellow-500',
    bgLight: 'from-amber-50 to-yellow-50',
  },
];

export default function Features() {
  return (
    <section className="relative px-4 sm:px-6 lg:px-8 py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-slate-50 to-white" />
      
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float-delayed" />
      
      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-100 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-600">Premium Features</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Why Choose 
            <span className="gradient-text"> PDFCompress Pro</span>?
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            The most trusted online PDF toolbox - trusted by over <span className="font-semibold text-blue-600">50,000+ users</span> monthly
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="group relative bg-white p-8 rounded-2xl border border-slate-100 hover:border-transparent transition-all duration-500 hover:shadow-2xl hover:shadow-blue-200/50 hover:-translate-y-2 overflow-hidden"
              >
                {/* Gradient Overlay on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.bgLight} opacity-0 group-hover:opacity-100 transition-all duration-500`} />
                
                <div className="relative">
                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} p-0.5 mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                    <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center">
                      <Icon className={`w-7 h-7 text-transparent bg-clip-text bg-gradient-to-br ${feature.gradient}`} />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:translate-x-1 transition-transform duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed group-hover:text-slate-700 transition-colors duration-300">
                    {feature.description}
                  </p>

                  {/* Bottom Gradient Line */}
                  <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.gradient} scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-full`} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
