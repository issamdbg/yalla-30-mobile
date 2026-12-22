import { Building2, Handshake, Users, TrendingUp, ArrowRight } from 'lucide-react';

export function PartnerSection() {
  const benefits = [
    {
      title: 'Global Visibility',
      description: 'Showcase your tourism services to millions of international football fans traveling to Morocco.',
      icon: <Users className="w-6 h-6" />
    },
    {
      title: 'Direct Bookings',
      description: 'Receive direct leads and bookings for your hotel, restaurant, or transport service through our B2B portal.',
      icon: <Handshake className="w-6 h-6" />
    },
    {
      title: 'Sponsored Listings',
      description: 'Get premium placement in our smart recommendation engine based on user budgets and preferences.',
      icon: <TrendingUp className="w-6 h-6" />
    }
  ];

  return (
    <section className="py-32 bg-bg-light dark:bg-gray-950 transition-colors relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-24">
          <div className="lg:w-1/2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-morocco-green/10 text-morocco-green text-xs font-bold uppercase tracking-widest mb-6">
              <Building2 className="w-4 h-4" />
              B2B Opportunities
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-8 tracking-tighter leading-none">
              Grow Your Business <br/>
              <span className="text-morocco-green underline decoration-morocco-gold/30">With Yalla 30</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-10 max-w-xl">
              Are you a Moroccan hotel owner, restaurateur, or tourism operator? Partner with the official digital platform of the 2030 World Cup.
            </p>
            <div className="flex flex-wrap gap-4">
               <button className="px-8 py-4 bg-morocco-green text-white font-black rounded-2xl shadow-xl shadow-morocco-green/20 hover:scale-105 transition-all">
                 Become a Partner
               </button>
               <button className="px-8 py-4 glass-morphism text-gray-900 dark:text-white font-bold rounded-2xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all border-none">
                 Download Media Kit
               </button>
            </div>
          </div>

          <div className="lg:w-1/2 grid grid-cols-1 gap-6">
            {benefits.map((benefit, index) => (
              <div 
                key={index} 
                className="group p-8 glass-morphism rounded-[2rem] border-white/40 dark:border-white/5 hover:border-morocco-green/30 transition-all duration-500 hover:translate-x-4"
              >
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-morocco-green/10 text-morocco-green flex items-center justify-center shrink-0 group-hover:bg-morocco-green group-hover:text-white transition-colors">
                    {benefit.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-gray-900 dark:text-white mb-2">{benefit.title}</h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{benefit.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="premium-gradient-red rounded-[3rem] p-12 md:p-20 relative overflow-hidden shadow-2xl group/cta">
          <video 
            autoPlay 
            muted 
            loop 
            className="absolute inset-0 w-full h-full object-cover opacity-20 transition-opacity duration-1000 group-hover:opacity-30"
          >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-top-view-of-a-busy-city-at-night-3444-large.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-morocco-red via-morocco-red/80 to-transparent"></div>

          <div className="relative z-10 max-w-2xl">
            <h3 className="text-4xl md:text-5xl font-black text-white mb-6 leading-none tracking-tighter">
              Ready to welcome <br/>the world?
            </h3>
            <p className="text-red-100 text-lg mb-10 font-medium">
              Join 500+ local businesses already integrated into the Yalla 30 ecosystem.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-10 py-5 bg-white text-morocco-red font-black rounded-2xl shadow-2xl hover:scale-105 transition-all flex items-center justify-center gap-3 group/btn">
                Register Your Service
                <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-2 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
