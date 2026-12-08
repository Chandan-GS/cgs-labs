/* Every app on the site. Adding an app = one entry here, a folder in apps/<slug>/
   (icon.png, clip.mp4 + clip.jpg, and one still per feature), and its slug in the
   rewrite in vercel.json. The home page and each app's page are built from this
   list; newest app goes first. */
window.APPS = [
  {
    slug: 'echo',
    name: 'Echo',
    color: '#2F8C52',      // the icon's colour
    tint: '#1D5534',       // a deeper shade, for big surfaces with light text on them
    line: 'Your notifications, read back to you as one short daily briefing.',
    intro: 'Echo goes through the notifications on your phone, from WhatsApp, Slack, Gmail and the rest, drops the noise, and tells you what matters in one short spoken briefing.',
    facts: 'Free, with no ads and no account. Needs Android 8.0 or newer. The AI runs on your phone after a one-time 0.9 GB download.',
    play: 'https://play.google.com/store/apps/details?id=com.chandangs.echo',
    website: 'https://echo-mobileapp.vercel.app',
    peek: ['needs-you', 'briefing', 'todo'],   // screens shown when the home row opens
    features: [
      { shot: 'briefing', title: 'Your day, read aloud', text: 'At the times you pick, Echo turns your notifications and calendar into a calm spoken briefing about today and tomorrow. It skips promotions and one-time codes.' },
      { shot: 'needs-you', title: 'Who’s waiting on you', text: 'Messages sent to you, mentioning you or replying to you are pulled out of the noise. Reply, react or set a reminder from the same card.' },
      { shot: 'groups', title: 'Busy groups, one line each', text: 'Group chats and channels you weren’t addressed in get a one-line summary, so you know what was decided without scrolling through it.' },
      { shot: 'ask', title: 'Ask about your day', text: '“What time is dinner?” Echo answers from your own notifications and shows which ones it used, so you can check.' },
      { shot: 'todo', title: 'A to-do list that writes itself', text: 'What people ask of you becomes a to-do, with who asked and where. When a message names a time, Echo suggests a reminder.' },
    ],
    privacy: [
      'Echo reads your notifications and calendar on your phone. No server receives your messages.',
      'Nothing goes to an AI provider unless you turn on the optional cloud engine with your own Gemini key.',
      'Nothing is sent for you until you tap Send.',
      'No ads or advertising trackers, only anonymous usage counts that you can switch off.',
    ],
    privacyUrl: 'https://echo-mobileapp.vercel.app/privacy/',
    deletion: 'Echo has no account, so nothing about you is stored with me. Clearing the app’s data or uninstalling it removes everything.',
  },
];

/* What shipped, newest first. Taken from the apps' release history. */
window.LOG = [
  { date: '2026-11-27', app: 'echo', text: 'Echo 1.0.1. No more freezing when it catches up on a pile of notifications at once.' },
  { date: '2026-10-08', app: 'echo', text: 'Echo 1.0.0, the first release on Google Play.' },
  { date: '2026-09-12', app: 'echo', text: 'Echo gets home-screen widgets, tap-to-play briefings and daily streaks.' },
  { date: '2026-06-19', app: 'echo', text: 'First line of Echo.' },
];

window.CONTACT = 'cgslabs.tech@gmail.com';
window.PORTFOLIO = 'https://chandan-gs.vercel.app';
