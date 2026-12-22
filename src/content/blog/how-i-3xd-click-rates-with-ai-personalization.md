---
title: "How I 3x’d click rates through personalizing content with AI"
date: 2026-12-22
description: "Use case segmentation kept sending people the wrong template. Here's how an AI workflow matched each signup to the right one, and what that did for clicks."
---

If you aren’t finding creative ways to use AI to personalize your email content, do I have a story that I think can convince you to try.

AI content generation takes a lot of heat right now, and I get it. The way *most* people think about it leads to slop.

But you’re not most people, are you. (Or at least you don’t plan to be)

Add a little ounce of creativity in your flow, and there are some big ways to break through. Time for the story.

## Segmentation as usual

Most companies, when they choose to segment their customers and “personalize the content for them,” usually do it by a variety of different use cases or by title. [Glide](https://www.glideapps.com/) was no different. This has historically been the most scalable way to do it, because we’ve never been able to do it really on an individual level.

On Glide’s marketing site, you will see that there are 8 use cases that show up on the menu:

- Inventory
- Procurement
- Warehouse management
- Portals
- Logistics
- Vendor management
- Project management
- Dashboards

![Glide's product menu listing eight use cases: Inventory, Procurement, Warehouse Management, Portals, Logistics, Vendor Management, Project Management and Dashboards.](/assets/glide-use-case-menu.png)

![Glide's homepage headline, "Build your first app in minutes," above a prompt box that says "Describe what you want to build."](/assets/glide-signup-prompt.png)

When users came in, they would tell us what they wanted to build, and we historically tried to match what they said to one of these 8 use cases. During onboarding, we would encourage users to use a template tied to one of those use cases based on what they told us that they wanted to build. We did it through workflow steps in HubSpot using keywords. Words like “portals” or “events” or “inventory”: if they had those certain words, we would prioritize them based on that and then suggest a relevant template.

## Checking the match

The email was performing fine, with barely sub-2% click rates. With the rise of AI, it felt like better ways were possible, so I checked to see how well we were matching people to their use case. How relevant was the content we were suggesting for people?

As I pulled the actual prompt that users gave us, it strayed away often far enough to make the template irrelevant. This was happening often. They used the word “portal,” and so we gave them the Customer Portal template. But the prompt clearly showed they needed an inventory management app.

This had to improve.

## Reading the whole prompt

I knew AI could help, so I built a workflow that would use a model to analyze the full prompt the user gave us at the signup. It would compare that prompt to a list of the 70+ templates that we had in our template store. The model would identify which one was the most relevant given the app that they were trying to build, and it would make a nuanced choice on which template to send. The email content would change accordingly; the subject line, the banner image, the content body.

**Old Email**

<img src="/assets/glide-old-onboarding-email.png" alt="The old Glide email, headlined &quot;Unsure where to start?&quot;, suggesting the inventory app because it is the most popular template." width="520" height="830" style="max-width: 460px; margin-left: auto; margin-right: auto;" />

**New Email**

<img src="/assets/glide-ai-matched-email.png" alt="The new Glide email, headlined &quot;Want to see an app like your Customer Relationship Tracker?&quot;, suggesting the Company CRM template." width="642" height="763" style="max-width: 460px; margin-left: auto; margin-right: auto;" />

It made a world of difference. We 3x’d the visits to our template store because the content was matched to the mindset of the user.

THAT’s personalization.

<figure>
  <a href="/assets/glide-email-click-rates.png" target="_blank" rel="noopener">
    <img src="/assets/glide-email-click-rates.png" alt="HubSpot email report. The AI-suggested template email: 60,848 delivered, 26.82% open rate, 4.78% click rate, 17.8% click-through rate. The earlier template email: 31,856 delivered, 28.93% open rate, 1.7% click rate, 5.87% click-through rate." width="1649" height="514" />
  </a>
  <figcaption>Click rate: 1.7% on the earlier template email, 4.78% on the AI-suggested one. Select the image to see the full report.</figcaption>
</figure>

## Where this applies

This won’t apply for every touchpoint, unfortunately. We may not have the data to make that kind of personalization. The use cases may not vary as much as in Glide’s case.

But some will apply. And the principle is more important.

If there’s a specific outcome your customer is chasing, the closer that we can craft messaging that speaks the way they are thinking about it, the more engagement we will get. AI personalization flows have made that possible. The bottlenecks are instead creating workflows or getting access to data.

## What email needs in 2027

In order for email to be a differentiated winning channel in 2027, it’s going to have to have this nuanced segmentation. It’s not even segmentation. It’s actual personalization, rather than customization of the email, where each individual gets unique content.

The messaging should reflect the needs that they have, *in the way that they are thinking about it.*
