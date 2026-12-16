// app/inventory/page.tsx

export const revalidate = 0;

import { client } from '@/lib/sanityClient';
import Link from 'next/link';
import Image from 'next/image';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title:
    'Used CNC Machines for Sale | CNC Mills, Lathes & Industrial Machinery',
  description:
    'Browse used CNC machines for sale at Concord Machine Tools, a U.S. used machinery dealer. Find CNC machining centers, lathes, mills, fabrication equipment, and industrial machinery.',
  keywords: [
    'used CNC machines for sale',
    'used CNC machinery',
    'used CNC machine inventory',
    'used CNC mills for sale',
    'used CNC lathes for sale',
    'used CNC machining centers',
    'used horizontal machining centers',
    'used vertical machining centers',
    'used CNC turning centers',
    'used industrial machinery for sale',
    'used metalworking equipment',
    'used fabrication equipment',
    'used stamping equipment',
    'used Haas CNC machines',
    'used Mazak CNC machines',
    'used Okuma CNC machines',
    'used Doosan CNC machines',
    'used Hurco CNC machines',
    'used manufacturing equipment',
    'Concord Machine Tools',
  ],
  alternates: {
    canonical: 'https://www.concordmt.com/inventory',
  },
  openGraph: {
    title:
      'Used CNC Machines for Sale | Concord Machine Tools',
    description:
      'Explore used CNC machining centers, CNC lathes, milling machines, fabrication equipment, and industrial machinery. Browse available inventory or contact Concord Machine Tools for equipment sourcing.',
    url: 'https://www.concordmt.com/inventory',
    siteName: 'Concord Machine Tools',
    type: 'website',
  },
};

interface Category {
  _id: string;
  name: string;
  slug: { current: string };
}

interface Subcategory {
  _id: string;
  name: string;
  slug: { current: string };
  parentCategory: { _ref: string };
}

interface Machine {
  _id: string;
  name: string;
  slug: { current: string };
  yearOfMfg?: number;
  images?: {
    asset?: {
      url?: string;
    };
    alt?: string;
  }[];
  category: {
    slug: { current: string };
  };
  subcategory: {
    slug: { current: string };
  };
}

