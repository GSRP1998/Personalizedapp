// ScamSense Data & Intelligent Heuristic Rule Engine

export const PROCESS_FLOW_STEPS = [
  {
    id: 1,
    title: "RECEIVE",
    subtitle: "Get suspicious content",
    description: "Receive a suspicious SMS, DM, email, link, image screenshot, or investment claim.",
    icon: "MessageSquare",
    color: "#6366f1"
  },
  {
    id: 2,
    title: "CHECK IT",
    subtitle: "Extract key details",
    description: "Select the content type (SMS, Email, URL, Screenshot, DM) and paste or upload it.",
    icon: "Search",
    color: "#06b6d4"
  },
  {
    id: 3,
    title: "ANALYZE",
    subtitle: "AI + Pattern Engine",
    description: "Our dual AI vision & heuristic pattern engine scans for urgency, fake domains, and money traps.",
    icon: "Brain",
    color: "#8b5cf6"
  },
  {
    id: 4,
    title: "GET VERDICT",
    subtitle: "Risk Score & Indicators",
    description: "Receive a clear verdict (High Risk, Be Careful, Verify, Looks Safe) with red flag breakdown.",
    icon: "AlertTriangle",
    color: "#f43f5e"
  },
  {
    id: 5,
    title: "LEARN IT",
    subtitle: "Tips & Red Flags",
    description: "Understand why it's a scam, learn the underlying psychological trick, and stay safe.",
    icon: "Lightbulb",
    color: "#f59e0b"
  },
  {
    id: 6,
    title: "BUILD SKILLS",
    subtitle: "Quizzes & Simulator",
    description: "Practice with realistic phone feeds, level up your Scam Buster rating, and complete daily challenges.",
    icon: "Trophy",
    color: "#ec4899"
  },
  {
    id: 7,
    title: "INVEST WISELY",
    subtitle: "Financial Literacy",
    description: "Master financial fundamentals, understand compound interest, and avoid fake yield traps.",
    icon: "TrendingUp",
    color: "#10b981"
  }
];

export const INPUT_METHODS = [
  { id: "text", name: "Text Message", icon: "MessageSquare", color: "#10b981", badge: "SMS" },
  { id: "email", name: "Email", icon: "Mail", color: "#6366f1", badge: "Inbox" },
  { id: "url", name: "URL / Link", icon: "Link", color: "#06b6d4", badge: "Web" },
  { id: "image", name: "Image / Screenshot", icon: "Image", color: "#3b82f6", badge: "OCR Vision" },
  { id: "whatsapp", name: "WhatsApp Message", icon: "MessageCircle", color: "#22c55e", badge: "Chat" },
  { id: "social", name: "Social Media DM", icon: "Instagram", color: "#ec4899", badge: "Instagram/TikTok" },
  { id: "twitter", name: "X (Twitter)", icon: "Twitter", color: "#38bdf8", badge: "Post/DM" }
];

export const PRESET_SAMPLE_SCAMS = [
  {
    id: "sample_prize",
    label: "🎁 Prize Scam (SMS)",
    type: "text",
    title: "Congratulations Prize Alert",
    content: "CONGRATULATIONS! You won $50,000 cash in the Teen Mega Draw! Pay a $99 processing fee within 15 mins to claim your prize immediately at http://claim-cash-win.tk/verify",
  },
  {
    id: "sample_crypto",
    label: "🚀 Fake Crypto Bot (Instagram DM)",
    type: "social",
    title: "Influencer Crypto Bot Giveaway",
    content: "Yo bro! I've been using this secret AI trading bot and turned $100 into $4,500 in just 3 days 🤑! Guaranteed 300% daily return. DM me 'PROFIT' to get your free account before spots close!",
  },
  {
    id: "sample_email",
    label: "🔒 Account Suspension (Phishing Email)",
    type: "email",
    title: "Security Alert: Netflix Account Locked",
    content: "From: support@netflix-billing-security-verify-883.com\nSubject: Immediate Action Required!\n\nDear User, Your Netflix subscription has been suspended due to an invalid payment method. Click here immediately to update your billing details or your account will be deleted in 24 hours: http://netflix-billing-update-center.com/auth",
  },
  {
    id: "sample_job",
    label: "💼 Task / Part-Time Job Scam",
    type: "whatsapp",
    title: "Earn $300/Day Work From Home",
    content: "Hi! We saw your profile online. Earn $300 to $600 daily by liking YouTube videos & reviewing apps for 15 minutes a day! No experience required. Pay a 100% refundable registration fee of $30 to start.",
  },
  {
    id: "sample_url",
    label: "🌐 Fake Login Domain",
    type: "url",
    title: "Suspicious Bank Link",
    content: "http://secure-login.chase-bank-verify-account-credentials.info/auth/login",
  },
  {
    id: "sample_safe_otp",
    label: "✅ Authentic Bank OTP (Safe)",
    type: "text",
    title: "Legitimate Verification Code",
    content: "Your Chase Bank OTP for online purchase of $42.50 at Target is 830192. Valid for 10 minutes. Chase will NEVER ask for this OTP over call or message. Do not share.",
  },
  {
    id: "sample_safe_email",
    label: "✅ School Announcement (Safe)",
    type: "email",
    title: "Oakridge High Newsletter",
    content: "From: principal@oakridge-highschool.edu\nSubject: Weekly Campus Update\n\nDear Students & Parents, Reminder that picture day is scheduled for next Tuesday. Please arrive in full uniform. Have a great weekend!",
  }
];

