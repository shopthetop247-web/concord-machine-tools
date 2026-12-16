import { Metadata } from 'next';
import Link from 'next/link';
import SellYourMachineForm from '@/components/SellYourMachineForm';

export const metadata: Metadata = {
  title: {
    absolute:
      'Sell Used CNC Machines Nationwide | CNC Machine Buyers | Concord Machine Tools',
  },
  description:
    'Looking to sell used CNC machines? Concord Machine Tools purchases and brokers used CNC mills, lathes, machining centers, and industrial machinery nationwide.',
  openGraph: {
    title:
      'Sell Used CNC Machines Nationwide | CNC Machine Buyers | Concord Machine Tools',
    description:
      'Concord Machine Tools buys and brokers used CNC machines, machining centers, lathes, and metalworking equipment from manufacturers throughout the United States.',
    type: 'website',
    url: 'https://www.concordmt.com/sell',
  },
};

export default function SellPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: 'Used CNC Machinery Purchasing and Brokerage',
        description:
          'Concord Machine Tools purchases and brokers used CNC machines, metalworking equipment, and industrial machinery from manufacturers, machine shops, and other businesses. Equipment may be purchased outright for inventory or sold through a brokered transaction, depending on the machine and circumstances.',
        provider: {
          '@type': 'Organization',
          name: 'Concord Machine Tools',
          url: 'https://www.concordmt.com',
        },
        areaServed: [
          {
            '@type': 'Country',
            name: 'United States',
          },
          {
            '@type': 'Place',
            name: 'Worldwide',
          },
        ],
        serviceType:
          'Used CNC Machinery Purchasing, Brokerage, and Equipment Evaluation',
        url: 'https://www.concordmt.com/sell',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://www.concordmt.com',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Sell Used Machinery',
            item: 'https://www.concordmt.com/sell',
          },
        ],
      },
    ],
  };

  return (
    <>
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      <div>
        {/* Hero / Introduction */}
        <section className="max-w-5xl mx-auto px-6 pt-12 pb-8 md:pt-16">
          <h1 className="text-3xl md:text-4xl font-bold mb-6">
            Sell Used CNC Machines Nationwide
          </h1>

          <div className="space-y-5 text-slate-700 leading-relaxed">
            <p>
              Looking to sell a used CNC machine or find a qualified buyer for
              your surplus manufacturing equipment?{' '}
              <strong>Concord Machine Tools</strong> purchases and brokers used
              CNC machinery, metalworking equipment, and industrial machinery
              from manufacturers, machine shops, fabricators, and other
              businesses throughout the United States.
            </p>

            <p>
              We work with equipment sellers offering individual CNC machines,
              multiple-machine packages, and machinery from larger manufacturing
              operations. Depending on the equipment, its marketability, and
              the seller&apos;s objectives, Concord can purchase machinery
              outright for inventory or facilitate a brokered sale while the
              machine remains at the seller&apos;s facility.
            </p>

            <p>
              Based in Michigan, Concord Machine Tools has been buying and
              selling used machinery since 2002. We work with manufacturers
              nationwide and internationally, helping businesses evaluate
              surplus equipment, explore selling opportunities, and connect
              quality used machinery with prospective buyers.
            </p>

            <p>
              Whether you are upgrading production equipment, selling an idle
              machine, downsizing operations, or managing surplus assets,
              contact Concord to discuss the best approach for your equipment.
            </p>
          </div>
        </section>

        {/* Machinery Categories */}
        <section className="max-w-5xl mx-auto px-6 py-8">
          <h2 className="text-2xl md:text-3xl font-semibold mb-5">
            We Buy and Broker Used CNC & Metalworking Machinery
          </h2>

          <p className="text-slate-700 leading-relaxed mb-6">
            Concord Machine Tools evaluates used CNC machines, machine tools,
            fabricating equipment, and other industrial machinery from a wide
            range of manufacturers. Equipment is considered based on its
            manufacturer, model, configuration, condition, age, options, and
            current market demand.
          </p>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-3 text-slate-700">
            <ul className="list-disc list-inside space-y-2">
              <li>CNC Vertical Machining Centers</li>
              <li>CNC Horizontal Machining Centers</li>
              <li>CNC Mills</li>
              <li>CNC Lathes & Turning Centers</li>
              <li>5-Axis Machining Centers</li>
              <li>Multi-Axis CNC Machines</li>
            </ul>

            <ul className="list-disc list-inside space-y-2">
              <li>Swiss-Type CNC Lathes</li>
              <li>CNC Grinders</li>
              <li>EDM Machines</li>
              <li>Boring Mills</li>
              <li>Manual Mills & Lathes</li>
              <li>Fabricating Machinery</li>
            </ul>

            <ul className="list-disc list-inside space-y-2">
              <li>Press Brakes</li>
              <li>Stamping Presses</li>
              <li>Laser Cutting Equipment</li>
              <li>Plasma Cutting Equipment</li>
              <li>Waterjet Cutting Equipment</li>
              <li>Other Metalworking Machinery</li>
            </ul>
          </div>

          <p className="text-slate-700 leading-relaxed mt-6">
            We consider machinery from many major machine tool manufacturers,
            including{' '}
            <Link
              href="/brands/haas"
              className="text-blue-700 hover:underline font-medium"
            >
              Haas
            </Link>
            ,{' '}
            <Link
              href="/brands/mazak"
              className="text-blue-700 hover:underline font-medium"
            >
              Mazak
            </Link>
            ,{' '}
            <Link
              href="/brands/okuma"
              className="text-blue-700 hover:underline font-medium"
            >
              Okuma
            </Link>
            ,{' '}
            <Link
              href="/brands/doosan"
              className="text-blue-700 hover:underline font-medium"
            >
              Doosan
            </Link>
            ,{' '}
            <Link
              href="/brands/hurco"
              className="text-blue-700 hover:underline font-medium"
            >
              Hurco
            </Link>
            ,{' '}
            <Link
              href="/brands/makino"
              className="text-blue-700 hover:underline font-medium"
            >
              Makino
            </Link>
            , and many others. Visit our{' '}
            <Link
              href="/brands"
              className="text-blue-700 hover:underline font-medium"
            >
              used machinery brands
            </Link>{' '}
            page to explore manufacturers represented in our inventory.
          </p>
        </section>

        {/* Two Selling Options */}
        <section className="max-w-5xl mx-auto px-6 py-8">
          <h2 className="text-2xl md:text-3xl font-semibold mb-5">
            Two Ways to Sell Your Used CNC Machinery
          </h2>

          <p className="text-slate-700 leading-relaxed mb-6">
            Not every used CNC machine should be sold the same way. Depending
            on its age, condition, configuration, market demand, and potential
            resale value, an outright purchase or brokered transaction may
            provide the more appropriate selling solution.
          </p>

          <div className="grid md:grid-cols-2 gap-8 text-slate-700">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-3 text-slate-900">
                1. Outright Purchase of Used Machinery
              </h3>

              <p className="leading-relaxed mb-4">
                Concord purchases selected used CNC machines and metalworking
                equipment directly from manufacturers and other businesses for
                resale through our own inventory.
              </p>

              <p className="leading-relaxed mb-4">
                An outright purchase can be an effective solution when a
                company wants to sell equipment directly, establish a defined
                transaction, and move surplus machinery without independently
                locating an end user.
              </p>

              <p className="leading-relaxed">
                We evaluate the machine&apos;s specifications, condition,
                configuration, location, and current market demand before
                determining whether it is a fit for an outright purchase.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-3 text-slate-900">
                2. Brokered Sale of Used CNC Machines
              </h3>

              <p className="leading-relaxed mb-4">
                For certain machines, particularly late-model or higher-value
                CNC equipment, a brokered transaction may be a better approach.
                Concord facilitates the sale by working with prospective buyers
                while the machinery remains at the seller&apos;s facility.
              </p>

              <p className="leading-relaxed mb-4">
                This arrangement can allow prospective buyers to inspect the
                equipment in the environment where it has been operating,
                rather than requiring the seller to remove and relocate the
                machine before a buyer is identified.
              </p>

              <p className="leading-relaxed">
                When the equipment and circumstances are appropriate, a
                brokered sale may provide the seller with an opportunity to
                achieve a stronger selling price than an outright dealer
                purchase. Transaction terms are discussed and agreed upon
                before proceeding.
              </p>
            </div>
          </div>

          <p className="text-slate-700 leading-relaxed mt-6">
            Our objective is to evaluate each opportunity individually and
            determine which transaction approach makes the most sense for the
            machinery and the seller. We can discuss both options when
            evaluating your equipment.
          </p>
        </section>

        {/* Late Model Machinery */}
        <section className="max-w-5xl mx-auto px-6 py-8">
          <h2 className="text-2xl md:text-3xl font-semibold mb-5">
            Selling Late-Model CNC Machinery
          </h2>

          <div className="space-y-5 text-slate-700 leading-relaxed">
            <p>
              Late-model CNC machines, particularly those with desirable
              configurations, advanced controls, multi-axis capabilities, and
              specialized options, may warrant a different selling strategy
              than older or more common equipment.
            </p>

            <p>
              When a machine is still installed and operating in a
              manufacturing facility, leaving it at its existing location
              during the selling process can offer important advantages.
              Prospective buyers may have the opportunity to inspect the
              equipment under power, evaluate its configuration, and see the
              machine in its existing production environment.
            </p>

            <p>
              Rather than automatically purchasing every machine for
              inventory, Concord can evaluate whether a brokered transaction
              is more appropriate. This can be particularly beneficial when
              the machine has significant market value and relocating it before
              a sale would be unnecessary.
            </p>

            <p>
              If you have a late-model Haas, Mazak, Okuma, DMG MORI, Doosan,
              Makino, or other CNC machine available, contact us to discuss
              your equipment and the available selling options.
            </p>
          </div>
        </section>

        {/* Individual Machines and Equipment Groups */}
        <section className="max-w-5xl mx-auto px-6 py-8">
          <h2 className="text-2xl md:text-3xl font-semibold mb-6">
            Sell One CNC Machine or Multiple Pieces of Equipment
          </h2>

          <div className="grid md:grid-cols-3 gap-8 text-slate-700">
            <div>
              <h3 className="text-xl font-semibold mb-3 text-slate-900">
                Individual CNC Machines
              </h3>

              <p className="leading-relaxed">
                Have one CNC machine or piece of metalworking equipment you no
                longer need? We evaluate individual machines across a wide
                range of manufacturers, models, ages, and configurations.
                Depending on the opportunity, we can discuss an outright
                purchase or a brokered sale.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3 text-slate-900">
                Multiple Machines & Equipment Packages
              </h3>

              <p className="leading-relaxed">
                If your company is upgrading equipment, replacing production
                machinery, downsizing, or consolidating operations, Concord can
                evaluate multiple machines together. Equipment packages may
                include machining centers, CNC lathes, grinders, fabrication
                machinery, and related manufacturing equipment.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3 text-slate-900">
                Machine Shops & Facility Equipment
              </h3>

              <p className="leading-relaxed">
                For machine shop closures, facility relocations, plant
                consolidations, and larger surplus equipment situations, we
                can evaluate groups of CNC and metalworking machinery and
                discuss potential purchase or brokerage arrangements.
              </p>
            </div>
          </div>
        </section>

        {/* Form */}
        <section className="max-w-5xl mx-auto px-6 py-10">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-center">
              Request a Used CNC Machine Evaluation
            </h2>

            <p className="mb-6 text-center text-slate-700 leading-relaxed max-w-3xl mx-auto">
              Tell us about the machine or equipment you have available.
              Include the manufacturer, model, year, condition, CNC control,
              options, location, and any other information you have available.
              If you have a preference for an outright purchase or brokered
              sale, you can include that information as well.
            </p>

            {/* Existing form component intentionally preserved */}
            <SellYourMachineForm
              title="Sell Your Machine"
              description="Provide your machine information to discuss a potential purchase or brokered sale."
              tip="📌 Tip: Include machine hours, condition, tooling, controls, options, and photographs when available."
            />
          </div>
        </section>

        {/* Selling Process */}
        <section className="max-w-5xl mx-auto px-6 py-8">
          <h2 className="text-2xl md:text-3xl font-semibold mb-6">
            How to Sell Your Used CNC Machine Through Concord
          </h2>

          <div className="space-y-6 text-slate-700">
            <div>
              <h3 className="text-xl font-semibold mb-2 text-slate-900">
                1. Submit Your Machine Information
              </h3>

              <p className="leading-relaxed">
                Start by providing the manufacturer, model, year, condition,
                location, and other relevant information about your equipment.
                Photographs, machine hours, CNC control details, options, and
                tooling are also helpful.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2 text-slate-900">
                2. We Evaluate Your Equipment
              </h3>

              <p className="leading-relaxed">
                We review the machine&apos;s specifications, configuration,
                age, condition, location, and current used-equipment market
                demand. We also consider its potential resale market and
                whether it may be appropriate for an outright purchase or
                brokered transaction.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2 text-slate-900">
                3. Discuss the Selling Approach
              </h3>

              <p className="leading-relaxed">
                After reviewing the information, we can discuss the equipment
                and the available selling options. Depending on the machine
                and circumstances, this may involve a direct purchase by
                Concord or a brokered sale to a prospective end user.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2 text-slate-900">
                4. Coordinate the Transaction
              </h3>

              <p className="leading-relaxed">
                Once the transaction terms are agreed upon, the sale,
                inspection arrangements, payment, machine removal, and
                transportation can be coordinated according to the
                circumstances of the transaction.
              </p>
            </div>
          </div>
        </section>

        {/* Machine Value */}
        <section className="max-w-5xl mx-auto px-6 py-8">
          <h2 className="text-2xl md:text-3xl font-semibold mb-5">
            How Much Is My Used CNC Machine Worth?
          </h2>

          <div className="space-y-5 text-slate-700 leading-relaxed">
            <p>
              Determining the value of a used CNC machine involves much more
              than simply looking at its original purchase price or age. The
              current market value depends on its specifications,
              configuration, condition, and demand for that particular type
              of equipment.
            </p>

            <p>
              The potential selling price may also depend on whether the
              machine is purchased outright for dealer inventory or sold
              through a brokered transaction to an end user. These approaches
              involve different transaction considerations and potential
              resale economics.
            </p>

            <p>
              Factors that can affect the value of used CNC machinery include:
            </p>

            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2">
              <ul className="list-disc list-inside space-y-2">
                <li>Manufacturer and model</li>
                <li>Year of manufacture</li>
                <li>CNC control</li>
                <li>Machine configuration</li>
                <li>Spindle speed and spindle type</li>
                <li>Machine and spindle hours</li>
                <li>Table size and work envelope</li>
              </ul>

              <ul className="list-disc list-inside space-y-2">
                <li>Tool changer capacity</li>
                <li>Number of axes</li>
                <li>Fourth- or fifth-axis equipment</li>
                <li>Coolant and probing systems</li>
                <li>Tooling and workholding</li>
                <li>Maintenance history</li>
                <li>Current market demand</li>
              </ul>
            </div>

            <p>
              If you are unsure what your machine is worth, you do not need
              to determine its value before contacting us. Providing accurate
              machine information allows our team to evaluate the equipment
              and discuss its potential market value.
            </p>

            <p>
              For additional guidance on machinery evaluations and equipment
              decisions, see our{' '}
              <Link
                href="/consulting"
                className="text-blue-700 hover:underline font-medium"
              >
                machinery consulting services
              </Link>.
            </p>
          </div>
        </section>

        {/* Information Needed */}
        <section className="max-w-5xl mx-auto px-6 py-8">
          <h2 className="text-2xl md:text-3xl font-semibold mb-5">
            Information Needed to Evaluate Your Used CNC Machine
          </h2>

          <p className="text-slate-700 leading-relaxed mb-5">
            The more information you can provide, the easier it is to evaluate
            your equipment and determine its potential market. Useful
            information includes:
          </p>

          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2 text-slate-700">
            <ul className="list-disc list-inside space-y-2">
              <li>Manufacturer and model</li>
              <li>Year of manufacture</li>
              <li>Serial number</li>
              <li>CNC control</li>
              <li>Machine and spindle hours</li>
              <li>Machine condition</li>
              <li>Major options and accessories</li>
            </ul>

            <ul className="list-disc list-inside space-y-2">
              <li>Tool changer and spindle specifications</li>
              <li>Tooling and workholding</li>
              <li>Maintenance or service history</li>
              <li>Current machine location</li>
              <li>Whether the machine is operational</li>
              <li>Photographs of the machine</li>
              <li>Photograph of the manufacturer's data plate</li>
            </ul>
          </div>

          <p className="text-slate-700 leading-relaxed mt-5">
            If you do not have all of this information, that is okay. Submit
            the information you have and provide any additional details in
            the message field of the form.
          </p>
        </section>

        {/* Why Concord */}
        <section className="max-w-5xl mx-auto px-6 py-8">
          <div className="bg-slate-100 border border-slate-200 rounded-xl p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-semibold mb-5">
              Why Sell Your Used Machinery Through Concord Machine Tools?
            </h2>

            <div className="space-y-4 text-slate-700 leading-relaxed">
              <p>
                Concord Machine Tools has been buying and selling used CNC
                machinery and industrial manufacturing equipment since 2002.
                We work with manufacturers and machinery sellers throughout
                the United States and internationally.
              </p>

              <ul className="list-disc list-inside space-y-3">
                <li>
                  Experience buying and selling used CNC and metalworking
                  machinery
                </li>
                <li>
                  Outright purchase and brokered transaction options
                </li>
                <li>
                  Market-based equipment evaluations
                </li>
                <li>
                  Experience with individual machines, multiple-machine
                  packages, and larger equipment groups
                </li>
                <li>
                  Knowledge of CNC machine specifications, configurations,
                  manufacturers, and resale markets
                </li>
                <li>
                  Domestic and international used machinery resale experience
                </li>
                <li>
                  Michigan-based machinery dealer serving equipment sellers
                  nationwide
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Surplus / Idle Equipment */}
        <section className="max-w-5xl mx-auto px-6 py-8">
          <h2 className="text-2xl md:text-3xl font-semibold mb-5">
            Selling Surplus or Idle CNC Machinery
          </h2>

          <div className="space-y-5 text-slate-700 leading-relaxed">
            <p>
              Unused machinery can occupy valuable floor space and tie up
              capital that could otherwise be used elsewhere in your business.
              Equipment may become surplus because of production changes,
              technology upgrades, facility consolidation, or other business
              decisions.
            </p>

            <p>
              If you have CNC machinery or other metalworking equipment that
              is no longer being used, Concord Machine Tools can evaluate the
              equipment and discuss a potential purchase or brokered sale.
            </p>

            <p>
              We consider equipment from individual manufacturers, machine
              shops, fabricators, and industrial facilities throughout the
              United States.
            </p>
          </div>
        </section>

        {/* Facility Closures */}
        <section className="max-w-5xl mx-auto px-6 py-8">
          <h2 className="text-2xl md:text-3xl font-semibold mb-5">
            Selling Machinery When Closing or Relocating a Facility
          </h2>

          <div className="space-y-5 text-slate-700 leading-relaxed">
            <p>
              Closing a manufacturing facility, relocating a machine shop, or
              consolidating production can involve numerous machines and
              other industrial assets. Understanding the equipment and its
              current market position is an important part of developing an
              effective selling strategy.
            </p>

            <p>
              Concord Machine Tools can evaluate groups of CNC machines and
              metalworking equipment and discuss potential purchase or
              brokerage arrangements. Depending on the equipment, different
              selling approaches may be appropriate for individual machines
              or larger equipment packages.
            </p>

            <p>
              Whether you are selling one machine or managing surplus
              machinery from a larger manufacturing operation, contact us
              to discuss your equipment.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="max-w-5xl mx-auto px-6 py-8">
          <h2 className="text-2xl md:text-3xl font-semibold mb-6">
            Frequently Asked Questions About Selling Used CNC Machines
          </h2>

          <div className="space-y-7 text-slate-700">
            <div>
              <h3 className="text-xl font-semibold mb-2 text-slate-900">
                Do you buy used CNC machines directly from manufacturers?
              </h3>

              <p className="leading-relaxed">
                Yes. Concord Machine Tools purchases selected used CNC
                machines and metalworking equipment directly from
                manufacturers, machine shops, and other businesses for resale
                through our inventory.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2 text-slate-900">
                Do you offer brokered sales of used CNC machinery?
              </h3>

              <p className="leading-relaxed">
                Yes. In addition to outright purchases, Concord facilitates
                brokered transactions for selected machinery. In these
                arrangements, the equipment can remain at the seller&apos;s
                facility while we work with prospective buyers. This can be
                particularly useful for late-model or higher-value CNC
                machines.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2 text-slate-900">
                Can I sell my CNC machine without moving it from my facility?
              </h3>

              <p className="leading-relaxed">
                Yes. Depending on the equipment and transaction arrangement,
                a machine may remain at its current location while a brokered
                sale is pursued. This can allow prospective buyers to inspect
                the machine in its existing manufacturing environment before
                removal is coordinated.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2 text-slate-900">
                Which is better: an outright purchase or a brokered sale?
              </h3>

              <p className="leading-relaxed">
                It depends on the machine, its condition, configuration,
                market demand, and the seller&apos;s objectives. An outright
                purchase provides a direct sale to Concord, while a brokered
                transaction may provide an opportunity to reach an end user
                at a different selling price. We can discuss the available
                approaches after evaluating the equipment.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2 text-slate-900">
                What types of CNC machines do you buy?
              </h3>

              <p className="leading-relaxed">
                We evaluate a wide range of CNC equipment, including vertical
                machining centers, horizontal machining centers, CNC mills,
                CNC lathes, turning centers, multi-axis machines, Swiss-type
                CNC lathes, grinders, EDM equipment, boring mills, and other
                CNC machine tools.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2 text-slate-900">
                Do you buy machines from outside Michigan?
              </h3>

              <p className="leading-relaxed">
                Yes. Concord Machine Tools works with equipment sellers
                throughout the United States and has domestic and
                international used machinery purchasing and resale experience.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2 text-slate-900">
                Do you buy individual CNC machines?
              </h3>

              <p className="leading-relaxed">
                Yes. We evaluate individual CNC machines and other used
                metalworking equipment when the equipment is a potential fit
                for our inventory or brokerage market.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2 text-slate-900">
                Do you buy multiple CNC machines?
              </h3>

              <p className="leading-relaxed">
                Yes. We evaluate multiple machines, including equipment being
                sold as part of a production change, facility consolidation,
                relocation, or plant closure.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2 text-slate-900">
                Do you buy complete machine shops?
              </h3>

              <p className="leading-relaxed">
                We evaluate complete machine shop equipment inventories and
                larger groups of industrial machinery. Depending on the
                equipment and circumstances, we can discuss outright
                purchases or brokered selling arrangements.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2 text-slate-900">
                Do you buy older or nonoperational CNC machines?
              </h3>

              <p className="leading-relaxed">
                Older or nonoperational equipment can be considered depending
                on the manufacturer, model, configuration, condition, and
                current market demand. Please describe the machine&apos;s
                condition accurately when submitting your equipment.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2 text-slate-900">
                How do you determine the value of a used CNC machine?
              </h3>

              <p className="leading-relaxed">
                Used CNC machine values are influenced by the manufacturer,
                model, age, configuration, control, condition, hours, options,
                location, and current market demand. Comparable equipment and
                resale potential are also important considerations.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2 text-slate-900">
                What information should I provide when selling my machine?
              </h3>

              <p className="leading-relaxed">
                At a minimum, provide the manufacturer, model, year,
                condition, location, and your contact information. Additional
                details such as CNC control, machine hours, options, tooling,
                maintenance history, serial number, and photographs can help
                us evaluate the equipment more accurately.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2 text-slate-900">
                Do I need to know what my machine is worth before contacting
                you?
              </h3>

              <p className="leading-relaxed">
                No. If you are unsure of the machine&apos;s current value,
                provide as much information as you have. Our team can review
                the equipment and discuss its potential market value and
                selling options.
              </p>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="max-w-5xl mx-auto px-6 pt-8 pb-16">
          <div className="text-center border-t border-slate-200 pt-10">
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">
              Have a Used CNC Machine or Surplus Machinery to Sell?
            </h2>

            <p className="text-slate-700 leading-relaxed max-w-3xl mx-auto">
              Whether you have one CNC machine, multiple pieces of equipment,
              or an entire machine shop&apos;s machinery inventory, Concord
              Machine Tools can help you evaluate your selling options.
              Explore an outright purchase or discuss a brokered transaction
              with our team.{' '}
              <Link
                href="/contact"
                className="text-blue-700 hover:underline font-medium"
              >
                Contact Concord Machine Tools
              </Link>{' '}
              or submit your machine information above to get started.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
