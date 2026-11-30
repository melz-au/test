---
title: "Learning in the flow of work: how we built an in-app video library with Canva and Google Text-to-Speech"
date: 2026-11-30
summary: "How a small product design team with no video budget used Canva, Google Text-to-Speech and Intercom to put short how-to videos right where users needed them."
draft: true
---

Training has a shelf life. People sit through a session before go-live, nod along, and by the time they're using the system for real, most of it is gone. Manuals don't help much either, because nobody opens them in the middle of a busy shift.

So we tried something different: short videos, each one showing a single task, available right inside the app at the moment someone needs them.

## Where we started

It was 2022, a few months before the first release of ChatGPT. I'd been following Ray Kurzweil's work for a long time, and I was leading a team with more work than people. I had a hunch that the AI tools already within reach could do more for us than we were asking of them, so I decided to give Google's Text-to-Speech (TTS) service a shot, combined with Canva's video capability.

We needed a way to scale our product quickly across many Quick Service Restaurants (QSRs). Classroom training doesn't scale to that many sites, and every new restaurant brought new people who needed to get going fast.

We also had very little budget. We had a talented but stretched Product Design team, and no professional video producers or learning designers. Whatever we built had to be something designers could make alongside their day jobs, and something we could keep up to date as the product changed.

## Why Canva and Google Text-to-Speech

**Canva** gave us fast, on-brand visuals. Once we had a branded template set up, anyone on the team could drop in a screen recording, add callouts and export a finished video, with no specialist editing skills needed.

**Google Text-to-Speech** gave us narration without recording sessions. Every video had the same consistent voice, and when the product or the script changed, we could re-voice a video in minutes instead of booking someone back into a quiet room with a microphone.

Together, they turned video production from a specialist job into a repeatable workflow.

## How we built it

We kept each video to a single task, and we kept them short. One task, one video, made it easier for users to find what they needed and much easier for us to update a video when one screen changed.

Every video went through the same ten steps:

![The ten-step video production workflow, from drafting the script in Coda to publishing in Intercom](/images/blog/in-app-video-workflow.svg)

1. **Draft the script in Coda.** Coda was both our content drafting tool and our Kanban board, so every video's status was visible in one place.
2. **Review the draft.** Scripts were checked for accuracy before any production work started, which is the cheapest place to catch a mistake.
3. **Generate the narration with the TTS API.** Writing for the ear matters here: short sentences, plain words, and one instruction at a time.
4. **Download the audio.**
5. **Screen record** the task in the product.
6. **Load the audio and video into Canva.**
7. **Apply the branding template**, so every video looked like part of the same library.
8. **Fine-tune the video**, lining up the narration with what's happening on screen and adding callouts where they help.
9. **Export the video.**
10. **Load the content into Intercom and publish.**

Because the narration and the visuals were made separately, we could change one without redoing the other. A wording change meant a new audio file. A UI change meant a new screen recording. Neither meant starting from scratch.

## Embedding the videos in the app

We used Intercom as our in-app help platform. Intercom could use what it knew about the user, including their role and the part of the interface they were working in, to surface content relevant to their workflow. Someone stuck on a particular screen saw help about that screen, not a generic library to search through.

## Change management around it

Using Intercom kept the change management light. It's a well-known pattern in web apps: a help launcher that floats in the bottom right of the screen and can be opened at any time. Users didn't need to learn where help lived, because they already knew.

The videos didn't replace our help articles. They added to them. Some people want to read, some want to watch, and some want both. We also tagged every video with metadata, so future editors could tell which videos would need updating as the product evolved. That turned "keeping videos current" from a guessing game into a checklist.

## Results

Embedding the videos helped unlock the rollout of the product across restaurants, and gave users more than one way to learn: they could read, watch, or do both.

The in-app help feature as a whole reduced call centre volume by around 10%.

## Lessons learned

**What worked**

- Using Coda as both our Kanban board and our drafting tool sped up the workflow significantly. Scripts, reviews and production status all lived in one place.
- Separating narration from visuals made updates cheap.
- A single branded Canva template meant every video looked consistent, no matter who on the team made it.

**What we'd watch for**

- Some of the TTS voices did feel robotic. We tested a range and settled on just a few that sounded the most natural.
- Videos go stale as the product changes. Metadata helps, but someone still has to own the library.

## If you want to try this yourself

- Keep each video to one task, and keep it short.
- Write scripts for the ear, and review them before you record anything.
- Generate narration with TTS so you can re-voice videos quickly when things change.
- Build one branded template and reuse it for every video.
- Put the videos where users already look for help, rather than somewhere new.
- Tag every video with the screens and features it covers, so you know what to update when the product changes.

## Making learning part of the product

Embedding learning resources within the product was a big improvement, and it gave us something we hadn't expected: data. Seeing where users needed help the most told us where to focus our user research, so we could spend our limited time on the parts of the experience that needed it most.

If you're rolling out a product with a small team and no video budget, you don't need a studio. A good template, a synthetic voice and a clear workflow will take you a long way.
