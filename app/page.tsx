export const revalidate = 0;

import Link from 'next/link';
import { Metadata } from 'next';
import Image from 'next/image';
import { client } from '@/lib/sanityClient';

export const metadata: Metadata = {
  title: {
    absolute:
      'Used CNC Machines for Sale | Buy & Sell Used CNC Machinery | Concord Machine Tools',
  },
  description:
    'Concord Machine Tools buys, sells, and brokers used CNC machines nationwide. Browse used CNC mills, lathes, machining centers, and industrial machinery or request a machinery valuation.',
  alternates: {
    canonical: 'https://www.concordmt.com',
  },
  openGraph: {
    title:
      'Used CNC Machines for Sale | Buy & Sell Used CNC Machinery | Concord Machine Tools',
    description:
      'Buy, sell, source, and value used CNC machines and industrial manufacturing equipment with Concord Machine Tools. Serving manufacturers throughout the United States.',
    url: 'https://www.concordmt.com',
    siteName: 'Concord Machine Tools',
    type: 'website',
  },
};

export default async function HomePage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://www.concordmt.com/#organization',
        name: 'Concord Machine Tools',
        url: 'https://www.concordmt.com',
        description:
          'Concord Machine Tools is a U.S. dealer of used CNC machinery and industrial manufacturing equipment specializing in the purchase, sale, sourcing, valuation, and brokerage of quality used machine tools. Based in Michigan, Concord Machine Tools serves manufacturers throughout the United States and worldwide.',
        foundingDate: '2002',
        telephone: '+1-248-224-3147',
        email: 'sales@concordmt.com',

        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+1-248-224-3147',
          email: 'sales@concordmt.com',
          contactType: 'sales',
          availableLanguage: 'English',
        },

        areaServed: [
          {
            '@type': 'Country',
            name: 'United States',
          },
          'Worldwide',
        ],

        knowsAbout: [
          'Used Machinery',
          'Used CNC Machines',
          'Used CNC Machine Tools',
          'CNC Machining Centers',
          'CNC Lathes',
          'CNC Milling Machines',
          'Horizontal Machining Centers',
          'Vertical Machining Centers',
          'Swiss-Type CNC Lathes',
          'Used Industrial Machinery',
          'Metalworking Equipment',
          'Fabricating and Stamping Equipment',
          'Press Brakes',
          'Stamping Presses',
          'Grinding Machines',
          'EDM Equipment',
          'Used CNC Machinery Purchasing',
          'Industrial Equipment Sales',
          'Used Machinery Brokerage',
          'Used Machinery Valuations',
          'Surplus Manufacturing Equipment',
          'Industrial Machinery Consulting',
          'Manufacturing Equipment Sourcing',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': 'https://www.concordmt.com/#website',
        url: 'https://www.concordmt.com',
        name: 'Concord Machine Tools',
        publisher: {
          '@id': 'https://www.concordmt.com/#organization',
        },
        inLanguage: 'en-US',
      },
    ],
  };

  const machines = await client.fetch(`
    *[
      _type == "machine" &&
      defined(slug.current) &&
      defined(category->slug.current) &&
      defined(subcategory->slug.current)
    ] | order(_createdAt desc)[0...4]{
      _id,
      name,
      yearOfMfg,
      slug,
      images[]{
        asset->{ url }
      },
      category->{slug},
      subcategory->{slug}
    }
  `);

  return (
    <div>
      {/* Organization and Website Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />

      {/* HERO */}
      <section className="bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-6 py-20 text-center">
          <h1 className="text-4xl md:text-5xl font-semibold mb-6">
            Used CNC Machines for Sale & Used CNC Machinery Buyers
          </h1>

          <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto mb-8">
            Concord Machine Tools is a U.S. dealer specializing in the
            purchase, sale, sourcing, valuation, and brokerage of used CNC
            machine tools and industrial manufacturing equipment. Based in
            Michigan, we work with manufacturers and machine shops throughout
            the United States and worldwide.
          </p>

          <p className="mb-10 text-base md:text-lg text-slate-300 max-w-4xl mx-auto leading-relaxed">
            Browse used CNC machining centers, CNC lathes, milling machines,
            grinders, fabrication equipment, and other metalworking machinery
            from leading manufacturers including{' '}
            <Link href="/brands/haas" className="underline">
              Haas
            </Link>
            ,{' '}
            <Link href="/brands/mazak" className="underline">
              Mazak
            </Link>
            ,{' '}
            <Link href="/brands/okuma" className="underline">
              Okuma
            </Link>
            ,{' '}
            <Link href="/brands/doosan" className="underline">
              Doosan
            </Link>
            , and many others.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/inventory"
              className="bg-blue-600 px-8 py-3 rounded-md hover:bg-blue-700 transition"
            >
              Browse Used Machinery
            </Link>

            <Link
              href="/sell"
              className="border border-white px-8 py-3 rounded-md hover:bg-white hover:text-slate-900 transition"
            >
              Sell Your Machinery
            </Link>
          </div>
        </div>
      </section>

      {/* RECENTLY ADDED MACHINES */}
      <section className="bg-slate-100 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-semibold text-center mb-4">
            Recently Added Used CNC Machines & Industrial Equipment
          </h2>

          <p className="text-center text-gray-700 max-w-3xl mx-auto mb-10">
            Explore recently added machinery available through Concord Machine
            Tools. Our inventory features used CNC machining centers, CNC
            lathes, fabrication equipment, manual machinery, and industrial
            manufacturing equipment from established machine tool
            manufacturers. Inventory changes as additional machinery becomes
            available.
          </p>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {machines.map((machine: any) => (
              <Link
                key={machine._id}
                href={`/inventory/${machine.category.slug.current}/${machine.subcategory.slug.current}/${machine.slug.current}`}
                className="block bg-white border rounded-lg overflow-hidden hover:shadow-lg transition"
              >
                {machine.images?.[0]?.asset?.url && (
                  <div className="relative w-full h-48">
                    <Image
                      src={machine.images[0].asset.url}
                      alt={`${machine.name} - used machine for sale`}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                )}

                <div className="p-4">
                  <h3 className="text-sm font-semibold">
                    {machine.name}
                  </h3>

                  {machine.yearOfMfg && (
                    <p className="text-sm text-gray-500">
                      {machine.yearOfMfg}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/inventory"
              className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition"
            >
              View All Inventory
            </Link>
          </div>
        </div>
      </section>

      {/* COMPANY OVERVIEW */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-semibold mb-6 text-center">
          A Nationwide Dealer of Used CNC Machines & Industrial Machinery
        </h2>

        <p className="text-gray-700 mb-6 leading-relaxed">
          Concord Machine Tools is a U.S. dealer of used CNC machine tools
          and industrial manufacturing equipment. Since 2002, we have
          specialized in helping manufacturers and machine shops buy, sell,
          source, and evaluate quality used machinery. Based in Michigan,
          Concord works with equipment buyers and sellers throughout the
          United States and internationally.
        </p>

        <p className="text-gray-700 mb-10 leading-relaxed">
          Our business focuses on used CNC machining centers, CNC turning
          centers, CNC lathes, milling machines, Swiss-type lathes, grinders,
          and a broad range of metalworking and fabrication equipment. Whether
          you are looking to purchase a machine, sell surplus equipment, or
          locate a specific machine tool, our team can help you explore
          available opportunities.{' '}
          <Link
            href="/inventory"
            className="text-blue-600 underline"
          >
            Browse our used machinery inventory
          </Link>{' '}
          or contact us to discuss your equipment requirements.
        </p>

        {/* BUYING AND SELLING SERVICES */}
        <h3 className="text-xl font-semibold mb-4">
          Buy Used CNC Machines & Industrial Equipment
        </h3>

        <p className="text-gray-700 mb-10 leading-relaxed">
          Manufacturers purchase used CNC machinery for many reasons,
          including expanding production capacity, replacing existing
          equipment, adding new manufacturing capabilities, and managing
          capital expenditures. Concord Machine Tools offers buyers access
          to used CNC mills, machining centers, turning centers, lathes,
          grinders, and other industrial machinery. Our team can also assist
          with sourcing equipment when a particular machine, manufacturer,
          or configuration is not currently listed in our inventory.
          Visit our{' '}
          <Link
            href="/inventory"
            className="text-blue-600 underline"
          >
            used machinery inventory
          </Link>{' '}
          to see currently available equipment.
        </p>

        <h3 className="text-xl font-semibold mb-4">
          Sell Used CNC Machines & Industrial Machinery
        </h3>

        <p className="text-gray-700 mb-6 leading-relaxed">
          Concord Machine Tools works with manufacturers, machine shops,
          and industrial facilities looking to sell used CNC machines and
          surplus manufacturing equipment. We evaluate individual machines,
          multiple-machine packages, and larger groups of machinery from
          facilities undergoing equipment changes, consolidation, or closure.
          Depending on the equipment and circumstances, we may offer an
          outright purchase or discuss a brokered sale.
        </p>

        <p className="text-gray-700 mb-10 leading-relaxed">
          An outright purchase allows Concord to acquire machinery directly
          for resale through our inventory. For certain late-model or
          higher-value machines, a brokered transaction may provide an
          alternative. In these situations, equipment can often remain at
          the seller's facility for buyer inspection, allowing prospective
          purchasers to evaluate the machine in its existing operating
          environment. The appropriate approach depends on the machine,
          condition, market demand, and seller's objectives. Learn more about
          our{' '}
          <Link
            href="/sell"
            className="text-blue-600 underline"
          >
            used machinery purchasing and brokerage services
          </Link>
          .
        </p>

        <h3 className="text-xl font-semibold mb-4">
          Used Machinery Valuations, Consulting & Equipment Sourcing
        </h3>

        <p className="text-gray-700 mb-10 leading-relaxed">
          Determining the fair market value of used industrial machinery
          requires consideration of equipment age, specifications,
          configuration, condition, operating hours, market demand, and
          comparable equipment availability. Concord Machine Tools assists
          manufacturers with machinery evaluations, selling guidance,
          surplus equipment assessments, and equipment sourcing. Our
          consulting services can help businesses evaluate individual
          machines as well as larger machinery inventories. Learn more about
          our{' '}
          <Link
            href="/consulting"
            className="text-blue-600 underline"
          >
            machinery consulting and valuation services
          </Link>
          .
        </p>

        {/* EQUIPMENT CATEGORIES */}
        <h3 className="text-xl font-semibold mb-4">
          Used CNC Machines, Metalworking & Fabrication Equipment
        </h3>

        <p className="text-gray-700 mb-10 leading-relaxed">
          Our used machinery inventory regularly includes CNC vertical and
          horizontal machining centers, CNC turning centers, Swiss-type
          lathes, manual mills, manual lathes, surface and cylindrical
          grinders, EDM equipment, press brakes, stamping presses, plate
          rolls, fabrication machinery, inspection equipment, and other
          industrial manufacturing assets. Explore our primary equipment
          categories:
          {' '}
          <Link
            href="/inventory/cnc-machinery"
            className="text-blue-600 underline"
          >
            CNC Machinery
          </Link>
          ,{' '}
          <Link
            href="/inventory/fabricating-and-stamping"
            className="text-blue-600 underline"
          >
            Fabricating & Stamping
          </Link>
          , and{' '}
          <Link
            href="/inventory/manual-machinery"
            className="text-blue-600 underline"
          >
            Manual Machinery
          </Link>
          .
        </p>

        {/* WHY CONCORD */}
        <h3 className="text-xl font-semibold mb-6">
          Why Work With Concord Machine Tools?
        </h3>

        <div className="space-y-6 text-gray-700 leading-relaxed">
          <p>
            Established in 2002, Concord Machine Tools specializes in used
            CNC machine tools and industrial manufacturing equipment. Based
            in Michigan, we serve manufacturers, machine shops, and equipment
            buyers and sellers throughout the United States and worldwide.
          </p>

          <p>
            Our experience covers a wide range of machine tool categories,
            including CNC machining centers, CNC lathes, horizontal and
            vertical machining centers, Swiss-type lathes, grinding machines,
            EDM equipment, press brakes, stamping presses, and sheet metal
            fabrication equipment. Our inventory frequently features
            established manufacturers such as Haas, Mazak, Okuma, Doosan,
            Makino, Hurco, FANUC, Amada, Mitsubishi, Mori Seiki, DMG MORI,
            and others.
          </p>

          <p>
            Buyers can review machine specifications, photographs, and
            available condition information to help evaluate equipment.
            Sellers can discuss outright purchase opportunities, brokered
            transactions, and the potential disposition of surplus machinery.
            Our approach is based on the individual equipment, its market,
            and the objectives of the buyer or seller.
          </p>

          <p>
            Whether you are purchasing a used CNC machine, selling
            manufacturing equipment, evaluating surplus machinery, or
            searching for a specific machine tool, Concord Machine Tools
            provides equipment knowledge and industry connections to help
            move the process forward.
          </p>
        </div>
      </section>

      {/* CATEGORY SECTION */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-semibold mb-10 text-center">
          Browse Used Machinery by Category
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <Link
            href="/inventory/cnc-machinery"
            className="block bg-white border rounded-lg p-6 hover:shadow-lg transition"
          >
            <h3 className="text-lg font-semibold mb-2">
              CNC Machinery
            </h3>

            <p className="text-sm text-gray-600">
              Used CNC machining centers, turning centers, horizontal
              and vertical machining centers, CNC lathes, and other
              CNC equipment.
            </p>
          </Link>

          <Link
            href="/inventory/fabricating-and-stamping"
            className="block bg-white border rounded-lg p-6 hover:shadow-lg transition"
          >
            <h3 className="text-lg font-semibold mb-2">
              Fabricating & Stamping
            </h3>

            <p className="text-sm text-gray-600">
              Used press brakes, stamping presses, fabrication equipment,
              forming machinery, and other sheet metal equipment.
            </p>
          </Link>

          <Link
            href="/inventory/manual-machinery"
            className="block bg-white border rounded-lg p-6 hover:shadow-lg transition"
          >
            <h3 className="text-lg font-semibold mb-2">
              Manual Machinery
            </h3>

            <p className="text-sm text-gray-600">
              Used manual lathes, mills, grinders, drill presses, and
              traditional metalworking shop equipment.
            </p>
          </Link>
        </div>

        {/* BRAND LOGOS */}
        <div className="mt-14">
          <h2 className="text-xl font-semibold text-center mb-6">
            Used CNC Machines From Leading Manufacturers
          </h2>

          <div className="flex flex-wrap justify-center items-center gap-8">
            <Link
              href="/brands/haas"
              aria-label="Used Haas CNC Machines For Sale"
            >
              <Image
                src="/haaslogo.jpg"
                alt="Used Haas CNC Machines For Sale"
                width={160}
                height={50}
                className="h-10 w-auto object-contain"
              />
            </Link>

            <Link
              href="/brands/doosan"
              aria-label="Used Doosan CNC Machines For Sale"
            >
              <Image
                src="/doosanlogo.jpg"
                alt="Used Doosan CNC Machines For Sale"
                width={160}
                height={50}
                className="h-10 w-auto object-contain"
              />
            </Link>

            <Link
              href="/brands/hurco"
              aria-label="Used Hurco CNC Machines For Sale"
            >
              <Image
                src="/hurcologo.jpg"
                alt="Used Hurco CNC Machines For Sale"
                width={160}
                height={50}
                className="h-10 w-auto object-contain"
              />
            </Link>

            <Link
              href="/brands/mazak"
              aria-label="Used Mazak CNC Machines For Sale"
            >
              <Image
                src="/mazaklogo.jpg"
                alt="Used Mazak CNC Machines For Sale"
                width={160}
                height={50}
                className="h-10 w-auto object-contain"
              />
            </Link>

            <Link
              href="/brands/okuma"
              aria-label="Used Okuma CNC Machines For Sale"
            >
              <Image
                src="/okumalogo.jpg"
                alt="Used Okuma CNC Machines For Sale"
                width={160}
                height={50}
                className="h-10 w-auto object-contain"
              />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