export default async function InventoryPage() {
  const categories: Category[] = await client.fetch(`
    *[_type == "category"]{
      _id,
      name,
      slug
    }
  `);

  const subcategories: Subcategory[] = await client.fetch(`
    *[_type == "subcategory"]{
      _id,
      name,
      slug,
      parentCategory
    }
  `);

  const recentMachines: Machine[] = await client.fetch(`
    *[
      _type == "machine" &&
      defined(slug.current) &&
      defined(category->slug.current) &&
      defined(subcategory->slug.current)
    ] | order(_createdAt desc)[0...6]{
      _id,
      name,
      slug,
      yearOfMfg,
      images[]{
        asset->{ url },
        alt
      },
      category->{
        slug
      },
      subcategory->{
        slug
      }
    }
  `);

  const subcategoriesByCategory: Record<string, Subcategory[]> = {};

  subcategories.forEach((subcat) => {
    const parentId = subcat.parentCategory?._ref;

    if (!parentId) return;

    if (!subcategoriesByCategory[parentId]) {
      subcategoriesByCategory[parentId] = [];
    }

    subcategoriesByCategory[parentId].push(subcat);
  });

  const columnOrder = [
    'CNC Machinery',
    'Fabricating & Stamping',
    'Manual Machinery',
  ];

  const sortedCategories = columnOrder
    .map((name) => categories.find((c) => c.name === name))
    .filter((category): category is Category => Boolean(category));

  return (
    <main className="max-w-6xl mx-auto px-6 py-8">

      {/* PAGE INTRODUCTION */}

      <section className="mb-12">

        <h1 className="text-3xl md:text-4xl font-semibold mb-6">
          Used CNC Machines & Industrial Equipment for Sale
        </h1>

        <div className="max-w-4xl text-slate-700 leading-relaxed space-y-4">

          <p>
            Welcome to the used machinery inventory at Concord Machine
            Tools. We are a U.S. dealer specializing in used CNC machine
            tools, metalworking machinery, and industrial manufacturing
            equipment. Our inventory includes a changing selection of
            used CNC machining centers, CNC lathes, turning centers,
            milling machines, grinders, fabrication equipment, and
            other pre-owned manufacturing machinery.
          </p>

          <p>
            Based in Michigan and serving manufacturers throughout
            the United States and internationally, Concord Machine
            Tools works with buyers seeking individual machines,
            production equipment, and machinery for larger
            manufacturing operations. Our inventory regularly
            features equipment from established manufacturers
            including Haas, Mazak, Okuma, Doosan, Hurco, DMG MORI,
            Makino, Mori Seiki, and many others.
          </p>

          <p>
            Inventory availability changes as machinery is purchased
            and sold. Browse our equipment categories below to explore
            available machines. If you are searching for a specific
            manufacturer, model, or machine configuration that is
            not currently listed, contact us to discuss additional
            equipment sourcing opportunities.
          </p>

        </div>

      </section>

      {/* INVENTORY CATEGORIES */}

      <section aria-labelledby="inventory-categories">

        <h2
          id="inventory-categories"
          className="text-2xl font-semibold mb-8"
        >
          Browse Used Machinery by Category
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {sortedCategories.map((cat) => (
            <div
              key={cat._id}
              className="border rounded-lg p-6 bg-white"
            >

              <h3 className="text-xl font-semibold mb-4">
                <Link
                  href={`/inventory/${cat.slug.current}`}
                  className="text-slate-900 hover:text-blue-600 transition"
                >
                  {cat.name}
                </Link>
              </h3>

              <ul className="space-y-3">

                {subcategoriesByCategory[cat._id]?.map((sub) => (
                  <li key={sub._id}>
                    <Link
                      href={`/inventory/${cat.slug.current}/${sub.slug.current}`}
                      className="text-blue-600 hover:underline"
                    >
                      {sub.name}
                    </Link>
                  </li>
                )) ?? (
                  <li className="text-gray-500 italic">
                    No subcategories
                  </li>
                )}

              </ul>

            </div>
          ))}

        </div>

      </section>

      {/* RECENTLY ADDED MACHINES */}

      {recentMachines.length > 0 && (
        <section className="mt-16">

          <h2 className="text-2xl font-semibold mb-4">
            Recently Added Used Machines
          </h2>

          <p className="text-slate-700 leading-relaxed max-w-4xl mb-8">
            Review recently added equipment from our used machinery
            inventory. New listings are added as machines become
            available, including CNC machining centers, turning
            centers, lathes, and other industrial manufacturing
            equipment.
          </p>

          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {recentMachines.map((machine) => (
              <li
                key={machine._id}
                className="border rounded-md overflow-hidden hover:shadow-md transition"
              >

                <Link
                  href={`/inventory/${machine.category.slug.current}/${machine.subcategory.slug.current}/${machine.slug.current}`}
                  className="block"
                >

                  {machine.images?.[0]?.asset?.url ? (
                    <Image
                      src={machine.images[0].asset.url}
                      alt={
                        machine.images[0].alt ||
                        `${machine.name} - used machine for sale`
                      }
                      width={600}
                      height={400}
                      unoptimized
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover w-full h-48"
                    />
                  ) : (
                    <div className="h-48 bg-gray-100 flex items-center justify-center text-sm text-gray-500">
                      No image available
                    </div>
                  )}

                  <div className="p-4">

                    <h3 className="font-medium text-blue-600 hover:underline">
                      {machine.yearOfMfg
                        ? `${machine.yearOfMfg} - `
                        : ''}
                      {machine.name}
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      View Machine Details
                    </p>

                  </div>

                </Link>

              </li>
            ))}

          </ul>

          <div className="text-center mt-8">

            <Link
              href="/inventory"
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition"
            >
              Browse All Inventory
            </Link>

          </div>

        </section>
      )}

      {/* CNC MACHINERY */}

      <section className="mt-16 max-w-4xl text-slate-700 leading-relaxed space-y-5">

        <h2 className="text-2xl font-semibold text-slate-900">
          Used CNC Machinery for Manufacturing and Production
        </h2>

        <p>
          CNC machinery plays an important role in modern manufacturing,
          providing the precision, repeatability, and production
          capabilities required across a wide range of industries.
          Concord Machine Tools specializes in used CNC machine tools
          from established manufacturers, helping businesses locate
          equipment that meets their machining requirements and
          production objectives.
        </p>

        <p>
          Our used CNC machinery inventory includes vertical machining
          centers, horizontal machining centers, CNC turning centers,
          CNC lathes, five-axis machining centers, Swiss-type lathes,
          CNC grinders, boring mills, gantry mills, and other specialized
          machine tools. Equipment configurations vary by machine,
          manufacturer, and availability.
        </p>

        <p>
          Buyers searching for a used CNC vertical machining center
          may have different requirements than manufacturers seeking
          a horizontal machining center, multi-axis machining center,
          or production CNC lathe. Machine travel, spindle
          specifications, tooling interfaces, control systems,
          automation, and available accessories can all influence
          equipment selection.
        </p>

        <p>
          Our machine listings provide available specifications,
          photographs, and equipment information to help prospective
          buyers evaluate individual machines. We encourage buyers
          to review the details of each listing and contact us with
          questions about a particular machine or configuration.
        </p>

        {/* FABRICATING AND STAMPING */}

        <h2 className="text-2xl font-semibold text-slate-900">
          Used Fabricating, Stamping & Industrial Equipment
        </h2>

        <p>
          In addition to CNC machine tools, Concord Machine Tools
          offers used metal fabrication and stamping equipment for
          manufacturers and industrial operations. These machines
          support a variety of metalworking processes, including
          cutting, bending, forming, punching, and material processing.
        </p>

        <p>
          Depending on current inventory, equipment may include
          hydraulic press brakes, mechanical and hydraulic shears,
          laser cutting machines, plasma cutting systems, stamping
          presses, ironworkers, bandsaws, plate rolls, and other
          fabrication machinery.
        </p>

        <p>
          Manufacturers purchasing pre-owned fabrication equipment
          may be able to expand production capabilities while managing
          capital equipment costs. Whether you need an individual
          machine or multiple pieces of equipment for a larger
          manufacturing project, we can help explore available
          machinery and sourcing opportunities.
        </p>

        {/* MANUAL MACHINERY */}

        <h2 className="text-2xl font-semibold text-slate-900">
          Used Manual Metalworking Machinery
        </h2>

        <p>
          Our inventory also includes used manual metalworking
          machinery for machine shops, toolrooms, maintenance
          departments, and manufacturing facilities. Depending on
          availability, manual equipment may include vertical and
          horizontal milling machines, engine lathes, surface grinders,
          cylindrical grinders, boring mills, drill presses, and
          other conventional machine tools.
        </p>

        <p>
          Manual machinery continues to serve important roles in
          repair work, tooling, prototyping, secondary operations,
          maintenance, and general machining applications. We work
          with buyers seeking conventional equipment to support
          existing manufacturing operations or outfit machine shops.
        </p>

        {/* MANUFACTURERS */}

        <h2 className="text-2xl font-semibold text-slate-900">
          Used CNC Machines from Leading Manufacturers
        </h2>

        <p>
          Concord Machine Tools works with a broad range of machine
          tool manufacturers and industrial equipment builders.
          Our inventory frequently features used equipment from
          recognized manufacturers including Haas, Mazak, Okuma,
          Doosan, Hurco, DMG MORI, Makino, Mori Seiki, Amada,
          Mitsubishi, and many others.
        </p>

        <p>
          Each manufacturer offers different machine platforms,
          configurations, and manufacturing capabilities. Buyers
          can explore our individual manufacturer pages to learn
          more about available equipment and currently listed
          machines.
        </p>

        <p>
          <Link
            href="/brands"
            className="text-blue-600 hover:underline font-medium"
          >
            Browse used CNC machines by manufacturer.
          </Link>
        </p>

        {/* SOURCING */}

        <h2 className="text-2xl font-semibold text-slate-900">
          Used CNC Machine Sourcing and Equipment Availability
        </h2>

        <p>
          Not every used CNC machine or industrial equipment
          configuration is available at all times. Manufacturers
          searching for a specific machine model, manufacturer,
          size, control system, spindle configuration, or production
          capability may not find the exact equipment they need
          in our current inventory.
        </p>

        <p>
          Concord Machine Tools can discuss specific equipment
          requirements and explore additional sourcing opportunities
          through our involvement in the used machinery marketplace.
          Whether you are searching for a particular CNC machining
          center, turning center, Swiss-type lathe, or specialized
          industrial machine, we welcome the opportunity to discuss
          your requirements.
        </p>

        <p>
          Contact us with the manufacturer, model, specifications,
          and any other requirements relevant to your search. This
          information helps us better understand the equipment
          you are looking for.
        </p>

        {/* WHY CONCORD */}

        <h2 className="text-2xl font-semibold text-slate-900">
          Buying Used Machinery from Concord Machine Tools
        </h2>

        <p>
          Established in 2002, Concord Machine Tools is a Michigan-based
          used machinery dealer serving manufacturers, machine shops,
          and industrial businesses throughout the United States
          and internationally. Our business focuses on used CNC
          machine tools, metalworking machinery, and industrial
          manufacturing equipment.
        </p>

        <p>
          We understand the importance of matching equipment
          specifications, condition, configuration, and value
          with each buyer's requirements. Our experience buying,
          selling, sourcing, and evaluating used industrial machinery
          allows us to assist customers throughout the equipment
          purchasing process.
        </p>

        <p>
          Whether you are purchasing one CNC machine, expanding
          production capacity, or sourcing equipment for a larger
          manufacturing operation, we provide knowledgeable
          assistance and straightforward communication.
        </p>

        <p>
          Are you looking to sell surplus machinery instead?
          Concord Machine Tools also purchases and brokers used
          CNC machines and industrial equipment. Visit our{' '}
          <Link
            href="/sell"
            className="text-blue-600 hover:underline font-medium"
          >
            Sell Your Machinery
          </Link>{' '}
          page to learn about our purchasing and brokerage services.
        </p>

        <p>
          Manufacturers evaluating equipment values, surplus
          machinery, or larger equipment inventories can also
          explore our{' '}
          <Link
            href="/consulting"
            className="text-blue-600 hover:underline font-medium"
          >
            Machinery Consulting and Valuation Services
          </Link>
          .
        </p>

        {/* FAQ */}

        <h2 className="text-2xl font-semibold text-slate-900">
          Frequently Asked Questions About Buying Used CNC Machines
        </h2>

        <h3 className="text-lg font-semibold text-slate-900">
          What types of used CNC machines does Concord Machine Tools sell?
        </h3>

        <p>
          Our inventory includes a changing selection of used CNC
          vertical machining centers, horizontal machining centers,
          CNC lathes, turning centers, milling machines, grinders,
          boring mills, and other CNC manufacturing equipment.
          Available machines change as equipment is purchased
          and sold.
        </p>

        <h3 className="text-lg font-semibold text-slate-900">
          What manufacturers of used CNC machinery do you carry?
        </h3>

        <p>
          Our inventory frequently includes equipment from
          manufacturers such as Haas, Mazak, Okuma, Doosan,
          Hurco, DMG MORI, Makino, and Mori Seiki, along with
          many other machine tool builders. Available manufacturers
          and models change regularly.
        </p>

        <h3 className="text-lg font-semibold text-slate-900">
          Can Concord Machine Tools help locate a machine that is not listed?
        </h3>

        <p>
          Yes. If you are searching for a specific machine,
          manufacturer, or model that is not currently listed,
          contact our team. We can discuss your requirements
          and explore additional sourcing opportunities.
        </p>

        <h3 className="text-lg font-semibold text-slate-900">
          Does Concord Machine Tools purchase used CNC machines?
        </h3>

        <p>
          Yes. In addition to selling machinery, Concord Machine
          Tools purchases used CNC machines, industrial equipment,
          multiple-machine packages, and larger surplus machinery
          inventories from manufacturing facilities. Visit our{' '}
          <Link
            href="/sell"
            className="text-blue-600 hover:underline font-medium"
          >
            Sell Your Machinery
          </Link>{' '}
          page to learn more about submitting your equipment
          for evaluation.
        </p>

        <h3 className="text-lg font-semibold text-slate-900">
          Does Concord Machine Tools serve customers outside Michigan?
        </h3>

        <p>
          Yes. Concord Machine Tools serves equipment buyers and
          sellers throughout the United States and internationally.
          Our machinery sales, purchasing, and sourcing activities
          are not limited to Michigan.
        </p>

      </section>

    </main>
  );
}
