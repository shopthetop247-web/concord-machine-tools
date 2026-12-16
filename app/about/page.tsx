import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title:
    'About Concord Machine Tools | Nationwide Used CNC Machinery Dealer',
  description:
    'Established in 2002, Concord Machine Tools is a U.S. dealer specializing in used CNC machinery purchases, sales, brokerage, equipment sourcing, and industrial machinery valuations.',
  keywords: [
    'Concord Machine Tools',
    'used CNC machinery dealer',
    'nationwide used CNC machinery dealer',
    'used industrial machinery dealer',
    'used metalworking machinery',
    'used CNC machine buyers',
    'used CNC machines for sale',
    'industrial machinery buyers',
    'surplus machinery buyers',
    'CNC machinery valuations',
    'used manufacturing equipment',
    'used machinery brokerage',
    'industrial equipment purchasing',
    'metalworking machinery sales',
    'used CNC machine sourcing',
  ],
  alternates: {
    canonical: 'https://www.concordmt.com/about',
  },
  openGraph: {
    title:
      'About Concord Machine Tools | Nationwide Used CNC Machinery Dealer',
    description:
      'Since 2002, Concord Machine Tools has specialized in buying, selling, sourcing, brokering, and valuing used CNC machines and industrial manufacturing equipment throughout the United States.',
    url: 'https://www.concordmt.com/about',
    siteName: 'Concord Machine Tools',
    type: 'website',
  },
};

