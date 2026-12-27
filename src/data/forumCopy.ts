import type { ForumPost } from './forum';

type ForumCopy = Partial<Pick<ForumPost, 'title' | 'excerpt' | 'body' | 'sourceTitle'>> & {
  replies: string[];
};

/** Edited thread copy. Slugs, authors, votes, dates and routes stay unchanged. */
export const forumCopy: Record<string, ForumCopy> = {
  'admin-official': {
    title: 'Do practice commands work on official servers?',
    excerpt: 'Server commands usually depend on host or admin access. Here is how to tell practice tools apart from live play.',
    sourceTitle: 'DayZ admin commands and server access',
    body: [
      'Practice commands only work when you have the right host or admin permissions. They do not carry over to an official server just because they worked in a private session.',
      'If you are testing controls, use a server where you have permission to do so. Keep that separate from normal online play, and check the server rules before using any extra tools.',
    ],
    replies: [
      'That cleared it up for me. I was mixing up admin commands with regular player settings.',
      'A private server is the right place to test commands. Official servers handle those permissions differently.',
      'Good call on checking the server rules first.',
    ],
  },
  'practice-console': {
    title: 'What should I set up before my first session?',
    excerpt: 'Start with controls and camera settings you can comfortably use, then adjust one thing at a time.',
    sourceTitle: 'DayZ PC controls and setup basics',
    body: [
      'Start with your keybinds, mouse or controller settings, and display options. Make sure the basics feel comfortable before changing several settings at once.',
      'Save a copy of your setup before you experiment. That gives you an easy way back if a change makes movement or aiming feel worse.',
    ],
    replies: [
      'Saving a baseline first made it much easier to compare changes.',
      'I changed one binding at a time and caught the problem straight away.',
      'A quick check of the controls saved me a lot of menu time later.',
    ],
  },
  'aim-drill-safe': {
    title: 'How can I practice aiming before joining a server?',
    excerpt: 'Use a quiet practice session to get familiar with one weapon and your controls.',
    sourceTitle: 'DayZ practice and aim settings',
    body: [
      'Pick one weapon and repeat the same short drill. Pay attention to where your shots land and whether your sensitivity feels comfortable.',
      'Once that feels consistent, add movement or a different distance. Changing one variable at a time makes it easier to see what helped.',
    ],
    replies: [
      'Keeping the same setup for a few runs helped me notice what was actually changing.',
      'I started with stationary targets too. Movement came later.',
      'One weapon at a time is a much better way to learn the controls.',
    ],
  },
  'after-patch': {
    title: 'DayZ updated. What should I check first?',
    excerpt: 'Finish the update, launch normally, and check current compatibility notes before changing your setup.',
    sourceTitle: 'DayZ update and compatibility checklist',
    body: [
      'Let the game update finish, then launch it normally once. Check your settings and note the exact message if anything fails.',
      'Review the current product status before using third-party software. If the status is being updated, wait for confirmation instead of guessing.',
    ],
    replies: [
      'I check the status page before opening anything after a patch now.',
      'Launching the game clean helped me separate a game issue from a settings issue.',
      'Copying the full error message made the support reply much more useful.',
    ],
  },
  'aim-modules': {
    title: 'Which plan includes the aim features?',
    excerpt: 'The product comparison lists the current features for each plan. Check it before choosing.',
    sourceTitle: 'DayZ product features and plan comparison',
    body: [
      'The comparison table is the best place to see which features are listed for each plan. Product details can change, so use the current page rather than an old screenshot.',
      'If you are not sure what a setting does, read the related guide or ask support to confirm what is included today.',
    ],
    replies: [
      'The table answered my question without having to guess from the plan names.',
      'I checked the live product page after seeing an older post. The current details were clearer.',
    ],
  },
  'aim-drill-host': {
    title: 'How do you coordinate a group on a new route?',
    excerpt: 'Agree on roles and callouts before the session, then review what worked afterward.',
    sourceTitle: 'DayZ group communication and route planning',
    body: [
      'Before you head out, decide who is watching the route, who is carrying supplies, and how you will call out changes. Simple roles help everyone stay on the same page.',
      'Afterward, talk through where the plan changed. A short review is usually more helpful than replacing the whole strategy after one rough run.',
    ],
    replies: [
      'We started calling locations the same way and stopped talking over each other.',
      'A quick debrief made it obvious where we got separated.',
      'Keeping the first plan simple worked better for our group.',
    ],
  },
  'esp-include': {
    title: 'What information should I keep on screen?',
    excerpt: 'A simple display is easier to read. Start with the information you actually use.',
    sourceTitle: 'DayZ overlay and display settings',
    body: [
      'Start with a clean screen and keep only the labels you can read comfortably. Too much information at once can make it harder to focus on the game.',
      'Adjust distance and visibility gradually. If the display feels crowded, remove a layer before adding another one.',
    ],
    replies: [
      'Turning a few labels off helped more than changing their colours.',
      'I found a shorter distance much easier to follow.',
      'A clean HUD makes a big difference on my monitor.',
    ],
  },
  'esp-setup': {
    title: 'How should I set up an overlay for the first time?',
    excerpt: 'Begin with a small number of readable options and make one adjustment at a time.',
    sourceTitle: 'DayZ overlay setup and readability',
    body: [
      'Start with the basic display options and choose colours that are easy for you to distinguish. Keep labels away from important parts of the game interface.',
      'Try the layout briefly, then change one setting if something is hard to read. You do not need every option turned on at once.',
    ],
    replies: [
      'I started with fewer labels and added one back only when I knew I needed it.',
      'Moving the display away from the HUD fixed most of the clutter for me.',
      'Saving the first profile gave me a clean fallback when I overdid the settings.',
    ],
  },
  'fov-settings': {
    title: 'What field of view setting feels comfortable?',
    excerpt: 'There is no single best value. Make small changes and compare them in the same place.',
    sourceTitle: 'DayZ field of view settings guide',
    body: [
      'The right field of view depends on your display and what feels comfortable. Start from your current setting and make a small adjustment.',
      'Compare the same view before and after the change. If distance or movement looks wrong, return to your previous value and try a smaller step.',
    ],
    replies: [
      'Small changes were easier to judge than moving the slider a long way.',
      'I kept a note of the old value so I could switch back.',
      'Testing the same spot made the difference much easier to see.',
    ],
  },
  'aim-smooth': {
    title: 'What does the smoothing setting change?',
    excerpt: 'Smoothing affects how gradual a supported aim adjustment feels. Test it with one setting at a time.',
    sourceTitle: 'DayZ aim settings explained',
    body: [
      'Smoothing controls how gradual an aim adjustment feels. The best way to understand the slider is to make a small change and compare it with your saved baseline.',
      'Avoid changing smoothing, field of view, and other options together. If several settings move at once, it is hard to tell which one made the difference.',
    ],
    replies: [
      'Writing down the old value saved me from chasing my own changes.',
      'I changed just one slider and could finally tell what it did.',
      'A short test was enough for me to decide whether to keep it.',
    ],
  },
  'shot-timing-drill': {
    title: 'What is a simple practice routine for timing?',
    excerpt: 'Repeat a short drill with the same controls before adding movement or pressure.',
    sourceTitle: 'DayZ aim practice and target selection',
    body: [
      'Choose one weapon and repeat a small set of shots from the same position. Note whether your timing feels early or late.',
      'Add movement only after the stationary drill feels predictable. That keeps the practice focused and makes changes easier to understand.',
    ],
    replies: [
      'Using the same two spots each time made it easier to compare.',
      'I was adding too much movement before I had the basics down.',
      'A short routine worked better for me than changing weapons every few minutes.',
    ],
  },
  'skin-info': {
    title: 'What does the skin preview tool actually change?',
    excerpt: 'A local preview changes what you see on your own device; it does not add items to your account.',
    sourceTitle: 'DayZ skin preview and cosmetic limits',
    body: [
      'A local preview affects how supported cosmetics appear on your screen. It does not add items to your account or change what other players own.',
      'Check the product details for supported options and limits. Use the official account inventory for items you actually own.',
    ],
    replies: [
      'That distinction was the part I wanted to confirm. Thanks.',
      'I read the supported list before trying the preview.',
      'Good reminder that a local display is not the same as account ownership.',
    ],
  },
  'eac-init': {
    title: 'The game will not launch. What should I try first?',
    excerpt: 'Check for updates, verify the game files, and save the exact error message before contacting support.',
    sourceTitle: 'DayZ launch troubleshooting steps',
    body: [
      'Write down the full error message, check for game updates, and verify the installation through Steam. Then try launching the game normally.',
      'If the problem continues, send the exact message and your system details to official support. Avoid changing several security settings based on a guess.',
    ],
    replies: [
      'Verifying the files was a good first step. I did not need to change anything else.',
      'Sending the full message got me a much more specific answer.',
      'A clean launch helped me narrow down where the problem was.',
    ],
  },
  'ext-loader': {
    title: 'What should I check before installing a tool?',
    excerpt: 'Read the compatibility notes, product details, and delivery instructions first.',
    sourceTitle: 'DayZ product setup and compatibility guide',
    body: [
      'Check the current product page for its features, supported Windows versions, and compatibility notes. Availability can change after a game update.',
      'Use the delivery instructions from your order and keep the order reference handy. Be cautious with download links sent through unsolicited messages.',
    ],
    replies: [
      'The current compatibility note was more useful than the old video I found.',
      'Keeping my order number nearby made the support conversation easier.',
      'I ignore random download links now and use the order portal.',
    ],
  },
  'stream-check': {
    title: 'How can I check what appears in my stream recording?',
    excerpt: 'Record a short private test using the same capture settings you plan to stream with.',
    sourceTitle: 'DayZ OBS and capture settings guide',
    body: [
      'Use your usual OBS scene and capture method to record a short private clip. Watch the saved file rather than relying only on the live preview.',
      'Check the recording after changing scenes, monitors, or capture settings. Different capture methods can show different results.',
    ],
    replies: [
      'The saved clip showed a crop that I had missed in the preview.',
      'Testing the scene I actually use was the important part.',
      'I will retest after changing my capture source. Thanks for the reminder.',
    ],
  },
  'hwid-check': {
    title: 'How can I tell an account restriction from a device issue?',
    excerpt: 'Read the notice carefully and use official support before choosing any recovery option.',
    sourceTitle: 'DayZ account and device restriction guide',
    body: [
      'Start with the exact message from the game or platform. An account restriction and a device-related issue are not necessarily the same thing.',
      'If you think the notice is wrong, use the official appeal process. Keep relevant screenshots and never share your password with someone offering a quick fix.',
    ],
    replies: [
      'Reading the actual notice helped me stop guessing about what happened.',
      'Keeping the screenshots together made the appeal easier to prepare.',
      'I would always start with official support now.',
    ],
  },
  'pre-install': {
    title: 'What should I check before following a setup guide?',
    excerpt: 'Confirm your Windows version, game update, product status, and delivery instructions first.',
    sourceTitle: 'DayZ setup checklist and product features',
    body: [
      'Check that the product features match what you need, then review your Windows version, game update, and the current status notice.',
      'Follow the setup guide in order and keep your order reference. If something fails, note the exact error before trying additional changes.',
    ],
    replies: [
      'I saved my original settings first. That made it easy to undo a change.',
      'Checking the status and requirements answered most of my questions.',
      'The exact error message was what support needed from me.',
    ],
  },
};
