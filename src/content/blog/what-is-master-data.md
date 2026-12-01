---
title: "Master data: the nouns your whole business depends on"
date: 2026-12-01
summary: "What master data is, why every system seems to have its own version of the truth, and how to get to one agreed record, with a short animation to show how it works."
draft: true
---

Ask three systems in the same company who a customer is, and you can get three different answers. The CRM says "Jon Smith". Finance has "J. Smith" at a PO box. The loyalty app has "John Smyth" on the wrong side of the street. None of them is lying. They just never agreed.

That's the problem master data management sets out to fix.

## What master data is

Most of the data a business creates is about things happening: an order placed, an invoice paid, a shift worked. That's **transactional data**. It's the verbs.

**Master data** is the nouns those transactions are about. It's the core things a business needs to agree on:

- **Customers**: who they are and how to reach them
- **Products**: what you sell, what it's called, how it's coded
- **Suppliers**: who you buy from and how you pay them
- **Locations**: stores, sites, warehouses and regions
- **People**: employees and the roles they hold

Master data changes slowly, and almost everything else points to it. Every order points to a customer and a product. Every invoice points to a supplier. If the nouns are wrong, every sentence built on them is wrong too.

## How it gets messy

No one sets out to have three versions of a customer. It happens naturally:

- Each system was bought or built at a different time, for a different team.
- Each one has its own form for entering a customer, with its own rules.
- People fix mistakes in the system in front of them, not in every system.
- Mergers, migrations and integrations bring in records that were never matched up.

The result is duplicates, near-duplicates and quiet contradictions. Reports don't add up, because "number of customers" depends on which system you ask. Customers get two copies of the same letter. A product price changes in one place and not another.

## One agreed record

The fix is to bring those copies together, agree on a single version, and share that version back out. That agreed version is often called the **master record** or the "golden record".

![Animation: three systems each hold a different version of the same customer. Their records flow into one master record, which is agreed and then shared back, so every system shows the same customer.](/images/blog/master-data-animation.svg)

There are three steps in the animation above:

1. **Every system keeps its own copy.** The CRM, Finance and the loyalty app each have a slightly different customer.
2. **Bring them together and agree one record.** Matching rules work out that these are the same person, and survivorship rules decide which name and address win. The record gets one ID that every system can use.
3. **Share it back.** Each system now uses the agreed record, so they all say the same thing.

## Ways to set it up

There's no single right architecture, and the right one depends on how much you want to change your existing systems. Broadly, there are three common patterns:

- **Registry.** Leave the data where it is and keep a central index that links the matching records together. It's the lightest touch, and a good place to start.
- **Consolidation.** Copy records into a central hub, clean and match them there, and use the hub for reporting. The source systems don't change.
- **Centralised.** The hub becomes the place where master data is created and edited, and every other system gets its copy from there. It's the most work, and it gives you the most control.

Many organisations start with a registry or consolidation and move towards a centralised model one data domain at a time, often starting with customers or products.

## It's more about people than technology

The tools are the easy part. The harder questions are about people:

- **Who owns each domain?** Someone needs to decide what a "customer" or an "active product" means, and settle arguments when teams disagree.
- **What are the rules?** Which fields are required, what format they take, and which source wins when two disagree.
- **Who looks after it day to day?** Data stewards fix duplicates, review exceptions and keep the rules up to date.

Without clear ownership, a shiny new hub just becomes a fourth system with its own version of the truth.

## If you're getting started

- Pick one domain that hurts the most, often customers or products, rather than trying to fix everything at once.
- Write down what each key field means, in plain language, and get the teams that use it to agree.
- Name an owner for the domain and the people who will look after it day to day.
- Give every record one ID, and use it everywhere.
- Fix the data where it's created, not just in the reports downstream.
- Measure something simple, like the number of duplicates, so you can see it improving.

## Getting the nouns right

Master data isn't glamorous, but it sits underneath almost everything else: reporting, automation, personalisation and, more and more, AI. A model trained on three versions of the same customer will happily give you three different answers.

Get the nouns right, and everything built on them gets a little easier.
