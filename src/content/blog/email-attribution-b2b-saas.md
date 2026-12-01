---
title: "How B2B SaaS Brands Measure Email Attribution: 6 Approaches, Pros and Cons"
date: 2026-11-30
description: "A deep dive into how brands measure email's impact on revenue and activation: holdouts, conversion goals, multi-touch, product analytics, self-reported attribution and MMM, with the pros and cons of each."
---

I rarely meet marketing leaders that know how to answer this question: How much revenue did email actually drive? I'm usually the one they ask to report "on something."

Harder to do than to say my friend. Especially in B2B and SaaS. There are plenty of numbers to pull, but they all mean different things and inevitably drive you down the attribution rabbit hole nightmare.

And usually, no matter what I seem to present, it never lands… great. There's always another version they want to see. So I went looking for how other brands handle this. Yes, I used Claude to find 29 sources of other brands talking about this: vendor docs, practitioner write-ups, a couple of newsletters and one peer-reviewed study. Then I sorted them by the approach they lean on.

The short version is that the sources that hold up all land in the same place. Attribution reports show you where email shows up in the journey. Only a randomized holdout shows you what email caused, but even then things are short sighted.

A quick heads up before we get into it. Nearly every source here sells the method it recommends. The holdout vendors think holdouts are essential, the attribution vendors think attribution is essential, and the MMM vendor thinks MMM is essential. Their numbers are their claims, so read them that way.

I'll sprinkle in my opinion because I have to report on this every week, and I often get grilled for a new view of the numbers.

## The six approaches at a glance

Six approaches showed up, and each one answers a different question.

