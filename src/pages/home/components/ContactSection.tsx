import { useScrollAnimation } from '../../../hooks/useScrollAnimation';

export default function ContactSection() {
  const { ref, isVisible } = useScrollAnimation(0.2);

  const socialLinks = [
    { icon: 'ri-instagram-line', url: 'https://instagram.com/thejoangenevieve', label: 'Instagram', handle: '@thejoangenevieve' },
    { icon: 'ri-linkedin-box-line', url: 'https://linkedin.com/in/genevievejoan', label: 'LinkedIn', handle: '@genevievejoan' },
    { icon: 'ri-twitter-x-line', url: 'https://x.com/joangeneviee', label: 'X', handle: '@joangeneviee' },
    { icon: 'ri-tiktok-line', url: 'https://tiktok.com/@vievedigitaldiary', label: 'TikTok', handle: '@vievedigitaldiary' },
  ];

  return (
    <section id="contact" ref={ref} className="py-24 sm:py-32 lg:py-40 bg-silver-100 border-t border-silver-200">
      <div className="max-w-5xl mx-auto px-6">

        {/* Heading */}
        <div className={`text-center mb-20 sm:mb-24 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
          <span className="text-[11px] sm:text-xs tracking-[0.3em] text-silver-500 uppercase">Get In Touch</span>
          <h2 className="font-display font-medium text-ink-gradient mt-5 leading-tight
            text-3xl sm:text-4xl lg:text-5xl">
            Let's create something amazing
          </h2>
        </div>

        {/* Primary CTA - Book a Call */}
        <div className={`mb-16 sm:mb-20 ${isVisible ? 'animate-fade-in animate-delay-200' : 'opacity-0'}`}>
          <a
            href="https://calendly.com/genevievejoanchris/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col sm:flex-row items-center justify-between gap-6 border border-silver-200 rounded-2xl p-8 sm:p-10 transition-all hover:border-silver-400 cursor-pointer bg-white"
          >
            <div className="text-center sm:text-left">
              <h3 className="font-display text-xl sm:text-2xl font-medium text-silver-950 mb-2">Book a strategy call</h3>
              <p className="text-sm text-silver-600">Let's discuss how I can help grow your brand</p>
            </div>
            <span className="inline-flex items-center gap-2 px-7 py-3 bg-silver-950 text-white rounded-full text-sm tracking-wide group-hover:bg-black transition-all whitespace-nowrap">
              Schedule Now
              <i className="ri-arrow-right-line text-base group-hover:translate-x-1 transition-transform"></i>
            </span>
          </a>
        </div>

        {/* Contact Cards */}
        <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 mb-20 ${isVisible ? 'animate-fade-in animate-delay-300' : 'opacity-0'}`}>
          <a
            href="mailto:genevievejoanchris@gmail.com"
            className="flex items-center gap-5 p-6 border border-silver-200 rounded-2xl transition-all hover:border-silver-400 cursor-pointer group bg-white"
          >
            <i className="ri-mail-line text-2xl text-silver-700 group-hover:text-silver-950 transition-colors"></i>
            <div className="min-w-0">
              <div className="text-[11px] tracking-widest text-silver-500 uppercase mb-1">Email</div>
              <div className="text-silver-900 text-sm truncate">genevievejoanchris@gmail.com</div>
            </div>
          </a>

          <a
            href="tel:+2348025588157"
            className="flex items-center gap-5 p-6 border border-silver-200 rounded-2xl transition-all hover:border-silver-400 cursor-pointer group bg-white"
          >
            <i className="ri-phone-line text-2xl text-silver-700 group-hover:text-silver-950 transition-colors"></i>
            <div>
              <div className="text-[11px] tracking-widest text-silver-500 uppercase mb-1">Phone</div>
              <div className="text-silver-900 text-sm">08025588157</div>
            </div>
          </a>
        </div>

        {/* Social Links */}
        <div className={`${isVisible ? 'animate-fade-in animate-delay-400' : 'opacity-0'}`}>
          <h3 className="text-center text-[11px] tracking-[0.3em] text-silver-500 uppercase mb-10">Connect</h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-3 p-6 border border-silver-200 rounded-2xl transition-all hover:border-silver-400 cursor-pointer bg-white"
              >
                <i className={`${social.icon} text-2xl text-silver-700 group-hover:text-silver-950 transition-colors`}></i>
                <span className="text-sm text-silver-900 tracking-wide">{social.label}</span>
                <span className="text-xs text-silver-500 truncate max-w-full">{social.handle}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className={`mt-24 pt-10 border-t border-silver-200 ${isVisible ? 'animate-fade-in animate-delay-500' : 'opacity-0'}`}>
          <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
            <div className="text-center md:text-left">
              <p className="font-display text-lg text-silver-950">Genevieve Joan</p>
              <p className="text-xs tracking-widest text-silver-500 uppercase mt-1">The Strategy Queen</p>
            </div>

            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-silver-300 text-silver-600 hover:border-silver-950 hover:text-white hover:bg-silver-950 transition-all cursor-pointer"
                  aria-label={social.label}
                >
                  <i className={`${social.icon} text-base`}></i>
                </a>
              ))}
            </div>

            <p className="text-xs text-silver-500 text-center md:text-right">
              © {new Date().getFullYear()} Genevieve Joan
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}