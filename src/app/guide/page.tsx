import type { Metadata } from "next";
import {
    IoAdd, IoCheckmark, IoChevronBack, IoChevronForward, IoDocumentTextOutline, IoEllipseOutline,
    IoGlobeOutline, IoReaderOutline, IoSettingsOutline, IoShareOutline, IoSparkles, IoStarOutline, IoSync,
} from "react-icons/io5";
import { MdSort } from "react-icons/md";
import type { IconType } from "react-icons";

import AppStructuredData from "@/components/AppStructuredData";
import Container from "@/components/Container";
import CTA from "@/components/CTA";
import GuideNav from "@/components/Guide/GuideNav";
import { A, Pairs, Part, Path, Phone, Pro, Steps, Topic, Ui } from "@/components/Guide/GuideParts";
import { guideMetadata } from "@/data/serverGuides";

export const metadata: Metadata = {
    ...guideMetadata({
        slug: "guide",
        title: "How to use Blaze Feeds",
        description: "Add feeds, connect FreshRSS or Miniflux, set up AI summaries, widgets and backups, and fix common problems in Blaze Feeds for iPhone, iPad and Android.",
    }),
    title: "Blaze Feeds guide: RSS, FreshRSS, Miniflux and AI summaries",
};

const topics = [
    { id: "start", title: "Get started" },
    { id: "feeds", title: "Add RSS feeds and import OPML" },
    { id: "servers", title: "Connect FreshRSS or Miniflux" },
    { id: "reading", title: "Read and search articles" },
    { id: "read-and-star", title: "Mark articles as read or starred" },
    { id: "summaries", title: "Summarize articles with AI" },
    { id: "looks", title: "Change themes, fonts and layout" },
    { id: "sync", title: "Background sync and notifications" },
    { id: "offline", title: "Read offline and save space" },
    { id: "widgets", title: "Add Home Screen widgets" },
    { id: "backup", title: "Back up or move to a new phone" },
    { id: "plans", title: "Compare Free and Pro" },
    { id: "problems", title: "Fix common problems" },
];

const withIcon = (Icon: IconType, name: string, pro = false) => (
    <span className="flex items-center gap-3">
        <Icon className="h-5 w-5 shrink-0 text-secondary" aria-hidden="true" />
        {name}
        {pro && <Pro />}
    </span>
);

