# aiisnotthatscary.com plain text copy

Official website: https://aiisnotthatscary.com
Created by justfoura @ https://justfoura.dev
License: CC BY 4.0 (free to share with credit)

---

# What AI actually is

Most of what you hear about AI is either trying to scare you or sell you a subscription. I made this page to cut through that, whether you barely touch computers or you work around tech every day. Everything stated as a fact here links directly to a public report or source.

Chatbots and image generators are statistical math programs. You train them on huge amounts of existing text or images until they get good at guessing what comes next. The NIST AI Risk Management Framework [https://www.nist.gov/itl/ai-risk-management-framework] treats them as ordinary software systems with measurable limits and known ways they break.

They do not think or have goals of their own. When a chatbot sounds confident, it is outputting words that statistically fit the prompt based on what humans wrote in its training data. That is also why it can lie to your face with total confidence, because it is guessing likely words rather than checking facts.

---

# Why they make AI seem as scary as possible

When the CEO of a huge AI company goes on TV and warns that their software might become uncontrollable, that is marketing. Telling investors you built something dangerously powerful raises your company's valuation a lot more than saying you built something dumb enough it actually did what it was supposed to. It also pressures businesses into signing contracts early out of fear of falling behind.

Big labs also want laws that lock out smaller competitors. During the May 2023 U.S. Senate Judiciary hearing on AI oversight [https://www.judiciary.senate.gov/committee-activity/hearings/oversight-of-ai-rules-for-artificial-intelligence], OpenAI asked Congress to create a federal licensing agency for large models. A multi-billion-dollar company can pay for federal licenses and audits without blinking. Small teams and free open-weight projects cannot.

Media outlets and social platforms amplify all of it because calm explanations do not make money. Panic gets clicks, and clicks sell ads.

---

# Why the hacks and attacks aren't as scary as they say they are

Headlines love claiming that AI turned every scammer into a movie hacker who can break into any device at will. Real breach data looks completely different.

According to the Verizon Data Breach Investigations Report [https://www.verizon.com/about/news/2025-data-breach-investigations-report], roughly 60% of breaches still come down to basic human mistakes like stolen passwords and phishing emails. Most break-ins happen because someone reused a password or a company left a known bug unpatched.

The New Zealand NCSC 2026 Cyber Threat Report [https://www.ncsc.govt.nz/insights-and-research/cyber-threat-reports/cyber-threat-report-2026/] found that criminals mainly use chatbots to write cleaner scam emails and speed up research, while ordinary fraud and stolen logins still make up the bulk of incidents. Google Cloud's 2026 AI Risk and Resilience report [https://cloud.google.com/security/resources/ai-risk-and-resilience-2026] does document early cases of AI-assisted bug hunting against large corporate networks, so huge companies have new work to do.

For a regular person, you are fine as long as you are not careless and stick to the basics in the next section. For a small business, you are not vulnerable to AI attacks as long as you actually update your 20-year-old software instead of leaving it rotting on the network.

---

# How to protect yourself

Staying safe online mostly comes down to common sense and the basics from the CISA Secure Our World guide [https://www.cisa.gov/secure-our-world]. In its first report tracking AI-linked fraud, the FBI Internet Crime Complaint Center [https://www.ic3.gov/] counted 22,364 complaints and almost $893 million in losses, and almost all of it is old scams made cleaner. The main new trick is voice cloning, where a scammer pulls a few seconds of audio from a public video or voicemail, copies a relative's voice, and calls claiming there is an emergency and they need money right away. If that happens, hang up and call them back on a number you already know, or use a family code word ahead of time. Phishing emails and texts also look cleaner now without obvious typos, so if you get an unexpected alert from a bank or delivery service, ignore the link and open the website yourself. Watch out for fake tech support, fake recovery agents claiming they can get back money from an earlier scam, and fake search ads for popular free software that lead to malware. Anyone cold-calling you to install remote desktop software, read out a login code, or pay in gift cards or crypto is scamming you.

You can lock down your accounts and browser for $0. Use Bitwarden [https://bitwarden.com/] for a free password manager that syncs across devices, or KeePassXC [https://keepassxc.org/] if you want your passwords kept completely offline, and pair it with two-step verification using Ente Auth [https://ente.com/auth/] or your phone's built-in passkeys so a leaked password alone cannot open your email or bank. For safer browsing, switch from Chrome or Edge to Firefox [https://www.firefox.com/] with uBlock Origin [https://ublockorigin.com/] or use Brave [https://brave.com/] with its built-in blocker to cut out malicious search ads and fake download buttons. Leave automatic OS updates turned on and stick with built-in Windows Defender instead of paying for bloated antivirus software. If you do not mind paying a bit, 1Password [https://1password.com/] and Bitwarden's paid plan are great for family sharing, and a physical security key like a YubiKey [https://www.yubico.com/] is the strongest option for your main email and bank because it will refuse to sign in on a fake phishing site.

A VPN will not stop phishing links or malware, despite what YouTube sponsorships claim, so treat it as a privacy tool rather than magic security. It is mainly useful for hiding your traffic from public Wi-Fi networks and your internet provider. If you want one on a $0 budget, Proton VPN [https://protonvpn.com/] has a solid free tier with no data cap. If you are willing to pay, Proton VPN's paid plan or Mullvad [https://mullvad.net/], which charges a flat rate and does not even ask for an email address, are both well-regarded options.

Small businesses are not sitting ducks as long as they actually update their 20-year-old software. Most small business breaches happen because an old router, server, or unsupported program sat unpatched for years. Following CISA's small business guidance [https://www.cisa.gov/audiences/small-and-medium-businesses], turn on automatic updates and replace dead software that no longer gets security patches, put multi-factor authentication on every work email, cloud drive, and bank account, and keep offline or locked backups that ransomware cannot delete and test restoring from them. Give staff regular user accounts instead of admin logins, and always verify changed bank details or wire requests by calling the vendor on a known phone number.

---

# How to hate AI data centers whilst not looking like an idiot

Most arguments against AI data centers repeat power and water numbers that lump every server building on earth together. Only a handful of massive hyperscale campuses drive those headlines. The International Energy Agency [https://www.iea.org/reports/energy-and-ai/energy-demand-from-ai] puts all data centers worldwide at roughly 1.5% of global electricity, and the Lawrence Berkeley National Laboratory 2024 report [https://eta.lbl.gov/publications/2024-lbnl-data-center-energy-usage-report] puts U.S. data centers at 4.4%. Newer high-density AI racks also commonly use closed-loop liquid cooling, which cycles liquid through sealed pipes instead of constantly evaporating local drinking water.

There are still real reasons to hate them.

## 1. They drove up hardware prices for regular people

AI server chips rely on High Bandwidth Memory, which eats up about three to four times more silicon wafer space per gigabyte than normal PC RAM. Since three companies make almost all global memory, moving factory lines to high-margin AI servers triggered the 2025 to 2026 global memory supply shortage [https://en.wikipedia.org/wiki/2025%E2%80%93present_global_memory_supply_shortage]. As PCMag reported [https://au.pcmag.com/components/114292/pricier-smartphones-laptops-and-other-gadgets-in-2026-blame-nvidia], that pushed up prices on RAM kits, GPUs, laptops, and phones for everyday buyers and gamers.

## 2. Giant corporations own the hardware while locals pay the grid costs

Putting almost all AI compute under a few massive corporations means they set the pricing and access. On top of that, a Harvard Law School Electricity Law Initiative report [https://eelp.law.harvard.edu/2025/03/extracting-profits-from-the-public-how-utility-ratepayers-are-paying-for-big-techs-power/] found that utilities often pass the cost of new substations and power lines for big data centers onto normal household electric bills, while the data center power contracts stay hidden behind NDAs and tax breaks. Running open-weight models locally on your own hardware keeps you out of their hands.

## Complaining on Facebook does nothing

Posting angry rants on Facebook or X will not stop a single data center from being built. Social media algorithms boost angry posts because outrage keeps people scrolling past ads. If you actually want to do something about it, go to local utility rate hearings and push local officials to make tax break deals public.

---

# Why people hate image generation, and the double standard

People hate image generation more than any other kind of AI. Image models were trained on billions of scraped artworks and photos without permission, like the LAION-5B dataset [https://arxiv.org/abs/2210.08402] of 5.85 billion image-text pairs. Because the output is visual, it is obvious right away when a model copies an artist's style or floods a feed with junk.

The part that makes no sense is people saying image generation sucks because it steals, while using text AI every day like it is totally fine.

Text generation objectively stole more human work to exist. Large language models train on massive scrapes like Common Crawl [https://commoncrawl.org/], which spans tens of billions of web pages, along with public code, news articles, forums, and datasets of hundreds of thousands of full books. Writers and everyday people on the internet had far more work scraped without permission to build text models than visual artists did for image models.

If scraping without consent is your problem, defending text AI while hating image AI does not hold up. The only consistent take is to just dislike all types of AI.

---

# Why I don't hate AI

AI is a double-edged sword. People use it to run scams and flood websites with spam, which is bad. Most other software is a double-edged sword too. Regular computers and the internet enabled mass fraud and tracking right alongside everything good they did.

People also bring up that AI took jobs. Computers and non-AI machines took massive numbers of jobs before AI existed as well. New software disrupting jobs is nothing new.

In medicine, AI is already doing work that is irreplaceable. DeepMind's AlphaFold [https://deepmind.google/science/alphafold/], whose creators won the 2024 Nobel Prize in Chemistry [https://www.nobelprize.org/prizes/chemistry/2024/summary/], predicts 3D protein structures to speed up disease and drug research. The U.S. Food and Drug Administration [https://www.fda.gov/medical-devices/software-medical-device-samd/artificial-intelligence-enabled-medical-devices] has already authorized hundreds of AI medical devices that help doctors spot cancers and catch problems on medical scans earlier.

It is also already helping disabled people in real ways, both in developing new assistive technology and in helping them use computers day to day. Blind and low-vision users use Be My Eyes [https://www.bemyeyes.com/] to describe their surroundings and read text out loud. Accurate AI dictation like OpenAI Whisper [https://github.com/openai/whisper] lets people who struggle with typing write just by speaking. Tools like OpenAI's Skydive [https://chatgpt.com/skydive] let people control desktop apps hands-free with their voice instead of fighting a mouse or keyboard shortcuts.

AI also lets non-technical people actually build things. I cannot code, yet I still make tools and sites like this one. It also lets non-technical people make games, something my friends, my family, and I have all done.

---

# Jobs, hype, and feeling left behind

Social media makes it look like everyone in an office or tech job replaced themselves with AI last week. Economic data shows adoption is much slower.

According to the U.S. Census Bureau Business Trends and Outlook Survey [https://www.census.gov/library/stories/2026/05/ai-use-businesses.html] and the Yale Budget Lab [https://budgetlab.yale.edu/research/rapid-adoption-ai-firms], roughly a quarter of U.S. businesses actively use AI, and most of that sits inside large corporations rather than small workplaces.

Most companies using it are assisting existing staff rather than laying them off. A National Bureau of Economic Research study of Census microdata [https://www.nber.org/papers/w35141] found that around 66% of adopting businesses use AI for task help, while only about 2% reported direct AI layoffs. A separate NBER executive survey across the U.S., UK, Australia, and Germany [https://www.nber.org/digest/202605/global-evidence-business-use-ai] found over 90% of senior executives reported no net job cuts from AI.

Knowing the fundamentals of your job still matters far more than chasing every new AI app. If you are curious about what it actually does, try a free or local model on a small task you already know well so you can see where it breaks.

---

# On an unrelated note, like my work?

For inquiries, corrections, or questions about anything on this page, send me an email at justfoura.dev@proton.me.

I make local AI tools, utilities, and small web projects in my spare time. If you like my work here, you can check out my GitHub profile at [https://github.com/JustFoura], or read the source code and suggest edits in this site's repository at [https://github.com/JustFoura/aiisnotthatscary].

You can also find my videos on YouTube [https://www.youtube.com/@justfoura], my posts on X [https://x.com/justfoura], my models and experiments on Hugging Face [https://huggingface.co/JustFoura], and my community on Discord [https://discord.gg/eZDUF5xgYM]. A donation page is coming soon.
