import Head from 'next/head';
import Link from 'next/link';
import '../app/globals.css';

export default function RefundPolicy() {
  return (
    <>
      <Head>
        <title>Refund Policy | Blaze Feeds</title>
        <meta name="description" content="Refund Policy of Blaze Feeds" />
      </Head>
      <main className="max-w-3xl mx-auto px-6 py-12 text-white-500 font-inter">
        <h1 className="text-4xl font-bold mb-6 text-white-600 leading-tight">Refund Policy</h1>
        <p className="text-white-400 text-lg mb-6">
          <strong>Effective Date:</strong> April 4, 2025
        </p>

        <section className="space-y-8">
          <div>
            <h2 className="text-2xl font-semibold text-white-400 leading-snug">1. Overview</h2>
            <p className="mt-2 text-lg">
              At Blaze Feeds, we strive to provide the best possible experience for our users. This Refund Policy outlines the terms and conditions regarding refunds for our subscription services and lifetime purchases.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-white-400 leading-snug">2. Subscription Refunds</h2>
            <p className="mt-2 text-lg">
              Subscription fees for Monthly and Annual plans are generally <strong>non-refundable</strong>. However, we understand that exceptional circumstances may occur.
            </p>
            <ul className="list-disc list-inside mt-2 space-y-3 text-lg text-white-100">
              <li><strong>App Store / Play Store:</strong> If you purchased your subscription through the Apple App Store or Google Play Store, all refund requests must be processed through their respective platforms according to their refund policies.</li>
              <li><strong>Direct Purchases:</strong> For any direct purchases (if applicable), refund requests must be submitted within 14 days of the initial transaction and will be considered on a case-by-case basis.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-white-400 leading-snug">3. Lifetime Purchase</h2>
            <p className="mt-2 text-lg">
              Lifetime purchases provide permanent access to Blaze Feeds features. Due to the nature of this digital product, lifetime purchases are <strong>non-refundable</strong> once the purchase is completed, except where required by local consumer protection laws.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-white-400 leading-snug">4. Technical Issues</h2>
            <p className="mt-2 text-lg">
              If you are experiencing technical difficulties that prevent you from using the service, please contact our support team. We are committed to resolving any issues you may have. If we are unable to resolve a major technical issue that renders the app unusable, a refund may be issued at our discretion.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-white-400 leading-snug">5. Cancellation</h2>
            <p className="mt-2 text-lg">
              You can cancel your subscription at any time. Upon cancellation, you will continue to have access to the premium features until the end of your current billing period. No further charges will be made.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-white-400 leading-snug">6. Contact Us</h2>
            <p className="mt-2 text-lg">
              If you have any questions about our Refund Policy or wish to request a refund, please contact us:
            </p>
            <ul className="mt-2 space-y-2 text-lg text-white-100">
              <li>📧 Email: <Link href="mailto:support@nikpatil.com" className="text-blue-600 underline">support@nikpatil.com</Link></li>
              <li>🌍 Website: <Link href="https://nikpatil.com" className="text-blue-600 underline">https://nikpatil.com</Link></li>
            </ul>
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
}
