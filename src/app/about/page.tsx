import { Mountain, Leaf, Users, Award, MapPin, Clock } from 'lucide-react';

export default function AboutPage() {
  const stats = [
    { icon: Mountain, label: 'Tea Gardens', value: '50+' },
    { icon: Leaf, label: 'Tea Varieties', value: '25+' },
    { icon: Users, label: 'Happy Customers', value: '10,000+' },
    { icon: Award, label: 'Years of Excellence', value: '15+' },
  ];

  const timeline = [
    {
      year: '2008',
      title: 'Foundation',
      description: 'Nepal Tea Exchange was founded with a vision to bring the finest Himalayan teas to the world.',
    },
    {
      year: '2012',
      title: 'First Export',
      description: 'Successfully exported our first batch of premium Ilam black tea to international markets.',
    },
    {
      year: '2015',
      title: 'Organic Certification',
      description: 'Achieved organic certification for all our tea gardens, ensuring the highest quality standards.',
    },
    {
      year: '2018',
      title: 'Global Expansion',
      description: 'Expanded our reach to over 20 countries, sharing Nepal&apos;s tea heritage worldwide.',
    },
    {
      year: '2023',
      title: 'Digital Platform',
      description: 'Launched our online platform to connect tea lovers directly with our premium collection.',
    },
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white-800 mb-6">About Nepal Tea Exchange</h1>
        <p className="text-xl text-white-600 max-w-3xl mx-auto">
          We are passionate about bringing the authentic taste of Nepal&apos;s finest teas to tea enthusiasts 
          around the world. Our journey began in the pristine Himalayan mountains, where tradition meets innovation.
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="grid md:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl p-8 shadow-lg border border-slate-200">
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Our Mission</h2>
          <p className="text-slate-600 mb-4">
            To preserve and promote Nepal&apos;s rich tea heritage while supporting local communities 
            and delivering exceptional quality teas to our customers worldwide.
          </p>
          <p className="text-slate-600">
            We believe in sustainable practices, fair trade, and maintaining the highest standards 
            of quality in every cup of tea we offer.
          </p>
        </div>
        <div className="bg-white rounded-xl p-8 shadow-lg border border-slate-200">
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Our Vision</h2>
          <p className="text-slate-600 mb-4">
            To become the leading platform for authentic Nepalese teas, connecting tea lovers 
            with the finest Himalayan tea gardens and their unique stories.
          </p>
          <p className="text-slate-600">
            We envision a world where every tea enthusiast can experience the magic of Nepal&apos;s 
            high-altitude tea culture.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white rounded-xl p-8 shadow-lg border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-8 text-center">Our Numbers</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <stat.icon className="text-green-600" size={32} />
              </div>
              <div className="text-3xl font-bold text-slate-800 mb-2">{stat.value}</div>
              <div className="text-slate-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-white rounded-xl p-8 shadow-lg border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-8">Our Story</h2>
        <div className="space-y-6">
          <p className="text-slate-600">
            Nepal Tea Exchange was born from a deep love for tea and a desire to share the unique 
            flavors of the Himalayas with the world. Our founder, having grown up in the tea-growing 
            regions of Nepal, understood the exceptional quality and character of these high-altitude teas.
          </p>
          <p className="text-slate-600">
            What started as a small family business has grown into a trusted name in the tea industry, 
            connecting tea gardens from the foothills of the Himalayas with tea lovers across the globe. 
            We work directly with small family-owned tea gardens, ensuring fair compensation and 
            sustainable practices.
          </p>
          <p className="text-slate-600">
            Today, we continue to honor our roots while embracing modern technology to bring you 
            the finest selection of Nepalese teas, each with its own unique story and character.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-white rounded-xl p-8 shadow-lg border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-8">Our Journey</h2>
        <div className="space-y-6">
          {timeline.map((item, index) => (
            <div key={index} className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-green-600 font-bold">{item.year}</span>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-slate-800 mb-2">{item.title}</h3>
                <p className="text-slate-600">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="bg-white rounded-xl p-8 shadow-lg border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-8">Our Values</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Leaf className="text-green-600" size={32} />
            </div>
            <h3 className="text-lg font-semibold text-slate-800 mb-2">Quality</h3>
            <p className="text-slate-600">
              We never compromise on quality. Every tea in our collection is carefully selected 
              and tested to meet our high standards.
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="text-green-600" size={32} />
            </div>
            <h3 className="text-lg font-semibold text-slate-800 mb-2">Community</h3>
            <p className="text-slate-600">
              We support local tea-growing communities through fair trade practices and 
              sustainable partnerships.
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mountain className="text-green-600" size={32} />
            </div>
            <h3 className="text-lg font-semibold text-slate-800 mb-2">Sustainability</h3>
            <p className="text-slate-600">
              We are committed to environmental stewardship and sustainable tea cultivation 
              practices that protect our planet.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
