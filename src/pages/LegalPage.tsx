import { Link } from 'react-router-dom';
import { Shield, FileText, AlertTriangle, Lock, Eye, Globe, Cookie, Trash2, CheckCircle } from 'lucide-react';

interface LegalPageProps {
  type: 'privacy' | 'terms' | 'disclaimer';
}

export default function LegalPage({ type }: LegalPageProps) {
  const config = {
    privacy: {
      title: 'Privacy Policy',
      icon: Shield,
      gradient: 'from-blue-600 to-blue-700',
      updated: 'January 2025',
    },
    terms: {
      title: 'Terms of Service',
      icon: FileText,
      gradient: 'from-purple-600 to-purple-700',
      updated: 'January 2025',
    },
    disclaimer: {
      title: 'Disclaimer',
      icon: AlertTriangle,
      gradient: 'from-amber-600 to-orange-600',
      updated: 'January 2025',
    },
  };

  const page = config[type];
  const Icon = page.icon;

  return (
    <div>
      <section className={`relative pt-28 pb-12 px-4 bg-gradient-to-br ${page.gradient} overflow-hidden`}>
        <div className="absolute inset-0"><div className="absolute top-10 right-10 w-64 h-64 bg-white/10 rounded-full filter blur-3xl" /></div>
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Icon className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-black text-white mb-2">{page.title}</h1>
          <p className="text-white/70 text-sm">Last updated: {page.updated}</p>
        </div>
      </section>

      <section className="px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 sm:p-12">
            {type === 'privacy' && (
              <div className="space-y-8 text-slate-600">
                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex items-start gap-3">
                  <Lock className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-blue-800"><strong>Summary:</strong> Your files are processed entirely in your browser. We DO NOT upload, store, or access your files. We only collect anonymous usage analytics.</p>
                </div>

                <Section icon={Eye} title="1. Information We Collect">
                  <p><strong>Files:</strong> Your PDF files are processed entirely in your browser. We never upload, store, or access your files on any server.</p>
                  <p><strong>Usage Data:</strong> We collect anonymous analytics (page views, browser type) to improve our service.</p>
                  <p><strong>Cookies:</strong> We use cookies for Google AdSense advertising and analytics.</p>
                </Section>

                <Section icon={Globe} title="2. How We Use Information">
                  <ul className="list-disc pl-6 space-y-1">
                    <li>To provide and maintain our PDF tools</li>
                    <li>To improve user experience</li>
                    <li>To show relevant ads via Google AdSense</li>
                    <li>To analyze website traffic</li>
                  </ul>
                </Section>

                <Section icon={Lock} title="3. Data Security">
                  <p>Your files are 100% secure. All processing happens in your browser — documents never leave your device. We use SSL encryption for all connections.</p>
                </Section>

                <Section icon={Cookie} title="4. Cookies & Advertising">
                  <p>We use Google AdSense to display ads. Google uses cookies to serve ads based on your visits. You can opt out at <strong>Google Ads Settings</strong>.</p>
                </Section>

                <Section icon={Trash2} title="5. Your Rights">
                  <p>You have the right to access, correct, or delete your personal data. Since we don't store your files, there's nothing to delete from our servers.</p>
                </Section>

                <Section icon={Globe} title="6. Third-Party Services">
                  <p>We use Google AdSense for advertising and Google Analytics for traffic analysis. These services have their own privacy policies.</p>
                </Section>

                <Section icon={FileText} title="7. Changes">
                  <p>We may update this policy. Changes will be posted on this page with an updated date.</p>
                </Section>
              </div>
            )}

            {type === 'terms' && (
              <div className="space-y-8 text-slate-600">
                <Section icon={CheckCircle} title="1. Acceptance of Terms">
                  <p>By using PDFCompress Pro, you agree to these Terms of Service. If you disagree, please do not use our website.</p>
                </Section>

                <Section icon={Globe} title="2. Service Description">
                  <p>PDFCompress Pro provides free online PDF tools including compression, conversion, OCR, watermarking, and more. All tools are provided "as is".</p>
                </Section>

                <Section icon={CheckCircle} title="3. Free Service">
                  <p>Our services are completely free. We generate revenue through advertisements. We reserve the right to introduce premium features in the future.</p>
                </Section>

                <Section icon={AlertTriangle} title="4. User Responsibilities">
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Do not use our services for illegal purposes</li>
                    <li>Do not attempt to hack or misuse our tools</li>
                    <li>You are responsible for files you process</li>
                    <li>Do not use automated bots or scripts</li>
                  </ul>
                </Section>

                <Section icon={FileText} title="5. Intellectual Property">
                  <p>All content and code on PDFCompress Pro is owned by us and protected by copyright laws.</p>
                </Section>

                <Section icon={AlertTriangle} title="6. Limitation of Liability">
                  <p>PDFCompress Pro is not liable for any damages from using our services. We don't guarantee specific results. Use at your own risk.</p>
                </Section>

                <Section icon={Globe} title="7. Advertisements">
                  <p>We display ads through Google AdSense. We're not responsible for third-party ad content.</p>
                </Section>

                <Section icon={FileText} title="8. Modifications">
                  <p>We may modify these terms anytime. Continued use means acceptance of new terms.</p>
                </Section>
              </div>
            )}

            {type === 'disclaimer' && (
              <div className="space-y-8 text-slate-600">
                <div className="bg-amber-50 p-4 rounded-xl border border-amber-100 flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-amber-800"><strong>Important:</strong> This website provides tools "as is" without any warranties. Use at your own discretion.</p>
                </div>

                <Section icon={AlertTriangle} title="1. General Disclaimer">
                  <p>All information on PDFCompress Pro is for general purposes only. We make no warranties about accuracy, reliability, or completeness.</p>
                </Section>

                <Section icon={FileText} title="2. Tools Disclaimer">
                  <p>Our PDF tools are provided "as is". We cannot guarantee specific compression ratios, conversion quality, or OCR accuracy. Results may vary.</p>
                </Section>

                <Section icon={Globe} title="3. External Links">
                  <p>We may link to external websites. We're not responsible for their content, accuracy, or practices.</p>
                </Section>

                <Section icon={AlertTriangle} title="4. Ads Disclaimer">
                  <p>Ads are served by Google AdSense. We're not responsible for products or services advertised. Clicking ads is at your own risk.</p>
                </Section>

                <Section icon={FileText} title="5. Fair Use">
                  <p>This website uses brand names and logos for identification purposes only, constituting fair use under copyright law.</p>
                </Section>

                <Section icon={AlertTriangle} title="6. Professional Disclaimer">
                  <p>PDFCompress Pro is not a substitute for professional document management. For critical documents, verify results independently.</p>
                </Section>
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/privacy-policy" className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${type === 'privacy' ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-300'}`}>Privacy Policy</Link>
            <Link to="/terms" className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${type === 'terms' ? 'bg-purple-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:border-purple-300'}`}>Terms of Service</Link>
            <Link to="/disclaimer" className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${type === 'disclaimer' ? 'bg-amber-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:border-amber-300'}`}>Disclaimer</Link>
          </div>

          <div className="mt-8 text-center">
            <Link to="/" className="text-blue-600 hover:underline text-sm">← Back to Home</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function Section({ icon: Icon, title, children }: { icon: React.ElementType; title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2 mb-3">
        <Icon className="w-5 h-5 text-blue-600" /> {title}
      </h2>
      <div className="space-y-2">{children}</div>
    </div>
  );
}