// Heuristic AI & Rule Engine function
export function analyzeContent(type, contentText) {
  const text = (contentText || "").toLowerCase();
  
  if (!text || text.trim().length === 0) {
    return {
      verdict: "Verify",
      riskScore: 0,
      badgeColor: "blue",
      indicators: ["Empty input provided. Please enter text, a URL, or select a sample."],
      explanation: "No content was provided to analyze. Paste a message, URL, or upload a screenshot to evaluate safety.",
      actionSteps: ["Paste or select a suspicious message to begin analysis."]
    };
  }

  let score = 0;
  const indicators = [];
  const actionSteps = [];

  // Urgency Indicators
  if (/urgent|immediately|within 15 mins|24 hours|suspended|locked|action required|limited time|before spots close/i.test(text)) {
    score += 25;
    indicators.push("🚨 High Urgency & Panic Tactics (Pressuring fast action without thinking)");
  }

  // Financial / Money / Prize Indicators
  if (/won|congratulations|\$50,000|₹50,000|prize|processing fee|claim fee|lottery|guaranteed|300%|daily return|\$300\/day|refundable fee|pay \$|pay ₹/i.test(text)) {
    score += 30;
    indicators.push("💰 Financial & Fake Prize Hook (Demanding upfront fee or promising impossible returns)");
  }

  // Phishing / Suspicious Links
  if (/http:\/\/|\.tk|\.info|\.xyz|\.top|bit\.ly|tinyurl|login-verify|billing-update|verify-account|security-alert|auth\/login/i.test(text)) {
    score += 30;
    indicators.push("🔗 Unverified or Phishing Link Domain (Disguised URL mimicking official brands)");
  }

  // Crypto / Bot / Investment Traps
  if (/crypto|trading bot|bitcoin|forex|doubling money|rug pull|dm me|telegram|whatsapp group|invest \$|deposit \$100/i.test(text)) {
    score += 25;
    indicators.push("📈 High-Risk Unregulated Investment or Crypto Trap");
  }

  // Work from Home / Task Scams
  if (/work from home|like youtube videos|typing reviews|no experience|daily payout|registration fee/i.test(text)) {
    score += 25;
    indicators.push("💼 Task / Remote Work Scam (Asking money before giving work)");
  }

  // Safe checks / OTP safeguards
  const isSafeOTP = /otp|verification code|will never ask for this otp|do not share/i.test(text) && !/http|pay|win|fee|claim/i.test(text);
  const isEduDomain = /\.edu|\.org|\.gov|official/i.test(text);

  if (isSafeOTP || isEduDomain) {
    score = Math.max(0, score - 50);
  }

  // Determine Verdict Level based on score
  if (score >= 50) {
    actionSteps.push("❌ Do NOT click any links, open attachments, or reply.");
    actionSteps.push("🔒 Block the sender immediately on SMS, WhatsApp, or Social Media.");
    actionSteps.push("📢 Report this message to ScamSense Community to protect other teens.");
    actionSteps.push("💡 Remember: No legitimate organization demands urgent payments via gift cards, crypto, or random links.");

    return {
      verdict: "High Risk",
      riskScore: Math.min(98, score + 15),
      level: "red",
      indicators: indicators.length > 0 ? indicators : ["Multiple high-risk scam indicators detected."],
      explanation: "This content exhibits severe scam patterns commonly used to steal money, personal credentials, or access to your social media accounts.",
      actionSteps
    };
  } else if (score >= 25) {
    actionSteps.push("⚠️ Exercise caution! Double-check the sender's email address or phone number.");
    actionSteps.push("🔍 Go directly to the official website by typing the address manually instead of clicking the link.");
    actionSteps.push("🗣️ Ask a trusted adult, teacher, or friend if you feel uncertain.");

    return {
      verdict: "Be Careful",
      riskScore: Math.min(65, score + 10),
      level: "orange",
      indicators: indicators.length > 0 ? indicators : ["Some suspicious flags detected (unverified sender or hype)."],
      explanation: "This message contains suspicious wording or unverified elements. While it might be promo spam, it carries risks of phishing.",
      actionSteps
    };
  } else if (score > 5) {
    actionSteps.push("❓ Insufficient data for a definitive warning.");
    actionSteps.push("🔍 Verify sender identity independently.");

    return {
      verdict: "Verify",
      riskScore: 30,
      level: "blue",
      indicators: ["Content requires manual verification."],
      explanation: "We couldn't confirm full safety. Check domain spelling and ensure you recognize the sender.",
      actionSteps
    };
  } else {
    actionSteps.push("✅ No active scam indicators found.");
    actionSteps.push("🛡️ Always maintain digital hygiene: Never share passwords or OTPs with anyone.");

    return {
      verdict: "Looks Safe",
      riskScore: 5,
      level: "green",
      indicators: ["✓ Clear official context", "✓ No manipulative urgency or upfront payment traps"],
      explanation: "No major scam indicators detected! This message appears to be standard notification or safe communication.",
      actionSteps
    };
  }
}