1. **Randomized holdouts:** would this have happened without the email? This is the only one that answers whether email caused an incremental lift.
2. **Platform conversion goals:** who converted soon after getting a message?
3. **Multi-touch and CRM attribution:** where does email show up in won deals?
4. **Product-analytics activation:** did recipients reach the activation event? Causal only if you have a control group, (similar to #2)
5. **Self-reported attribution:** what do buyers say brought them in?
6. **MMM and triangulation:** how much does each channel move the total? This one is modeled, and it's a poor fit for email and for most B2B.

Let's get into each of them with a little more detail.

## 1. Randomized holdouts

To make this work, you carve out a random share of the people and make sure they get *no* email. After a set window, you compare both groups on a conversion event, like activation, upgrade or a demo booked. Whatever difference shows up is what email did.

It comes in two flavors. Some teams hold out per campaign or per journey, which is what [Customer.io](https://docs.customer.io/journeys/holdout-test/), [Rejoiner](https://rejoiner.com/resources/measure-true-profitability-email-campaigns-using-holdout-tests) and [YOCTO](https://board.fastcompany.com/fast-company-executive-board/attribution-cant-tell-you-how-your-lifecycle-program-works/91615412/) describe. Others keep a global control group that gets no marketing at all, which is the [Braze](https://www.braze.com/resources/articles/using-global-control-groups-to-measure-the-impact-of-customer-engagement), [Klaviyo](https://www.klaviyo.com/blog/global-holdout-groups) and [Amplitude](https://amplitude.com/en-us/blog/measuring-campaign-impact) approach.

The details vary a lot from source to source:

- **Customer.io:** Its guide to [testing whole journeys](https://customer.io/learn/lifecycle-marketing/ab-testing) suggests a 5 to 10% holdout, and Molly Evola's [metrics piece](https://customer.io/learn/lifecycle-marketing/lifecycle-marketing-metrics-2026) suggests 10 to 20%, with a 7-day window for quick actions and 30 to 90 days for upgrades.
- **Braze:** withhold a random 1 to 15% of users (at least 1,000) from all messaging, reshuffle every 1 to 3 months, and report program-level lift.
- **Klaviyo:** keep a share of profiles out of all marketing for about three months and compare purchase behavior. It's only available at 400,000+ profiles.
- **Rejoiner:** a 10% random control, with revenue per customer compared after about 90 days. If you don't have a built-in feature, you can split on customer ID yourself.
- **YOCTO:** George Kapernaros runs 85/15 holdouts and says to read at least one billing cycle, three if you can.
- **Amplitude:** pipe Intercom campaign tags into Amplitude and compare the recipient funnel against a 10% global holdout. Define the success metric before launch.
- **Hightouch and Statsig:** [Hightouch](https://hightouch.com/es/blog/announcing-performance) compares KPIs across random splits in the warehouse instead of crediting channels. [Statsig](https://docs.statsig.com/guides/customer-io-email-abtest) connects to random cohort branches in Customer.io and runs the stats for you.

The strongest evidence here comes from academia. Navdeep Sahni, Dan Zou and Pradeep Chintagunta ran [70 randomized email experiments](https://pubsonline.informs.org/doi/fpi/10.1287/mnsc.2016.2450) against people who didn't get the email (there's a [working paper](https://www.gsb.stanford.edu/faculty-research/working-papers/effects-targeted-promotions-evidence-field-experiments) and a [Chicago Booth summary](https://www.chicagobooth.edu/review/just-how-effective-are-free-shipping-emails) if you want the short version). Spending went up 37.2%, and *90% of that lift never came through the offer in the email*. People just bought more, and the effect carried on for about a week after the offer ended.

And this is B2C, where purchasing cycles are a fraction of B2B and volume is plentiful. In B2B, sales cycles are much longer and the buyer is an account, not an individual contact, which means the holdout pattern has to take in everyone in the account. Unfortunately, there usually isn't enough volume and the long buying cycle presents too much noise for holdout tests to be reasonable. So if holdout tests are run for B2B, conversion is focused on some activation moment like a form fill and then used directionally toward revenue. That solves for the long sales cycle, but volume is often still lacking for a statsig measurement.

All that said, this is the only peer-reviewed email experiment in the set. And it means even for B2C the click-based attribution would have missed most of what those emails did.

**Pros**

- It's the only method here that separates cause from coincidence.
- It catches lift that never shows up as a click, which Sahni and team put at 90% of the gain.
- Apple's open inflation can't touch it.
- It's already built into tools [like Customer.io](https://docs.customer.io/messaging/send/workflows/holdout-test/).

**Cons**

- It costs you the conversions the held-out group would have made.
- It favors short term sales windows, B2B revenue shows up too late to read inside a reasonable test window.
- It needs volume. Customer.io's own example needs about 3,800 people per group to read a 10% to 12% lift.
- If you randomize by contact, colleagues at the same account can forward or share the email, which muddies the test.
- A short window can fool you. YOCTO describes a cancellation flow that showed 60% fewer cancellations on day one, no difference by day 30, and lower lifetime value.

Everyone who offers holdouts calls them the true measure. Kapernaros puts it well: the number on your attribution dashboard is the most a channel could have earned.

## 2. Platform conversion goals

This is the conversion tracking built into your email platform. When someone converts, the platform gives credit to the last qualifying message or the workflow. In Customer.io the default is 7 days, and a message counts once it's sent or delivered. You can change that to anywhere from 0 to 90 days, and count opens or clicks instead. Evola suggests 7 days for quick actions and 30 to 90 for upgrades.

**Pros**

- It's free and it's already in your ESP.
- You get feedback per campaign, fast.
- It's great for comparing variants against each other.

**Cons**

- It counts people who would have converted anyway, like people who never engaged with the email.
- A long window ends up crediting email for almost everything.

## 3. Multi-touch and CRM attribution

Here, email clicks get logged as touches on a contact or an account, and a model spreads the credit for a deal across all those touches. [HubSpot](https://knowledge.hubspot.com/reports/understand-attribution-reporting) offers nine models for contact creation, deal creation and revenue. [Dreamdata](https://dreamdata.io/recipe/see-if-your-b2b-emails-produce-pipeline-and-revenue) and [HockeyStack](https://hockeystack.com/lab-blog-posts/email-marketing-conversions-and-revenue-in-b2b-saas) work at the account level.

HockeyStack looked at 21.5 million emails across about 152 B2B SaaS companies with position-based attribution. They found email drives only about 1.1 to 1.3% of MQLs, but email MQLs convert 11.3% better. Dreamdata shares an [Ellab story](https://dreamdata.io/success-story/ellab) where email was the only channel present across the whole journey of their closed-won deals, and Ellab went on to quadruple its email output.

If you're early, Emily Kramer at [MKT1](https://newsletter.mkt1.co/p/marketing-analytics) recommends keeping it simple: full-funnel CRM stages, UTMs passed through hidden form fields, first touch, last touch at the qualified stage, and campaign influence. Complex multi-touch models are overkill early on.

**Pros**

- It speaks the language your CFO and sales team already use: pipeline and closed-won.
- Account-level views fit B2B, where a whole buying committee makes the decision.
- It shows email's role late in deals, which is where HockeyStack and Ellab both found it heaviest.

**Cons**

- It's correlation dressed up as credit. Every model is an arbitrary rule. HubSpot's own doc notes that the linear model gives a trade show the same credit as 20 page views.
- HubSpot only counts marketing email clicks, so anyone who reads an email and then acts on it does not fill in the report.
- The most engaged accounts get more email and also close more often, which inflates email's share.
- Vendor case studies tend to report whichever model makes the purchase look good.

### Where UTM and hidden-field form tracking fits

This model tries to solve B2B's fascination with direct response. Someone clicks, fills out the demo form, and the UTM parameters get stored in hidden fields, so you know exactly which email they came from. That feels like direct attribution.

It's click-based last-touch attribution, so it lives here with CRM attribution as context. It proves the path: this email, this click, this form. It doesn't prove the email caused the demo, because some of those people would have booked anyway through another route. It's really useful for comparing emails and CTAs against each other. But again, many B2B companies lack the volume to run these tests.

Plus, we've already seen that 90% of the email lift doesn't come from the direct offer response.

## 4. Product-analytics activation

This is the SaaS version of model number two, just explicitly called out because the conversion is an in product action as opposed to a revenue moment.

[PostHog wrote about their onboarding flow](https://posthog.com/blog/how-we-built-email-onboarding), and the conversion event they judged it on kept moving: first logging in within a week, then enabling billing, then product-specific activation milestones. They didn't use a control group. PostHog's Sara Miteva also [makes the case](https://posthog.com/blog/your-lifecycle-emails-are-wrong) for running behavior-triggered emails right where your product data lives and measuring them against the same events.

[Heap](https://www.productledalliance.com/how-heap-used-behavior-based-onboarding-to-improve-plg-conversion/) synced behavioral cohorts to Marketo and found people who opened their emails were 10% more likely to go from signup to a key action. That compares openers to non-openers, though, so it isn't a holdout. Many email openers are already more engaged in the product, they may have performed that action anyways.

[Appcues](https://www.appcues.com/product-adoption-academy/user-onboarding-101/how-do-i-know-if-onboarding-is-working) looks at activation rate, time to value, cohorts and A/B tests of flows, and warns you to check sample size before you call a winner. Amplitude's version, mentioned above, is the one that adds a holdout funnel.

**Pros**

- It measures what PLG companies actually care about.
- Activation happens fast, so tests can read within weeks.
- When sends are triggered by behavior, the email and the metric share one data source.

**Cons**

- Without a control group, comparing openers to non-openers (like Heap's 10%) tells you who engages, and nothing about what email did.
- Comparing one version of a flow to the last mixes in product changes, seasonality and traffic shifts.
- You have to agree on the activation event before the test, or it drifts.

## 5. Self-reported attribution

This is the free-text "How did you hear about us?" field on a signup or demo form, read alongside your software attribution. [Refine Labs](https://www.refinelabs.com/blog/attribution-mirage) pioneered this idea, and looked at 620 conversions where the software gave search credit for 78% of them. When buyers were asked, 12% said search.

**Pros**

- It catches word of mouth, communities and newsletters that click tracking misses.
- It's cheap.

**Cons**

- People don't remember perfectly, and they lean toward the last thing they saw. [Recast](https://getrecast.com/hdyhau/) warns about this and says relying on the survey alone is as damaging as relying on last touch.
- Buyers almost never name a nurture sequence, so it undercounts lifecycle email.
- Making the field optional loses about 30% of the answers.
- Refine's data comes from one company and an agency with a point of view.

## 6. MMM and triangulation

MMM stands for marketing mix modeling. It's a regression model that looks at spend and sales by channel across weeks or months to estimate what each channel contributed. Triangulation means using MMM, multi-touch attribution and lift tests together, so no single method goes unchallenged. Michael Kaminsky and Mike Taylor [found](https://www.lennysnewsletter.com/p/how-todays-top-consumer-brands-measure) about 20% of 42 consumer brands use all three, and [CaliberMind](https://calibermind.com/articles/mta-vs-mmm-vs-incrementality-why-attribution-media-mix-modeling-and-incrementality-serve-different-roles-in-b2b-marketing/) recommends the same mix for B2B.

The catch for email is how MMM learns. It compares weeks when a channel was big against weeks when it was small. Paid ads give it that: you double a budget, you pause a campaign. Email mostly doesn't. The same nurtures and newsletters go out at about the same volume every week, so there's no high-email week to compare against a low-email week. Sends also tend to rise when demand rises, so cause and effect blur together.

That's why [Recast](https://getrecast.com/email-roi/), which sells MMM, keeps email out of its models entirely. When they tried controlling for sends, it wrecked the estimates for the other channels. Kaminsky goes further and argues [MMM rarely works for B2B at all](https://martechseries.com/mts-insights/guest-authors/why-media-mix-modeling-so-rarely-works-for-b2b/), because the ranges it gives for enterprise B2B are too wide to use.

**Pros**

- It's the right tool for budget questions across paid channels.
- Triangulation keeps any one method from going unchallenged.

**Cons**

- The MMM vendor itself leaves email out because sends vary too little and follow demand.
- CaliberMind says you need about two years of clean data, and that tests need an effect of about 5% or more to show up.
- For enterprise B2B, Kaminsky calls the results unusably wide.
- In practice, the holdout is email's part in triangulation.

## So… there are a lot of limits

So every approach above breaks somewhere.

- **Opens aren't a signal anymore.** Apple clients were about 77% of opens in September 2026, according to Litmus data cited by [CMSWire](https://www.cmswire.com/digital-marketing/did-apple-and-gmail-break-email-measurement-or-just-expose-it/). [Epsilon](https://www.epsilon.com/us/insights/blog/apples-mail-privacy-protection-update-one-year-in-the-books) reported Mail Privacy Protection inflated opens while click rates stayed flat. Any window, goal or model that counts opens is crediting machine activity.
- **Engaged accounts skew everything.** They get more email, click more and close more. HockeyStack found a 47% higher close rate after 8+ emails, and its own author calls that a familiarity effect that isn't proven causation. Only randomization gets rid of it.
- **Buying committees.** Several people at one account make the decision. A contact-level holdout leaks when a held-out person's colleague gets the email, and contact-level attribution misses the decision maker who never clicked.
- **Long sales cycles.** Revenue lands months after a nurture touch, well past a 7 to 90 day window. A test read too early can point the wrong way, like YOCTO's cancellation flow.
- **Clicks and last touch cut both ways.** HubSpot only counts marketing email clicks. Sahni and team found 90% of an email's lift came without the tracked action. So click-based models undercount some effects while last-touch models overcount others.
- **Small samples ruin the model.** Customer.io's math needs about 3,800 people per group to spot a 10% to 12% lift. With a 10% holdout, that's roughly 38,000 eligible people (my arithmetic from their figures). That's more than a lot of Series A companies have in any one program.
- **Results fade.** Kaminsky and Taylor describe a channel that measured 90% incremental and was under 20% four months later. One holdout is a snapshot.
- **Other messages leak in.** Transactional emails, sales follow-ups and in-app prompts still reach the held-out group. Braze and Klaviyo both say you should only let non-marketing messages through, or the lift reads low.

## What do you do? Here's what I do

For many of my clients, holdouts don't make sense. I don't like the volume numbers nor can I wait 6-12 months to determine the impact of my programs. So I combine the principles across all of these methods, and craft a story on how we lead to revenue (this is a work in progress by the way!)

### The principles

- **Always include a direct response number.** I've found that leadership and finance teams *love* this number, whether it's accurate or not. They love the idea of a last touch model where email caused the conversion. It's great for short term programs, but the numbers can struggle if leadership continually pushes messaging strategies that focus on direct conversions.
- **I consider a holdout, but don't always do it.** I'll pull the numbers to see if a randomized holdout is something I'm willing to pursue. The problem is, it answers an unserious question of "What if we didn't email at all?" and no company is thinking about it that way. So the answer to the question doesn't lead to an actionable insight. It answers the question of what would life be like if you didn't exist, but email was going to happen anyways (quality or not).
- **Understand the goal of your campaign.** Each program names its main event (an activation milestone, trial to paid, SQL or opportunity created) OR clearly states how the message is built as a "branding campaign" to build positive affinity with the company.
- **Tell a story, and focus on doing good work.** Every email marketer should be intentional on reaching company objectives, but there's a harsh reality that you'll never get a great answer. So since that's the case, make sure you spend your time doing quality work, intentional work, designed for the outcomes you're hoping for whether or not you can measure them well. At the end of the day, leaders need contributors who proactively do that more than anything.

### When you do measure, keep this in mind

- **An always-on program holdout needs volume.** A random 5 to 10% of eligible accounts or users get no lifecycle marketing email. Don't consider this unless you're north of 50,000 contacts, and honestly could require a lot more.
- **Platform conversion goals must be specific.** Customer.io goals counted on delivered or clicked, with the window matched to a specific revenue or product event: 7 days for in-product actions, trial length plus 7 days for trial conversion. Use them to compare variants for messaging improvements, and understand leadership may poke holes if you claim too much credit.
- **A self-reported field (context).** A free-text "How did you hear about us?" on signup and demo forms, coded monthly, mainly to catch newsletter and brand effects.

### What about long sales cycles?

Braze suggests reshuffling the holdout every 1 to 3 months which is poor advice for B2B. If your sales cycle runs longer than 90 days, an account could sit in the holdout for two months and then start getting email in the middle of a deal. Now it doesn't cleanly belong to either group.

## What I'm still working through

More and more, the sensible measurement choice is a case by case basis. If you're trying to figure out what your email program is really doing, and want someone to give guidance given your business model, [book a call](https://calendly.com/boostmyemail).