export default function AboutPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': 'https://www.concordmt.com/about#webpage',
    url: 'https://www.concordmt.com/about',
    name: 'About Concord Machine Tools',
    description:
      'Learn about Concord Machine Tools, a U.S. dealer established in 2002 specializing in the purchase, sale, sourcing, valuation, and brokerage of used CNC machines, metalworking machinery, and industrial manufacturing equipment.',
    isPartOf: {
      '@id': 'https://www.concordmt.com/#website',
    },
    about: {
      '@id': 'https://www.concordmt.com/#organization',
    },
    mainEntity: {
      '@id': 'https://www.concordmt.com/#organization',
    },
  };

  return (
    <>
      {/* About Page Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />

      <main className="max-w-5xl mx-auto px-6 py-16">

        {/* INTRODUCTION */}
        <section className="space-y-6 text-slate-700 leading-relaxed">

          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            About Concord Machine Tools
          </h1>

          <p>
            <strong>Concord Machine Tools</strong> is a U.S. dealer of used
            CNC machine tools and industrial manufacturing equipment,
            specializing in the purchase, sale, sourcing, valuation, and
            brokerage of quality used machinery. Established in 2002 and
            based in Michigan, we work with manufacturers, machine shops,
            fabrication companies, and industrial businesses throughout
            the United States and internationally.
          </p>

          <p>
            Our business is focused on connecting buyers and sellers of
            pre-owned manufacturing equipment. We help manufacturers
            acquire machinery to support their production requirements
            while assisting businesses with the sale of individual
            machines, surplus equipment, and larger machinery inventories.
            Our experience in the used machinery marketplace allows us to
            evaluate equipment, identify potential opportunities, and
            facilitate transactions.
          </p>

          <p>
            Buying and selling industrial machinery involves important
            financial and operational decisions. Equipment specifications,
            condition, market demand, and the availability of comparable
            machines all influence a successful transaction. Our objective
            is to provide knowledgeable assistance and practical solutions
            throughout the equipment buying and selling process.
          </p>

        </section>

        {/* COMPANY SPECIALIZATION */}
        <section className="mt-14 space-y-6 text-slate-700 leading-relaxed">

          <h2 className="text-2xl font-semibold text-slate-900">
            Specializing in Used CNC Machines and Industrial Machinery
          </h2>

          <p>
            Concord Machine Tools specializes in used metalworking
            machinery and industrial manufacturing equipment from
            established machine tool manufacturers. Our experience
            encompasses a broad range of equipment used in CNC machining,
            turning, milling, fabrication, stamping, grinding, and general
            manufacturing operations.
          </p>

          <p>
            CNC machinery represents a primary area of our business.
            Equipment categories include vertical machining centers,
            horizontal machining centers, CNC turning centers, CNC
            lathes, five-axis machining centers, Swiss-type CNC lathes,
            CNC grinders, boring mills, and other specialized machine
            tools. Manufacturers frequently represented in the used
            machinery marketplace include Haas, Mazak, Okuma, Doosan,
            Hurco, DMG MORI, Makino, Mori Seiki, and many others.
          </p>

          <p>
            In addition to CNC equipment, we work with conventional
            metalworking and fabrication machinery, including manual
            milling machines, engine lathes, surface grinders, press
            brakes, shears, stamping presses, bandsaws, plasma cutting
            systems, and other industrial manufacturing equipment.
          </p>

          <p>
            Our available inventory changes as machines are purchased
            and sold. We also work with buyers seeking specific
            manufacturers, models, machine configurations, and production
            capabilities. Whether you are searching for an individual
            machine or multiple pieces of equipment for a manufacturing
            operation, we can help explore available inventory and
            additional sourcing opportunities.
          </p>

          <p>
            <Link
              href="/inventory"
              className="text-blue-600 hover:underline font-medium"
            >
              Browse our current inventory of used CNC machines and
              industrial manufacturing equipment.
            </Link>
          </p>

        </section>

        {/* BUYING AND SELLING */}
        <section className="mt-14 space-y-6 text-slate-700 leading-relaxed">

          <h2 className="text-2xl font-semibold text-slate-900">
            Buying and Selling Used CNC Machinery Nationwide
          </h2>

          <p>
            One of Concord Machine Tools' primary areas of expertise is
            purchasing and selling used CNC machines and industrial
            manufacturing equipment. We work with manufacturers and
            machine shops that are upgrading equipment, replacing older
            machinery, expanding production capabilities, consolidating
            operations, or selling equipment that is no longer required.
          </p>

          <p>
            For businesses with surplus machinery, we evaluate individual
            machines, multiple-machine packages, and larger collections
            of manufacturing assets. Our goal is to understand the
            equipment involved, evaluate its potential market value, and
            determine an appropriate approach to selling.
          </p>

          <h3 className="text-xl font-semibold text-slate-900">
            Outright Machinery Purchases
          </h3>

          <p>
            Concord Machine Tools purchases used CNC machines and
            industrial equipment directly for resale through our
            inventory. An outright purchase provides sellers with the
            opportunity to sell machinery directly to Concord without
            having to coordinate a transaction with an individual end
            buyer. We consider the machine's specifications, condition,
            configuration, market demand, and other relevant factors
            when evaluating a potential purchase.
          </p>

          <h3 className="text-xl font-semibold text-slate-900">
            Brokered Machinery Transactions
          </h3>

          <p>
            For certain late-model, higher-value, or specialized
            machines, a brokered transaction may offer an alternative
            to an outright sale. In these situations, Concord Machine
            Tools works to identify a qualified buyer and facilitate
            the transaction while the machinery can remain at the
            seller's manufacturing facility for inspection.
          </p>

          <p>
            Allowing a machine to remain at its existing location can
            give prospective buyers the opportunity to evaluate the
            equipment in the environment where it has been operating.
            Depending on the machine and market conditions, a brokered
            sale may also provide the seller with an opportunity to
            achieve a stronger selling price than an outright purchase.
            The appropriate approach depends on the equipment, buyer
            demand, and the seller's objectives.
          </p>

          <p>
            These two approaches give machinery owners different
            options when considering the sale of their equipment.
            We work with sellers to evaluate the available
            opportunities and discuss the approach that makes the
            most sense for their situation.
          </p>

          <p>
            If you have machinery to sell, visit our{' '}
            <Link
              href="/sell"
              className="text-blue-600 hover:underline font-medium"
            >
              Sell Your Machinery
            </Link>{' '}
            page to learn more about our purchasing and brokerage
            services and submit your equipment information.
          </p>

        </section>

        {/* MACHINERY VALUATIONS AND CONSULTING */}
        <section className="mt-14 space-y-6 text-slate-700 leading-relaxed">

          <h2 className="text-2xl font-semibold text-slate-900">
            Used Machinery Valuations and Equipment Consulting
          </h2>

          <p>
            Determining the fair market value of used manufacturing
            equipment requires an understanding of the machinery
            marketplace. Original purchase price alone does not
            determine current value. Factors such as equipment age,
            manufacturer, specifications, configuration, control
            system, operating hours, condition, available tooling,
            and current market demand can all influence the value
            of an industrial machine.
          </p>

          <p>
            Concord Machine Tools assists manufacturers with evaluating
            individual machines, multiple pieces of equipment, and
            larger machinery inventories. Our evaluations consider
            the equipment itself, its condition and configuration,
            and the current marketplace when assessing potential
            selling values and purchasing opportunities.
          </p>

          <p>
            Machinery valuations can be particularly important when
            businesses are replacing equipment, selling surplus assets,
            consolidating facilities, or planning the disposition of
            manufacturing equipment. Understanding potential market
            values can help businesses make more informed decisions
            about their machinery.
          </p>

          <p>
            Our consulting services also address broader equipment-related
            decisions. Manufacturers may need assistance evaluating
            machinery they no longer require, identifying potential
            buyers, exploring equipment sourcing opportunities, or
            considering the disposition of machinery throughout an
            entire facility.
          </p>

          <p>
            Learn more about our{' '}
            <Link
              href="/consulting"
              className="text-blue-600 hover:underline font-medium"
            >
              Used Machinery Consulting and Valuation Services
            </Link>{' '}
            and how we can assist with equipment evaluations, selling
            decisions, and machinery-related planning.
          </p>

        </section>

        {/* EQUIPMENT SOURCING */}
        <section className="mt-14 space-y-6 text-slate-700 leading-relaxed">

          <h2 className="text-2xl font-semibold text-slate-900">
            Used CNC Machine Sourcing and Equipment Sales
          </h2>

          <p>
            Finding the right used CNC machine often requires more than
            browsing currently available inventory. Manufacturers may
            have specific requirements involving machine size, travel,
            spindle configuration, tooling interfaces, control systems,
            production capabilities, or manufacturer preferences.
          </p>

          <p>
            Concord Machine Tools works with buyers seeking particular
            machines and equipment configurations. In addition to our
            available inventory, we can explore sourcing opportunities
            through our industry contacts and involvement in the used
            machinery marketplace.
          </p>

          <p>
            Whether you are looking for a vertical machining center,
            horizontal machining center, CNC lathe, Swiss-type turning
            center, five-axis machine, or specialized metalworking
            equipment, we welcome the opportunity to discuss your
            requirements.
          </p>

        </section>

        {/* OUR APPROACH */}
        <section className="mt-14 space-y-6 text-slate-700 leading-relaxed">

          <h2 className="text-2xl font-semibold text-slate-900">
            Industry Experience and Customer Relationships
          </h2>

          <p>
            Since 2002, Concord Machine Tools has focused on the used
            machinery industry and the equipment needs of manufacturers.
            We believe successful business relationships are built on
            industry knowledge, responsiveness, realistic expectations,
            and straightforward communication.
          </p>

          <p>
            Every machinery transaction presents its own considerations.
            A manufacturer purchasing a machine has different priorities
            than a business selling surplus equipment. A company
            evaluating one CNC machine may have different requirements
            than a facility assessing an entire machinery inventory.
            We take the time to understand those objectives and discuss
            practical equipment solutions.
          </p>

          <p>
            Based in Michigan, Concord Machine Tools serves customers
            throughout the United States and internationally. Our
            business is not limited to a single geographic market.
            We work with equipment buyers and sellers across the
            manufacturing industry, connecting businesses with
            opportunities in the used CNC machinery and industrial
            equipment marketplace.
          </p>

          <p>
            Our focus remains on used CNC machine tools, metalworking
            machinery, and industrial manufacturing equipment. By
            concentrating on this market, we help manufacturers
            navigate equipment purchases, machinery sales, sourcing
            requirements, and surplus asset decisions.
          </p>

        </section>

        {/* CLOSING */}
        <section className="mt-14 p-8 bg-slate-50 rounded-lg space-y-5 text-slate-700 leading-relaxed">

          <h2 className="text-2xl font-semibold text-slate-900">
            Work With Concord Machine Tools
          </h2>

          <p>
            Whether you are looking to purchase used CNC machinery,
            sell surplus manufacturing equipment, explore a brokered
            machinery transaction, obtain a machinery valuation, or
            locate a specific machine tool, Concord Machine Tools
            welcomes the opportunity to discuss your requirements.
          </p>

          <p>
            Contact us to learn more about our used machinery
            purchasing, sales, brokerage, sourcing, and consulting
            services.
          </p>

          <Link
            href="/contact"
            className="inline-block text-blue-600 hover:underline font-semibold"
          >
            Contact Concord Machine Tools →
          </Link>

        </section>

      </main>
    </>
  );
}
