# Customer Education Coding Lab: Git-Based Authoring 101

[Open the guide online](https://clea-mahoney.github.io/customer-education-coding-lab/)

Choose what you want to get out of the lab. Any one of these counts: share your own copy of the template, write and revise a lesson using Git, or join the conversation in Slack.

## Where to start

- **If you’re building:** Take [Gladys Bos-Wicaksono’s Get to Know Git](https://learn.meettheowl.com/get-to-know-git) before the lab or alongside it. Start with the introduction and What is Git? before activity 3. Finish the course through its conclusion by activity 7.
- **Your project:** Follow the course to make your own copy of [Gladys’s Owlchemy Lab](https://github.com/gladysboswicaksono/owlchemy-lab). Keep using that copy for the whole project. If you already have one from the course, pick up where you left off.
- **If you’re joining in Slack:** Ask a question, offer a suggestion or encourage a peer. You can start with someone else’s thread.

New lessons unlock weekly.

## Follow along

| Activity | Course checkpoint | Ideas for sharing |
| --- | --- | --- |
| [1. Same template, different lessons](lessons/01-overview.mdx) | Pick a goal | One thing you’re curious about |
| [2. Pick one customer task](lessons/02-pick-your-topic.mdx) | What is Git? | Two openings and why you chose one |
| [3. Make your own copy](lessons/03-set-up.mdx) | Create Your Repository through Local Preview | Your first stuck point |
| [4. Write the first draft](lessons/04-edit-first-lesson.mdx) | Draft Your Lesson | A rough screenshot |
| [5. Try one component](lessons/05-add-components.mdx) | Component examples | Before and after |
| [6. Break it and fix it](lessons/06-break-and-fix.mdx) | Local checks | The clue that helped you fix an error |
| [7. Ask for a second pair of eyes](lessons/07-review-like-a-team.mdx) | Commit and push, then finish the course | One change from a peer’s feedback |
| [8. Share your lesson](lessons/08-publish-and-share.mdx) | After the course. Cloudflare Pages is optional. | A recording or live link |
| [9. Compare the paths we took](lessons/09-reflect-and-compare.mdx) | Revisit a thread | Something that helped you |

## Credit

This site uses an adaptation of Gladys’s template. Her case study, [Building Learning That Scales](https://meettheowl.com/building-learning-that-scales), inspired the peer review activity. Clea Mahoney designed these group activities with AI assistance for customer education practitioners to compare their decisions, mistakes and fixes.

## Maintaining this guide

Give each idea one home. Introduce the course, template and author in Lesson 1. Later activities should link straight to the step people need. Check the header, lesson and footer together for repeated explanations, all-caps labels and redundant instructions before publishing. Use questions about the learner’s work. Never put words in the facilitator’s mouth.

Lesson 1 is open. Set `firstRelease` in `src/main.jsx` to an ISO timestamp for Lesson 2 when the start date is confirmed. Each following lesson opens seven days later.

The guide runs on GitHub Pages. The optional Cloudflare Pages exercise in activity 8 applies to a learner’s own project. This repository’s publishing workflow is specific to this guide.

To preview the guide itself, use Node.js 22.12 or later, run `npm ci` and `npm run dev`, then open the printed address. Run `npm run check` before submitting changes.