// Learning Hub Modules
export const LEARNING_MODULES = [
  {
    id: "phishing",
    category: "Cyber Safety",
    title: "Phishing & Fake Brand Alerts",
    subtitle: "Spot fake login screens & urgent account locks",
    badge: "Essential",
    color: "#6366f1",
    icon: "ShieldAlert",
    readTime: "3 min read",
    lessons: [
      {
        heading: "What is Phishing?",
        content: "Phishing is when scammers impersonate trusted brands like Netflix, Instagram, Apple, or your bank to trick you into entering your password or credit card on a fake page."
      },
      {
        heading: "Top 3 Warning Signs",
        content: "1. Urgency ('Your account will be deleted in 24 hrs!')\n2. Odd Domain ('netflix-update-billing.tk' instead of 'netflix.com')\n3. Generic Greetings ('Dear Customer' instead of your name)."
      },
      {
        heading: "Golden Rule",
        content: "Never click links in panic messages! Always open the app or type the official website domain manually."
      }
    ]
  },
  {
    id: "influencer_crypto",
    category: "Investment Literacy",
    title: "Fake Crypto & Influencer Giveaways",
    subtitle: "How to spot rug pulls, fake bots & DM scams",
    badge: "Hot Topic",
    color: "#8b5cf6",
    icon: "TrendingUp",
    readTime: "4 min read",
    lessons: [
      {
        heading: "The 'Guaranteed Return' Myth",
        content: "In finance, NO legit investment guarantees 100%, 200%, or 300% returns in days or weeks. High return ALWAYS equals high risk."
      },
      {
        heading: "Hacked Influencer Accounts",
        content: "Scammers often hack verified Instagram or TikTok accounts and post fake giveaway screenshots ('Send 0.1 BTC to receive 0.2 BTC back!'). Once you send crypto, it is gone forever."
      },
      {
        heading: "Rug Pulls & Pump-and-Dumps",
        content: "Scammers create a fake token, hype it up using paid teen influencers, get everyone to buy, then instantly sell all their holdings, leaving buyers with worthless tokens."
      }
    ]
  },
  {
    id: "task_jobs",
    category: "Teen Money",
    title: "Fake Remote Job & Task Scams",
    subtitle: "Paid typing, video likes & mystery shopping traps",
    badge: "Teen Alert",
    color: "#06b6d4",
    icon: "Briefcase",
    readTime: "3 min read",
    lessons: [
      {
        heading: "Pay-to-Work Scam",
        content: "If a company asks YOU to pay money (for 'training', 'starter kit', or 'refundable registration') before you start working, it is 100% a scam!"
      },
      {
        heading: "The Like & Earn Trap",
        content: "Scammers pay tiny amounts ($2) for liking videos initially to gain trust, then trick you into joining a 'VIP investment tier' where they steal thousands."
      },
      {
        heading: "How to Stay Safe",
        content: "Legitimate employers NEVER ask employees for money to join. Research company names on Glassdoor and LinkedIn."
      }
    ]
  },
  {
    id: "smart_investing",
    category: "Financial Literacy",
    title: "Smart Money & Compound Growth",
    subtitle: "Build real wealth safely vs falling for get-rich-quick",
    badge: "Wealth Skill",
    color: "#10b981",
    icon: "DollarSign",
    readTime: "5 min read",
    lessons: [
      {
        heading: "The Magic of Compound Interest",
        content: "Real investing works over time. Investing $50 a month at a steady 8-10% average market return grows into over $100,000 over 30 years thanks to compounding!"
      },
      {
        heading: "Ponzi Schemes Explained",
        content: "Ponzi schemes pay old investors using money from new investors. They collapse when new signups slow down."
      },
      {
        heading: "Teen Financial Checklist",
        content: "1. Save emergency cash first.\n2. Understand index funds (S&P 500).\n3. Avoid leverage & get-rich-quick hype."
      }
    ]
  }
];

