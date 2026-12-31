import Head from 'next/head';
import Link from 'next/link';
import '../app/globals.css';

export default function PrivacyPolicy() {
  return (
    <>
      <Head>
        <title>Privacy Policy | Blaze Feeds</title>
        <meta name="description" content="Privacy Policy of Blaze Feeds" />
      </Head>
      <main className="max-w-3xl mx-auto px-6 py-12 text-white-500 font-inter">
        <h1 className="text-4xl font-bold mb-6 text-white-600 leading-tight">Privacy Policy</h1>
        <p className="text-white-400 text-lg mb-6">
          <strong>Effective Date:</strong> December 31, 2026
        </p>

        <section className="space-y-8">
          <div>
            <h2 className="text-2xl font-semibold text-white-400 leading-snug">1. Information We Handle</h2>
            <p className="mt-2 text-lg">This is the information the app and website handle:</p>
            <ul className="list-disc list-inside mt-2 space-y-3 text-lg text-white-100">
              <li><strong>Your feeds and articles:</strong> Stored on your device. If you connect a sync server, the app also exchanges your feeds, read status and starred articles with that server.</li>
              <li><strong>Sync server login:</strong> When you connect FreshRSS or another compatible server, your server address, username and password are stored on your device and sent only to that server. We do not receive them.</li>
              <li><strong>OpenAI &amp; Gemini API keys:</strong> Stored on your device and sent only to the provider the key belongs to. They are <b>never sent to our servers</b>.</li>
              <li><strong>Articles you summarize:</strong> Where an article is sent depends on the AI option you use. See section 2.</li>
              <li><strong>Purchases:</strong> Payments are handled by the App Store or Google Play. RevenueCat manages subscriptions for us using an app user ID and your purchase history. We do not receive your card details.</li>
              <li><strong>Crash and performance data:</strong> Unless you turn it off, the app sends crash reports and performance data to Sentry. This can include your device model, OS version, app state and a random ID created by the app.</li>
              <li><strong>Website:</strong> Our website uses Google Analytics to measure visits. If you use the support form, we receive the details you enter. We also keep the email address and platform choices of people who used our earlier beta signup form.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-white-400 leading-snug">2. AI Summaries</h2>
            <p className="mt-2 text-lg">Articles are only sent for a summary when you use AI summarization:</p>
            <ul className="list-disc list-inside mt-2 space-y-3 text-lg text-white-100">
              <li><strong>BlazeFeeds Cloud AI:</strong> The article&rsquo;s title and text, your summary settings and your app user ID are sent to our server, hosted on Cloudflare. It checks your subscription with RevenueCat and passes the article and summary settings to Google Gemini, DeepSeek or OpenAI. Our database stores your app user ID, the billing month and how many summaries you used, not the article or the summary.</li>
              <li><strong>OpenAI or Gemini with your own key:</strong> The article is sent directly from your device to that provider. If you have an AI Pro or AI Max plan and have not added a key, BlazeFeeds Cloud AI is used instead.</li>
              <li><strong>Ollama:</strong> The article is sent to the Ollama server you choose. In versions before 2.3.1, if you have an AI Pro or AI Max plan and have not added an OpenAI key, the app uses BlazeFeeds Cloud AI instead. Update the app to avoid this.</li>
              <li><strong>On-Device AI and Apple Intelligence, where available:</strong> The article is processed on your device. On-Device AI downloads its model once from our file storage.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-white-400 leading-snug">3. How We Use Information</h2>
            <ul className="list-disc list-inside mt-2 space-y-3 text-lg text-white-100">
              <li>To sync your feeds and create the summaries you ask for.</li>
              <li>To check your subscription and apply its monthly summary limit.</li>
              <li>To find and fix crashes and performance problems.</li>
              <li>To understand website visits and reply to your messages.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-white-400 leading-snug">4. Your Choices</h2>
            <ul className="list-disc list-inside mt-2 space-y-3 text-lg text-white-100">
              <li>You can turn off crash and performance reporting in the app&rsquo;s Advanced Settings. Restart the app for the change to take effect.</li>
              <li>Connecting a sync server and using AI summaries are optional.</li>
              <li>You can change or delete your API keys and server accounts in the app at any time.</li>
              <li>To ask about or delete information we hold, email us using the address below.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-white-400 leading-snug">5. Third-Party Services</h2>
            <p className="mt-2 text-lg">We do not sell your data. These services process data for the features above, under their own privacy policies:</p>
            <ul className="list-disc list-inside mt-2 space-y-3 text-lg text-white-100">
              <li><Link href="https://www.revenuecat.com/privacy" className="text-blue-600 underline">RevenueCat</Link></li>
              <li><Link href="https://sentry.io/privacy/" className="text-blue-600 underline">Sentry</Link></li>
              <li><Link href="https://www.cloudflare.com/privacypolicy/" className="text-blue-600 underline">Cloudflare</Link></li>
              <li><Link href="https://policies.google.com/privacy" className="text-blue-600 underline">Google (Gemini and Analytics)</Link></li>
              <li><Link href="https://openai.com/policies/privacy-policy/" className="text-blue-600 underline">OpenAI</Link></li>
              <li><Link href="https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html" className="text-blue-600 underline">DeepSeek</Link></li>
              <li><Link href="https://supabase.com/privacy" className="text-blue-600 underline">Supabase (earlier beta signups)</Link></li>
              <li><Link href="https://formspree.io/legal/privacy-policy/" className="text-blue-600 underline">Formspree (support form)</Link></li>
            </ul>
            <p className="mt-2 text-lg">Your sync server is run by you or the provider you chose, and its own privacy policy applies.</p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-white-400 leading-snug">6. Children&rsquo;s Privacy</h2>
            <p className="mt-2 text-lg">Our app is <b>not intended for children under 13</b>, and we do not knowingly collect data from minors.</p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-white-400 leading-snug">7. Changes to This Policy</h2>
            <p className="mt-2 text-lg">We may update this Privacy Policy. Any changes will be posted on this page.</p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-white-400 leading-snug">8. Contact Us</h2>
            <p className="mt-2 text-lg">For any questions, contact us:</p>
            <ul className="mt-2 space-y-2 text-lg text-white-100">
              <li>📧 Email: <Link href="mailto:info@nikpatil.com" className="text-blue-600 underline">info@nikpatil.com</Link></li>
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
