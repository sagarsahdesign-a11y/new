---
id: "CASE 001"
slug: "bank-of-india-transfer-controls"
title: "Why Bank of India paused transfers and new payees"
card_title: "Bank of India: Suspected Credential Compromise"
description: "An independent analysis of potential account takeover risks, transaction security and defensive monitoring strategies."
summary: "A bank suspects that a few customers’ credentials may be compromised. Which actions should it restrict, and what evidence would help a security analyst decide whether a transfer is suspicious?"
category: "BANKING SECURITY"
tags:
  - SIEM
  - Account Takeover
  - Authentication
  - Fraud Detection
author: "Sagar Sah"
type: "Independent incident analysis"
disclosure_date: "2026-12-24"
publication_date: "2026-12-24"
reading_time: "3 min read"
cover_image: "/images/security/case-studies/bank-of-india.jpg"
featured: true
draft: false
---

The detail that caught my attention was the pair of actions Bank of India paused. Adding a beneficiary changes **where money can go**. Making a transfer **moves the money**. Looking at those actions together gave me a starting point for investigating possible account takeover.

## What the bank disclosed

On 24 December 2026, [Bank of India reported an attempted incident](https://nsearchives.nseindia.com/corporate/BANKINDIA2_24122026194751_SKM_36726122414200.pdf) in the transaction flow of its Universal Application. The bank suspected that someone may have obtained login credentials belonging to a few customers.

It temporarily paused fund transfers and new beneficiary registration across three channels covering personal online banking, personal mobile banking and corporate online banking. At the time of the filing, the bank was still assessing the incident. Its preliminary review found no material effect on domestic operations, financial performance or business continuity.

**What remains unknown from this filing:** It does not establish how credentials might have been obtained, whether anyone took over an account or whether a customer lost money. I had no access to the bank’s internal logs. This analysis covers the initial disclosure.

## Why pause both actions?

Restricting new beneficiaries alone would still leave transfers to existing recipients available. Pausing transfers limits immediate movement of funds. Pausing beneficiary registration also limits changes to the recipient list while the team investigates.

That precaution has a cost. A legitimate customer may need to pay a new landlord today. Before recommending a narrower restriction, I’d want to know whether analysts could reliably identify which accounts or sessions were affected across all three channels.

## What I would investigate

I’d start with a question. **Did the same account sign in from an unfamiliar device, add a recipient and then try to pay that recipient?**

The sequence below is a hypothetical example using fictional events. It does not reconstruct the bank’s incident.

| Time | Event | What I would check |
| --- | --- | --- |
| 09:02 | Successful login from a new device | Does the customer have a history of using this device or location? |
| 09:05 | A new beneficiary is added | Which session added the recipient, and how was the change approved? |
| 09:08 | A transfer to that beneficiary is requested | Does the recipient ID match? Is the amount unusual for this account? |

I’d join sign-in, beneficiary and payment logs using account, session and recipient IDs. For an initial lab test, I’d flag the full sequence within ten minutes for analyst review. Ten minutes is a starting point I’d test against normal activity.

**The false positive I’d watch for:** Someone replacing a phone and paying a new landlord could trigger the same alert. I’d check the approval record and the customer’s usual payment patterns before escalating. A rule limited to new devices could also miss suspicious activity from a familiar device.

## How I’d design the approval screen

A customer should be able to answer one question before approving a payment. **Who will receive how much?**

For an unusual payment to a newly added recipient, I’d show the recipient name, masked account number and amount together. I’d give the customer a clear way to cancel and report an unfamiliar request. If the amount or recipient changes, the system should require fresh approval. This follows [OWASP’s transaction authorization guidance](https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html).

## How I’d test the idea in Wazuh

**Status:** Proposed lab using synthetic data. No test results yet.

| Test scenario | Expected behavior of the proposed rule |
| --- | --- |
| Familiar device and an existing payee | No alert |
| Unfamiliar device with no subsequent payment | No alert from this sequence rule |
| Unfamiliar device, new payee and payment to the same payee within ten minutes | Flag for review |
| New payee added, followed by payment to a different existing payee | No match on recipient ID |
| Legitimate customer on a new phone paying a new landlord within ten minutes | Flag for review and record a false positive if cleared |

I’d compare expected and observed alerts, document missed cases and measure the delay between the payment request and the alert. I’d also test different time windows to see how many legitimate payments get flagged.

## What I took away

The most useful detail in this analysis was the recipient ID. Without it, an analyst might connect a newly added beneficiary to a completely unrelated payment. That same detail matters to the customer, who needs to recognize the recipient before approving the transfer.

## Sources

- [Bank of India · Stock exchange disclosure, 24 December 2026](https://nsearchives.nseindia.com/corporate/BANKINDIA2_24122026194751_SKM_36726122414200.pdf): Incident facts and initial assessment.
- [OWASP · Transaction Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html): Guidance for the proposed approval flow.