// Interactive Game Scenarios for "Spot the Scam" Simulator
export const GAME_SCENARIOS = [
  {
    id: 1,
    sender: "Instagram DM (@crypto_king_steve)",
    avatarColor: "#ec4899",
    time: "2 mins ago",
    text: "Hey! Congrats! You were randomly picked in our $10,000 Tesla giveaway 🎉! Just pay the $15 shipping/processing fee to claim your prize token.",
    isScam: true,
    tag: "Prize Scam",
    explanation: "Classic prize fee scam! You should NEVER pay money or processing fees to receive a free prize or giveaway."
  },
  {
    id: 2,
    sender: "Discord Bot (Steam Admin)",
    avatarColor: "#6366f1",
    time: "10 mins ago",
    text: "URGENT: Your Steam account was accidentally reported for illegal trading. Contact Steam Inspector on Telegram within 1 hour or account will be permanently banned!",
    isScam: true,
    tag: "Discord Phishing",
    explanation: "Fake admin alert! Steam staff will NEVER contact you via Discord or ask you to talk to anyone on Telegram."
  },
  {
    id: 3,
    sender: "Spotify Official",
    avatarColor: "#22c55e",
    time: "1 hour ago",
    text: "Your Spotify Family Plan receipt of $16.99 for October is available in your account settings at spotify.com/account.",
    isScam: false,
    tag: "Legit Notification",
    explanation: "Safe! Directs you to the legitimate official domain (spotify.com) without demanding urgent wire transfers."
  },
  {
    id: 4,
    sender: "WhatsApp (+1 800-FAKE-JOB)",
    avatarColor: "#06b6d4",
    time: "Yesterday",
    text: "Part time online job! Earn $50/hr evaluating app store reviews. Deposit $25 in crypto to activate your employee dashboard.",
    isScam: true,
    tag: "Job Scam",
    explanation: "Scam! Real jobs pay you; you NEVER pay crypto or deposits to start working."
  },
  {
    id: 5,
    sender: "High School Portal",
    avatarColor: "#f59e0b",
    time: "2 days ago",
    text: "Annual Sports Day registration is now open. Submit your interest form on the student portal before Friday.",
    isScam: false,
    tag: "Legit School",
    explanation: "Safe internal school notice with no suspicious links or money traps."
  }
];

// Community Leaderboard Data
export const COMMUNITY_LEADERBOARD = [
  { rank: 1, name: "CyberAlex_07", xp: 2450, badge: "🛡️ Scam Buster Level 8", streak: "14 Days" },
  { rank: 2, name: "Maya_SafetyNinja", xp: 2180, badge: "⚡ Phishing Detective", streak: "10 Days" },
  { rank: 3, name: "CryptoSam", xp: 1950, badge: "📈 Wealth Guardian", streak: "9 Days" },
  { rank: 4, name: "TechKid_Z", xp: 1720, badge: "🔍 Link Inspector", streak: "7 Days" },
  { rank: 5, name: "Sofia_DigitalSafe", xp: 1540, badge: "🌟 Shield Rookie", streak: "5 Days" }
];