export default function Guide() {
    return (
        <Container>
            <AppStructuredData />
            <div className="max-w-6xl mx-auto pt-28 md:pt-40">
                <h1 className="text-4xl md:text-6xl md:leading-tight font-bold text-balance">How to use Blaze Feeds</h1>
                <p className="mt-5 text-xl text-foreground-accent max-w-2xl">
                    Everything from adding your first feed to moving to a new phone. It works the same on iPhone, iPad and Android, and we point out where it doesn’t.
                </p>

                <div className="mt-10 lg:mt-16 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
                    <GuideNav topics={topics} />

                    <div className="mt-12 lg:mt-0 min-w-0">
                        <Topic id="start" title="Get started" intro="You don’t need an account with us. The first time you open the app, pick the way in that suits you.">
                            <div className="mt-8 max-w-[42rem]">
                                <Pairs items={[
                                    { name: "Get Started", text: "New to RSS? Choose from a short list of sites, or paste a link to one you like." },
                                    { name: "I have a sync account", text: <>You run FreshRSS or Miniflux. <A href="#servers">Connect it</A>, and your feeds and folders come with you.</> },
                                    { name: "Import feeds from another app", text: <>You have an OPML file from another reader. See <A href="#feeds">how to import it</A>.</> },
                                ]} />
                            </div>
                            <p className="mt-6 text-foreground-accent max-w-[42rem]">
                                Next you choose a theme and a list style, and decide about notifications. You can change all of it later in Settings.
                            </p>
                        </Topic>

                        <Topic id="feeds" title="Add RSS feeds and import OPML" intro="Feeds you add in the app are checked by your phone, with no server involved. You can have 5 for free, and as many as you like with Pro.">
                            <Part title="Add a feed">
                                <Steps items={[
                                    <>On the home screen, tap <Ui>+</Ui>, then <Ui>Add Feed</Ui>.</>,
                                    <>Paste the address. A website’s normal address usually works, because the app looks for its feed.</>,
                                    <>Check the latest articles it shows you, change the name if you want, and subscribe.</>,
                                ]} />
                                <p>Feed links that start with <code>feed://</code>, <code>rss://</code> or <code>atom://</code> open straight in Blaze Feeds.</p>
                            </Part>
                            <Part title="Import an OPML file from another app">
                                <Steps items={[
                                    <>In your old reader, export your subscriptions. The file is called OPML.</>,
                                    <>In Blaze Feeds, go to <Path to={["Feeds"]} /> and tap <Ui>Import OPML</Ui>.</>,
                                    <>Pick the file. On the free plan, the import stops when you reach 5 feeds.</>,
                                ]} />
                                <p><Ui>Export OPML</Ui> on the same screen saves a list you can use in any other reader.</p>
                            </Part>
                            <Part title="Rename or delete a feed">
                                <p>Go to <Path to={["Feeds"]} />. Tap the pencil to rename a feed, or the trash can to delete it. Deleting also removes its saved articles, and you can’t undo that.</p>
                                <p>Feeds from a server aren’t listed there. Add, rename or delete those on the server, and the app follows at the next sync.</p>
                            </Part>
                        </Topic>

                        <Topic id="servers" title="Connect FreshRSS or Miniflux" intro="Blaze Feeds works with servers that offer the Google Reader API. One account is free, and Pro lets you add more.">
                            <div className="mt-8 max-w-[42rem]">
                                <Pairs items={[
                                    { name: "FreshRSS", text: <>Turn on API access and set an API password. Your address ends in <code className="break-words">/api/greader.php</code>. <A href="/freshrss-app">FreshRSS setup, step by step</A></> },
                                    { name: "Miniflux", text: <>Activate the Google Reader API under Integrations, with its own username and password. <A href="/miniflux-app">Miniflux setup, step by step</A></> },
                                ]} />
                            </div>
                            <Part title="Add the account">
                                <Steps items={[
                                    <>Tap <Ui>+</Ui> on the home screen, then <Ui>Add Accounts</Ui>.</>,
                                    <>Enter your server’s address, your username and the API password. It’s often not the password you log in to the website with.</>,
                                    <>Tap <Ui>Connect Account</Ui>, then the sync button on the home screen.</>,
                                ]} />
                                <p>To change or remove it later, go to <Path to={["Accounts"]} />. Removing an account deletes its articles from your phone and leaves your server alone.</p>
                            </Part>
                        </Topic>

                        <Topic id="reading" title="Read and search articles">
                            <div className="mt-8 flex flex-wrap gap-8">
                                <Phone src="/images/guide-home.webp" alt="Blaze Feeds home screen with smart views, local feeds and unread counts" caption="Home: your views, folders and feeds" priority />
                                <Phone src="/images/guide-article.webp" alt="An article open in Blaze Feeds, with view buttons at the top and actions at the bottom" caption="An article, in the Nord theme" />
                            </div>
                            <Part title="Home">
                                <Pairs items={[
                                    { name: withIcon(IoAdd, "Add"), text: "Add a feed or a server account." },
                                    { name: withIcon(IoSync, "Sync"), text: "Get new articles now. Pulling the list down does the same." },
                                    { name: withIcon(IoSettingsOutline, "Settings"), text: "Everything you can change." },
                                ]} />
                                <p>The bar at the bottom switches between <Ui>Starred</Ui>, <Ui>New</Ui> and <Ui>All</Ui>. <Ui>Search</Ui> looks through titles, text, authors and links.</p>
                            </Part>
                            <Part title="An article list">
                                <Pairs items={[
                                    { name: withIcon(MdSort, "View options"), text: "Sort by date, title or source, show only unread or starred, and change the list style." },
                                    { name: withIcon(IoCheckmark, "Mark as read"), text: "Mark everything in the list, or only articles older than a day, three days or a week." },
                                ]} />
                            </Part>
                            <Part title="Four ways to see an article">
                                <p>Switch with the buttons at the top.</p>
                                <Pairs items={[
                                    { name: withIcon(IoGlobeOutline, "Web"), text: "The original page on the site." },
                                    { name: withIcon(IoDocumentTextOutline, "Reader", true), text: "Fetches the full text without the clutter. Good for feeds that only send a few lines." },
                                    { name: withIcon(IoReaderOutline, "Article"), text: "What the feed sent, in your own fonts and colors." },
                                    { name: withIcon(IoSparkles, "Summary", true), text: "A short version written by AI." },
                                ]} />
                                <p>Articles open in Article view. To change that, go to <Path to={["General"]} /> and set <Ui>Default Reading View</Ui>.</p>
                            </Part>
                            <Part title="Article buttons">
                                <Pairs items={[
                                    { name: withIcon(IoShareOutline, "Share"), text: "Send the link to someone, or to another app." },
                                    { name: withIcon(IoEllipseOutline, "Read"), text: "Switch between read and unread." },
                                    { name: withIcon(IoStarOutline, "Star"), text: "Keep the article under Starred." },
                                    { name: <span className="flex items-center gap-3"><span className="flex shrink-0 text-secondary" aria-hidden="true"><IoChevronBack className="h-5 w-4" /><IoChevronForward className="h-5 w-4" /></span>Previous and next</span>, text: "Move through the list. Swiping sideways works too." },
                                    { name: <span className="flex items-center gap-3"><span className="w-5 shrink-0 text-secondary" aria-hidden="true">Aa</span>Text</span>, text: "Change the theme, font, size, spacing and alignment while you read." },
                                ]} />
                                <p>You can hide or reorder these, and move the bar to the left or right edge, in <Path to={["Appearance", "Action Bar"]} />.</p>
                            </Part>
                        </Topic>

                        <Topic id="read-and-star" title="Mark articles as read or starred" intro="An article counts as read as soon as you open it. These settings are all in Settings > General.">
                            <Part title="Swipes and long press">
                                <Pairs items={[
                                    { name: "Swipe right", text: "Mark as read or unread" },
                                    { name: "Swipe left", text: "Star or unstar" },
                                    { name: "Press and hold", text: "See a preview" },
                                ]} />
                                <p>Each one can do something else instead: share the link, open the browser, or nothing. If swipes trigger too easily, set <Ui>Swipe Sensitivity</Ui> to Low.</p>
                            </Part>
                            <Part title="Change when articles become read">
                                <Pairs items={[
                                    { name: "Mark Articles Read on Scroll", text: "Marks articles as you scroll past them. It’s off to begin with." },
                                    { name: "Auto-Mark Read on View Duration", text: "Waits 3, 5, 10 or 15 seconds after you open an article." },
                                    { name: "Auto-Scroll to Next", text: "Opens the next unread article when you reach the end of this one." },
                                ]} />
                            </Part>
                        </Topic>

                        <Topic id="summaries" title="Summarize articles with AI" intro={<>Summaries need Pro or an AI plan. Choose who writes them in <Path to={["Summarization", "Provider & Models"]} />.</>}>
                            <div className="mt-8 flex flex-col md:flex-row gap-8 md:gap-10">
                                <div className="min-w-0 flex-1">
                                    <Pairs items={[
                                        { name: "BlazeFeeds AI", text: "Nothing to set up. Comes with AI Pro (150 a month) and AI Max (1,000 a month)." },
                                        { name: "Apple Intelligence", text: "Runs on your device. Needs an iPhone 15 Pro or newer, or an iPad with an M1 chip or newer." },
                                        { name: "On-Device AI", text: "Google’s Gemma model. Download it once, about 500 MB, and it works offline." },
                                        { name: "OpenAI or Google", text: "Uses your own API key, and that company bills you for it." },
                                        { name: "Ollama", text: "Runs on your own computer or server." },
                                    ]} />
                                </div>
                                <Phone src="/images/guide-summary.webp" alt="A short AI summary of an article in Blaze Feeds" caption="Tap the sparkles to see a summary" />
                            </div>
                            <Part title="Use your own key">
                                <Steps items={[
                                    <>Create a key with OpenAI or Google AI Studio.</>,
                                    <>Go to <Path to={["Summarization", "API Keys"]} />, paste it, and tap <Ui>Verify &amp; Save Key</Ui>.</>,
                                    <>Under <Ui>Provider &amp; Models</Ui>, choose that provider and a model.</>,
                                ]} />
                                <p>The key stays on your device. Set a spending limit with the provider so a bill can’t surprise you.</p>
                            </Part>
                            <Part title="Use Ollama">
                                <p>On a phone, <code>localhost</code> means the phone itself. Set <Ui>Ollama Server URL</Ui> to your computer’s address on the network, such as <code className="break-words">http://192.168.1.20:11434</code>, and make sure Ollama accepts connections from other devices.</p>
                            </Part>
                            <Part title="Length and style">
                                <p>Set the length from 50 to 500 words, or write your own prompt, in <Path to={["Summarization"]} />. BlazeFeeds AI always uses 150 words and its own prompt.</p>
                            </Part>
                            <Part title="What leaves your phone">
                                <p>With Apple Intelligence and On-Device AI, nothing does. Ollama gets the article at the address you set, and OpenAI and Google get it directly from your phone. BlazeFeeds AI sends it through our server to an AI provider. The <A href="/privacy-policy">privacy policy</A> has the details.</p>
                            </Part>
                        </Topic>

                        <Topic id="looks" title="Change themes, fonts and layout" intro={<>It’s all in <Path to={["Appearance"]} />.</>}>
                            <div className="mt-8 flex flex-wrap gap-8">
                                <Phone src="/images/guide-themes.webp" alt="Theme settings in Blaze Feeds, with the theme directory and accent colors" caption="Themes and accent colors" />
                                <Phone src="/images/guide-cards.webp" alt="Article list in Blaze Feeds using the card style" caption="The Card list style" />
                            </div>
                            <div className="mt-10 max-w-[42rem]">
                                <Pairs items={[
                                    { name: "Theme", text: <>Light, Dark and Ultra Dark are free. Pro adds your own colors and themes such as Nord, Dracula, Gruvbox and Catppuccin.</> },
                                    { name: "Article Fonts", text: "Font, size, line spacing, width and alignment for reading." },
                                    { name: "App Fonts", text: "The font and size for everything else." },
                                    { name: "List Styles", text: "Comfortable, Compact or Card, with or without pictures and previews." },
                                    { name: "Top Bar", text: "Hide or reorder the four article views." },
                                    { name: "Action Bar", text: "Choose the article buttons and where they sit." },
                                    { name: "Transparency", text: "How see-through the bars and menus are." },
                                ]} />
                            </div>
                            <Part title="Change the language">
                                <p>Go to <Path to={["General"]} /> and choose <Ui>Language</Ui>. The app speaks English, German, Spanish, French, Italian, Japanese, Korean, Portuguese, Russian and Chinese.</p>
                            </Part>
                        </Topic>

                        <Topic id="sync" title="Background sync and notifications">
                            <Part title="Background sync">
                                <p>It’s on from the start and aims for every 30 minutes. Change that in <Path to={["Synchronization"]} />; the shortest is 15 minutes.</p>
                                <p>Your phone has the last word on timing. It may wait longer to save battery, so new articles won’t always arrive on the dot. Tap the sync button whenever you want them now.</p>
                            </Part>
                            <Part title="Read and starred articles">
                                <p>With a server account, what you read or star in the app goes to the server, and changes you make elsewhere come back at the next sync. For Miniflux, this needs version 2.4.1 of the app or later.</p>
                                <p>Feeds you added in the app stay on that device. To carry them to another one, use a <A href="#backup">backup</A> or an OPML file.</p>
                            </Part>
                            <Part title="Notifications">
                                <p>Turn on <Ui>New Article Notifications</Ui> in <Path to={["General"]} />. They come from background sync, so keep that on too.</p>
                            </Part>
                        </Topic>

                        <Topic id="offline" title="Read offline and save space" intro="Articles are saved on your device when they sync, so you can read them without a connection. Web view and Reader view still need one.">
                            <div className="mt-8 max-w-[42rem]">
                                <p className="mb-4 text-foreground-accent">In <Path to={["Storage & Cache"]} /> you can keep the app small:</p>
                                <Pairs items={[
                                    { name: "Delete Read Articles After", text: "Clears old read articles. Unread and starred ones stay." },
                                    { name: "Max Articles per Feed", text: "Keeps the newest 100, 500 or 1,000 read articles. Unread and starred ones stay." },
                                    { name: "Cache Feed Images", text: "Save pictures always, only on Wi-Fi, or never." },
                                    { name: "Remove Images Older Than", text: "Clears saved pictures after the time you choose." },
                                    { name: "Clear Image Cache", text: "Frees space now. Pictures load again when you need them." },
                                ]} />
                            </div>
                        </Topic>

                        <Topic id="widgets" title="Add Home Screen widgets" intro="There are three styles, each in small, medium and large. Add as many as you like.">
                            <div className="mt-8 max-w-[42rem]">
                                <Pairs items={[
                                    { name: "Headlines", text: "A plain list of your latest unread articles." },
                                    { name: "Lead story", text: "One big picture story first." },
                                    { name: "Thumbnails", text: "A list with small pictures." },
                                ]} />
                            </div>
                            <div className="grid md:grid-cols-2 md:gap-10">
                                <Part title="On iPhone and iPad">
                                    <Steps items={[
                                        "Press and hold an empty spot on the Home Screen.",
                                        <>Tap <Ui>Edit</Ui>, then <Ui>Add Widget</Ui>.</>,
                                        "Search for Blaze Feeds, and pick a style and size.",
                                    ]} />
                                </Part>
                                <Part title="On Android">
                                    <Steps items={[
                                        "Press and hold an empty spot on the home screen.",
                                        <>Tap <Ui>Widgets</Ui>.</>,
                                        "Find Blaze Feeds, then drag a widget into place.",
                                    ]} />
                                </Part>
                            </div>
                            <p className="mt-8 text-foreground-accent max-w-[42rem]">Tap a story to open it in the app.</p>
                        </Topic>

                        <Topic id="backup" title="Back up or move to a new phone" intro="A backup is one encrypted file with your settings, accounts, feeds and saved articles. It’s free, and it works between iPhone and Android.">
                            <Part title="Make a backup">
                                <Steps items={[
                                    <>Go to <Path to={["Backup"]} /> and tap <Ui>Backup</Ui>.</>,
                                    "Enter an encryption key of more than 8 characters.",
                                    <>Find the file, which ends in <code>.fbf</code>. On Android it’s in Downloads. On iPhone and iPad it’s in the Files app, under On My iPhone or On My iPad, in Blaze Feeds.</>,
                                    "Copy it somewhere safe, such as cloud storage or your computer. Deleting the app on an iPhone or iPad deletes the copy inside it.",
                                ]} />
                                <p className="rounded-xl bg-white/5 ring-1 ring-white/10 p-4 text-white">Write the key down. Without it, nobody can open the backup, including us.</p>
                            </Part>
                            <Part title="Move to a new phone">
                                <Steps items={[
                                    "Get the backup file onto the new phone and install Blaze Feeds.",
                                    <>Go to <Path to={["Backup"]} />, tap <Ui>Restore</Ui>, and choose the file.</>,
                                    "Enter the key you chose when you made it.",
                                    "Close the app completely and open it again.",
                                    "Add any AI keys again. Backups leave them out.",
                                ]} />
                                <p>If you pay for Pro, <A href="#plans">restore your purchase</A> too.</p>
                            </Part>
                        </Topic>

                        <Topic id="plans" title="Compare Free and Pro" intro={<>Prices are on the <A href="/#pricing">home page</A>.</>}>
                            <div className="mt-8 max-w-[42rem]">
                                <Pairs items={[
                                    { name: "Free", text: "5 feeds in the app, 1 server account, widgets, offline reading, notifications and backups." },
                                    { name: "Pro", text: "Unlimited feeds and accounts, Reader view, more themes, and summaries on your device, with your own key or with Ollama." },
                                    { name: "AI Pro", text: "Everything in Pro, plus 150 BlazeFeeds AI summaries a month." },
                                    { name: "AI Max", text: "Everything in Pro, plus 1,000 BlazeFeeds AI summaries a month." },
                                ]} />
                            </div>
                            <Part title="Restore or cancel">
                                <p>On a new phone, go to <Path to={["Subscription"]} /> and tap <Ui>Restore Purchases</Ui>. Use the same Apple or Google account you bought it with. A purchase from one store doesn’t carry over to the other this way.</p>
                                <p>To change or cancel a plan, tap <Ui>Manage Store Subscriptions</Ui> on the same screen. Deleting the app doesn’t cancel it.</p>
                            </Part>
                        </Topic>

                        <Topic id="problems" title="Fix common problems">
                            <div className="mt-8 max-w-[42rem]">
                                <Pairs items={[
                                    { name: "The app can’t find a feed", text: "Some sites don’t have one. Look for an RSS link on the site, often at the bottom of the page, and paste that address instead." },
                                    { name: "My server won’t connect", text: <>Check the address, and that you used the API password. Then follow the page for <A href="/freshrss-app">FreshRSS</A> or <A href="/miniflux-app">Miniflux</A>.</> },
                                    { name: "New articles arrive late", text: <>Check that <Ui>Sync in background</Ui> is on. On iPhone, allow Background App Refresh and don’t swipe the app away in the app switcher. On Android, let Blaze Feeds use the battery without restrictions.</> },
                                    { name: "I don’t get notifications", text: "Allow them for Blaze Feeds in your phone’s settings as well as in the app." },
                                    { name: "Articles are cut short", text: <>The site only sends the first lines. Use Web view, or Reader view with Pro.</> },
                                    { name: "Reader view fails", text: "Some pages can’t be read that way, often because they need a login. Web view shows the original." },
                                    { name: "A summary fails", text: "Check your key and credit with the provider. Very short articles can’t be summarized." },
                                    { name: "My backup won’t open", text: "Make sure it’s the .fbf file, and that the key matches exactly, including capital letters." },
                                ]} />
                                <p className="mt-8 text-foreground-accent">
                                    Still stuck? <A href="/support">Write to support</A> and say which phone you have and what you were doing.
                                </p>
                            </div>
                        </Topic>
                    </div>
                </div>
            </div>

            <CTA />
        </Container>
    );
}
