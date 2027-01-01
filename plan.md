# Torn City Arson Guide

## Project goal

Help Torn City players choose which in-game Arson crimes to attempt. Players should be able to compare cash rewards across crime variants and find completion routes that use the fewest item actions and therefore the least nerve.

## How turns and nerve work

- A set number of Arson crimes spawn each day. Players can skip any of them.
- Selecting and initiating a crime costs 3 nerve.
- Each item use takes one turn and costs 5 nerve. This includes using gasoline, igniting a lighter, and using an item such as a blanket to extinguish the fire.
- Once the crime meets its objective, claiming the cash reward costs 2 additional nerve.
- Nerve spent through the item actions is `3 + (5 × item-use turns)`. Total nerve for a successful run with the reward claimed is `3 + (5 × item-use turns) + 2`. A route with three item-use turns costs 18 nerve before claiming and 20 nerve including the claim. Every item-use turn saved also saves 5 nerve.

## What exists today

- `index.html` contains the guide, including a walkthrough, building directory, crime types, items, and tips.
- `data.js` defines the building catalog and the fields for recording each crime variant. Some buildings have no recorded variants yet.
- `script.js` implements building search, category and data-status filters, and building details.
- `index.html` links to `style.css`, which is missing from the workspace.

## What I want to build

- **Compare cash rewards.** Show the recorded cash payout or payout range for each building and crime variant so players can identify higher-paying options. Mark gaps in the data so players know where a comparison is incomplete.
- **Find efficient ways to complete a crime.** Record successful sequences of in-game item actions and the items they require. For each variant, show the recorded route with the fewest item-use turns and calculate its total nerve cost, including initiation and claiming the reward.

## Proposed first milestone

1. Pick a small set of existing crime variants and record their payouts, objectives, and successful completion routes.
2. Add a payout comparison across the recorded variants, with each result linked to its building and crime details.
3. Show the actions, required items, item-use turns, and total nerve through reward claim for each recommended route. Update the recommendation when a successful route uses fewer turns.

## Open questions

- Where will payout and completion data come from, and how many observations should support a published result?
- Should payout comparisons also show cash per nerve or deduct the cost of consumed items?
