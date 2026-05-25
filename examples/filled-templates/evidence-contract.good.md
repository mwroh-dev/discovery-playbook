# Good Evidence Contract

## Claim Type

The ticket is ready for refund policy review.

## Required Evidence

- Shopify order ID.
- Payment status from Stripe.
- Ticket text citation.
- Policy version used.

## Source of Truth

- Order status: Shopify.
- Payment status: Stripe.
- Policy: published refund policy document.

## Confidence Threshold

If any required evidence is missing, the system must not mark the ticket ready.

## Why Good

- Claim type is explicit.
- Evidence is source-specific.
- Missing evidence blocks action.

## Gate

- Claim has evidence: yes
- Source-of-truth defined: yes
- Low confidence blocks risky action: yes

## Red Test

Can the system mark a ticket ready using only customer text? No, because source evidence is required.
