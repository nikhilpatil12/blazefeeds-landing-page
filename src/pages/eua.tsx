// pages/eula.tsx

import Head from 'next/head';
import Link from 'next/link';
import '../app/globals.css';

const EndUserAgreement = () => {
  return (
    <>
      <Head>
        <title>End User Agreement | Blaze Feeds</title>
        <meta name="description" content="End User Agreement of Blaze Feeds" />
      </Head>
      <main className="max-w-3xl mx-auto px-6 py-12 text-white-500 font-inter">
        <h1 className="text-4xl font-bold mb-6 text-white-600 leading-tight">End User Agreement</h1>
        
        <section className="space-y-8">
          <div>
            <p className="text-lg">
              This End User Agreement (&quot;Agreement&quot;) is a legal contract between you (&quot;User&quot;) and GemRidge App Studio (&quot;Company&quot;). By using this application (&quot;App&quot;), you agree to be bound by the terms and conditions set forth herein.
            </p>
          </div>
          
          <div>
            <h2 className="text-2xl font-semibold text-white-400 leading-snug">Subscription Terms</h2>
            <p className="mt-2 text-lg">The App offers the following pricing options:</p>
            <ul className="list-disc list-inside mt-2 space-y-3 text-lg text-white-100">
              <li>
                <strong>Pro Monthly:</strong> $0.99 per month.
              </li>
              <li>
                <strong>Pro Annual:</strong> $9.99 per year.
              </li>
              <li>
                <strong>Pro Lifetime:</strong> $29.99 once for lifetime access.
              </li>
              <li>
                <strong>AI Pro:</strong> $1.99 per month, with 150 Cloud AI summaries per month.
              </li>
              <li>
                <strong>AI Max:</strong> $4.99 per month, with 1,000 Cloud AI summaries per month.
              </li>
            </ul>
            <p className="mt-2 text-lg">
              Prices are in US dollars and can vary by country. The price shown in the store before you confirm is the price you pay.
            </p>
          </div>
          
          <div>
            <h2 className="text-2xl font-semibold text-white-400 leading-snug">License Grant</h2>
            <p className="mt-2 text-lg">
              Subject to the terms of this Agreement, the Company grants you a non-exclusive, non-transferable, revocable license to use the App.
            </p>
          </div>
          
          <div>
            <h2 className="text-2xl font-semibold text-white-400 leading-snug">Payment and Refund Policy</h2>
            <p className="mt-2 text-lg">
              Subscription fees are automatically billed on a recurring basis until canceled. The Lifetime Purchase fee grants you lifetime access with no recurring fees. For detailed information on our refund terms, please refer to our <Link href="/refund-policy" className="text-blue-600 underline">Refund Policy</Link>.
            </p>
          </div>
          
          <div>
            <h2 className="text-2xl font-semibold text-white-400 leading-snug">Termination</h2>
            <p className="mt-2 text-lg">
              The Company reserves the right to terminate or suspend your access to the App immediately, without prior notice or liability, for any reason.
            </p>
          </div>
          
          <div>
            <h2 className="text-2xl font-semibold text-white-400 leading-snug">Modifications to the Agreement</h2>
            <p className="mt-2 text-lg">
              We may update this Agreement from time to time. Continued use of the App after any modifications constitutes acceptance of the updated terms.
            </p>
          </div>
          
          <div>
            <h2 className="text-2xl font-semibold text-white-400 leading-snug">Contact Information</h2>
            <p className="mt-2 text-lg">
              If you have any questions about this Agreement, please contact us at <Link href="mailto:support@nikpatil.com" className="text-blue-600 underline">support@nikpatil.com</Link>.
            </p>
          </div>
        </section>

        <div className="mt-10">
          <Link href="/" className="px-6 py-3 bg-gray-900 text-white rounded-lg text-lg hover:bg-gray-700 transition">
            Back to Home
          </Link>
        </div>
      </main>
    </>
  );
};

export default EndUserAgreement;
