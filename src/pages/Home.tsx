import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, GraduationCap, Users, Trophy, BookOpen, Star, ArrowRight, Play, MapPin } from 'lucide-react';

const stats = [
  { label: 'Academic Excellence', value: '25+', sub: 'Years' },
  { label: 'Total Students', value: '15K+', sub: 'Enrolled' },
  { label: 'Experienced Faculty', value: '450+', sub: 'Teachers' },
  { label: 'Campuses Across TN', value: '18+', sub: 'Locations' },
];

const features = [
  {
    title: 'Modern Infrastructure',
    desc: 'State-of-the-art labs, activity centers, and smart classrooms.',
    icon: <BookOpen className="w-6 h-6" />,
  },
  {
    title: 'Holistic Development',
    desc: 'Focus on sports, arts, and character building beyond academics.',
    icon: <Trophy className="w-6 h-6" />,
  },
  {
    title: 'Professional Coaching',
    desc: 'Expert guidance for competitive exams like NEET and JEE.',
    icon: <GraduationCap className="w-6 h-6" />,
  },
  {
    title: 'Global Pedagogy',
    desc: 'Blending traditional values with international teaching methods.',
    icon: <Star className="w-6 h-6" />,
  },
];

export const Home = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-brand-bone overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-maroon/5 skew-x-12 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-orange/10 rounded-full -translate-x-1/2 translate-y-1/2 blur-3xl" />

        <div className="container mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-16 py-20">
          <div className="flex-1 space-y-8 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center space-x-2 bg-brand-orange/10 text-brand-orange px-4 py-2 rounded-full font-bold text-sm"
            >
              <Trophy className="w-4 h-4" />
              <span>Ranked #1 for Holistic Education</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-serif font-bold text-brand-maroon leading-[1.1]"
            >
              Academic Excellence <br className="hidden md:block" />
              <span className="text-brand-orange italic">Meets Holistic Growth</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-brand-charcoal/70 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              Empowering the next generation with values, wisdom, and the skills to excel in an ever-changing world. Join the legacy of Bodhi.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button className="w-full sm:w-auto bg-brand-maroon text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center space-x-2 group shadow-xl shadow-brand-maroon/20 hover:shadow-2xl transition-all">
                <span>Apply Now 2025-26</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="w-full sm:w-auto bg-white text-brand-maroon border-2 border-brand-maroon/10 px-8 py-4 rounded-xl font-bold flex items-center justify-center space-x-3 hover:bg-brand-maroon/5 transition-all">
                <div className="w-8 h-8 rounded-full bg-brand-orange flex items-center justify-center">
                  <Play className="w-4 h-4 text-white fill-current ml-0.5" />
                </div>
                <span>Virtual Tour</span>
              </button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', damping: 20 }}
            className="flex-1 relative"
          >
            <div className="relative z-10 rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white">
              <img
                src="https://images.unsplash.com/photo-1544717297-fa15c3902726?auto=format&fit=crop&q=80&w=1200"
                alt="Student Excellence"
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Floating Badges */}
            <div className="absolute -top-10 -left-10 bg-white p-6 rounded-2xl shadow-xl z-20 flex items-center space-x-4">
              <div className="w-12 h-12 rounded-full bg-brand-orange/20 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-brand-orange" />
              </div>
              <div>
                <p className="text-xs text-brand-charcoal/50 font-bold uppercase tracking-wider">Success Rate</p>
                <p className="text-xl font-bold text-brand-maroon">98.5%</p>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 bg-brand-maroon p-6 rounded-2xl shadow-xl z-20 flex items-center space-x-4 text-white">
              <Users className="w-6 h-6" />
              <div>
                <p className="text-xs text-white/60 font-bold uppercase tracking-wider">Campus Life</p>
                <p className="text-xl font-bold">Vibrant Community</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-20 relative z-20 -mt-10 mx-6 md:mx-12 rounded-[2rem] shadow-2xl">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            {stats.map((stat, idx) => (
              <div key={idx} className="space-y-2">
                <h3 className="text-4xl md:text-5xl font-bold text-brand-maroon">{stat.value}</h3>
                <div className="space-y-0.5">
                  <p className="text-sm font-bold text-brand-charcoal uppercase tracking-widest">{stat.sub}</p>
                  <p className="text-xs text-brand-charcoal/50">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-brand-bone">
        <div className="container mx-auto px-6 text-center max-w-4xl mb-16">
          <h2 className="text-sm font-bold text-brand-orange uppercase tracking-[0.3em] mb-4">Why Bodhi Campus?</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-brand-maroon">Redefining Education for the Modern Era</h3>
          <p className="mt-6 text-lg text-brand-charcoal/60">We provide a platform where curiosity meets inspiration, and effort meets achievement.</p>
        </div>

        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10 }}
              className="bg-white p-10 rounded-[2rem] shadow-lg border border-brand-maroon/5 hover:border-brand-maroon/20 hover:shadow-2xl transition-all duration-300"
            >
              <div className="w-16 h-16 bg-brand-maroon/5 text-brand-orange rounded-2xl flex items-center justify-center mb-8">
                {feature.icon}
              </div>
              <h4 className="text-xl font-serif font-bold text-brand-maroon mb-4">{feature.title}</h4>
              <p className="text-brand-charcoal/60 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="bg-brand-maroon rounded-[3rem] p-12 md:p-20 relative overflow-hidden text-center text-white">
            <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/10 rounded-full translate-x-1/2 -translate-y-1/2 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/3 translate-y-1/3 blur-2xl" />
            
            <div className="relative z-10 max-w-3xl mx-auto space-y-10">
              <h2 className="text-4xl md:text-6xl font-serif font-bold leading-tight">Begin Your Journey to Academic Brilliance</h2>
              <p className="text-lg md:text-xl text-white/80">Applications for the Academic Year 2025-26 are now open across all our campuses. Secured placements, expert faculty, and World-class facilities await you.</p>
              <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
                <button className="w-full sm:w-auto bg-brand-orange hover:bg-orange-600 text-white px-10 py-5 rounded-xl font-bold transition-all shadow-xl shadow-brand-orange/20">
                  Enquire Now
                </button>
                <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/30 backdrop-blur-md px-10 py-5 rounded-xl font-bold transition-all">
                  Fee Structure
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Campus Locations Preview */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row justify-between items-end gap-8 mb-16">
            <div className="max-w-2xl">
              <h2 className="text-sm font-bold text-brand-orange uppercase tracking-[0.3em] mb-4">Our Presence</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-brand-maroon">Campuses Rooted in Tradition, Growing with Innovation</h3>
            </div>
            <button className="text-brand-maroon font-bold flex items-center space-x-2 group">
              <span>View All Campuses</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="group relative rounded-[2rem] overflow-hidden shadow-xl aspect-[4/5]">
                <img
                  src={`https://images.unsplash.com/photo-${i === 1 ? '1523050853063-8805af9e29ad' : i === 2 ? '1519389950473-47ba0277781c' : '1497633272991-4df204797bb5'}?auto=format&fit=crop&q=80&w=800`}
                  alt="Campus"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-maroon via-brand-maroon/20 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />
                <div className="absolute bottom-0 left-0 right-0 p-10 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h4 className="text-2xl font-serif font-bold mb-2">Campus {i === 1 ? 'Chennai East' : i === 2 ? 'Coimbatore' : 'Madurai Main'}</h4>
                  <p className="text-white/70 text-sm mb-6 flex items-center">
                    <MapPin className="w-4 h-4 mr-2" />
                    Premium Educational Hub
                  </p>
                  <button className="bg-brand-orange text-white px-6 py-3 rounded-lg font-bold text-sm">
                    View Campus
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
