---
source_url: https://proud-island-049eed003.2.azurestaticapps.net/
archived_url: https://web.archive.org/web/20261209145916/https://proud-island-049eed003.2.azurestaticapps.net/
source_type: curated
upstream_version: null
crawled_at: 2026-12-09
---

# TransferRoom Contingency AI API

## What Contingency AI returns

Contingency AI (CAI) is TransferRoom's product for the clauses in a club's own
transfer and salary contracts. The API returns "transfer contract data uploaded to
the Contingency AI platform" and "salary contract data uploaded to the Contingency
AI platform". It is not market data: each record is a contract that the requesting
club (`masterSquadId`) uploaded.

| Item | Value |
|---|---|
| Base URL | `https://api.cai.transferroom.com/api/v1` |
| Sign in | `POST /Auth/Token`, the same sign-in as Recruitment Intelligence (see [api-access.md](api-access.md)) |
| Access | "exclusive to Contingency AI API Subscribers" |
| Endpoints | `GET /data-export/transfer-contracts`, `GET /data-export/salary-contracts` |
| Response | A JSON object with one `items` array, one entry per contract |
| Paging | `position` (default `0`) and `amount` (default `1000`) |

## Nested values are JSON text

Every fee and bonus category is "returned as a JSON-encoded string, not a nested
object". Decode each one (for example with `json.loads` in Python) before you read
it. On salary contracts, one field goes a level further: for a range condition,
`clubAchievementBonuses.conditions[].value` is itself a JSON-encoded string shaped
like `{"from_value":0.1,"to_value":69.99}`.

A missing field "usually just means that clause type doesn't apply to that
particular contract". All amounts on a contract are in the contract's `currency`.

## Transfer contracts

`GET /data-export/transfer-contracts`

| Query parameter | Type | Meaning |
|---|---|---|
| `contractId` | array[string] | One or more contract IDs. |
| `buyingOrSelling` | string | `buying` or `selling`: contracts where the requesting club is buying or selling. |
| `playerId` | array[integer] | One or more player IDs. |
| `startDateFrom`, `startDateTo` | date-time | Transfers on or after / on or before this date. |
| `position`, `amount` | integer | Paging. |

Top-level fields:

| Field | Meaning |
|---|---|
| `contractId` | Unique ID of the uploaded contract (a UUID in the sample). |
| `masterSquadId`, `squadName` | The requesting club, which uploaded the contract. |
| `uploadedAt`, `uploadedBy` | When the contract was uploaded, and the name of the user who uploaded it. |
| `buyingOrSellingContract` | `buying` or `selling`. |
| `playerId`, `playerName` | TransferRoom player ID and name. |
| `transferDate` | Date of the transfer; can be null, for example pending completion. |
| `transferType` | `permanent` or `loan`. |
| `fromSquadId`, `fromSquadName` | The selling or releasing team. |
| `toSquadId`, `toSquadName` | The buying or acquiring team. |
| `currency` | Currency of all amounts on the contract. |
| `fixedFees` | JSON text: scheduled fixed fee payments. |
| `contingencyFees` | JSON text: an object, null if the contract has no contingency clauses. |
| `otherFees` | JSON text: clauses "not yet natively modelled by Contingency AI". |

`fixedFees[]` entries have `fee_id`, `due_date`, `amount` and `invoice_status`.

`contingencyFees` holds `contingency_fees[]`, one entry per clause:

| Field | Meaning |
|---|---|
| `fee_id`, `amount` | Fee ID and the amount payable if triggered. |
| `max_occurrences`, `triggered_occurrences` | How many times the fee can be triggered, and how many times it has been. |
| `covered_season_start_years` | Seasons the clause applies to; can be empty. |
| `is_calculated_per_season`, `is_recurring` | Whether the fee is assessed per season, and whether it can be triggered more than once. |
| `condition_type` | How the conditions combine: `Single Condition`, `And` or `Or`. |
| `contingency_fee_conditions[]` | The conditions that trigger the fee (below). |
| `triggered_event_details[]` | Filled once the clause is triggered: `clause_condition`, `event`, `triggered_at`, `invoice_status`. |

Each condition has `type`, `trigger_value`, `competitions` (id, name; all
competitions if empty), `squads` (id, name), `likelihoods` and
`purchase_option_conditions`. Condition `type` examples from the docs:
`sell_on`, `minutes_played_percentage`, `scored_goals`, `goals_and_assists`,
`starts_or_appearances`, `club_appearances_percentage`,
`international_starts_or_appearances`, `qualified_to_continental_competition`,
`progressed_in_cup_competitions`, `league_finish_position_xth`, `got_promoted`,
`avoided_relegation`, `purchase_option`.

`likelihoods` is TransferRoom's trigger projection:

| Field | Meaning |
|---|---|
| `current_value` | Progress toward the trigger, for example `"38/50"`. |
| `n30`, `n60`, `n90` | Projected likelihood of triggering in the next 30, 60 or 90 days, for example `"Likely"`. Each is present only when it can be calculated for the condition. |
| `updated_at` | When the projection was last calculated. |

`purchase_option_conditions` is filled only for `purchase_option` conditions:
`start_date`, `end_date` and `or_conditions[]` (competitions, squads, type, value).

`contingency_fee_groups[]` appears only when fees are capped as a group: `n_fees`,
`fee_ids`, `minimum_total_amount`, `maximum_total_amount`.

`otherFees[]` entries have `fee_id`, `description` (free text "taken directly
from the contract"), `value_text` (a short label), `amount`, `triggered_at` and
`invoice_status`.

## Salary contracts

`GET /data-export/salary-contracts`

| Query parameter | Type | Meaning |
|---|---|---|
| `salaryContractId` | array[string] | One or more salary contract IDs. |
| `playerId` | array[integer] | One or more player IDs. |
| `startDateFrom`, `startDateTo` | date-time | Contracts starting on or after / on or before this date. |
| `endDateFrom`, `endDateTo` | date-time | Contracts ending on or after / on or before this date. |
| `squadId` | integer | The squad the player is contracted to. |
| `position`, `amount` | integer | Paging. |

Top-level fields: `masterSquadId`, `squadName`, `salaryContractId`, `squadId`
(the squad the player is contracted to), `playerId`, `playerName`,
`contractStartDate`, `contractEndDate`, `currency`, `uploadedBy`, `uploadedAt`,
and one JSON-text field per clause category:

| Category | Contents |
|---|---|
| `baseSalaries` | `covered_season_start_years`, `competitions` (empty if general), `amount` (gross per accrual period), `monthly_schedule` (`first_accrual_month` 1–12, `repeats_on` `SpecificDay` / `SpecificWorkingDay` / `LastCalendarDay` / `LastWorkingDay`, `day_index`) |
| `fixedPayments` | One-off scheduled payments, "also known as a loyalty bonus": `amount`, `require_registration_on_qualifying_date`, `schedule[]` (`payment_date`, `qualifying_date`) |
| `milestoneAppearancesBonuses` | `covered_season_start_years`, `squads`, `competitions`, `accumulate_payments`, `with_prorata`, `milestone_payments[]` (`appearances`, `amount`), `triggered_events[]` |
| `recurringAppearanceBonuses` | Per-match bonuses: scope fields, `competition_round_requirements`, `contingency_fees[].payout` (`amount`, `match_outcome`, `appearance_bucket` `starting` / `substitute` / `unused`), `triggered_events[]` |
| `goalContributionBonuses` | Scope fields, `contribution_per_goal`, `contribution_per_assist`, `include_penalty_goals`, `goal_contribution_milestones[]` (`contributions`, `amount`), `triggered_events[]` |
| `cleanSheetBonuses` | Scope fields, `accumulate_payments`, `clean_sheet_milestones[]` (`clean_sheets`, `amount`), `triggered_events[]` |
| `clubAchievementBonuses` | `amount`, `condition_type` (`And`, `Or` or `Condition`), `payment_date` (`{ Day, Month }`), `conditions[]` (scope, `type`, `value`), `triggered_events[]` |
| `salaryAdjustments` | `adjustment_amount`, `effective_date` |
| `salaryReviews` | Conditional salary increases: `adjustment_amount`, scope fields, `conditions[]` (`type`, `value`), `triggered_events`, `max_occurrences` (omitted when unlimited), `notes` |
| `contractExtensions` | `terms`, `new_contract_end_date`, `option_expiry_date`, `conditions[]` (empty when the extension is at the club's discretion; includes `likelihoods`), `triggered_events[]` |
| `agencyFees` | `agency_name`, `amount`, `amount_type` (`total` or `percent`), `qualifying_date` (can list more than one instalment), `require_registration_on_qualifying_date` |
| `otherFees` | `description`, `amount`, `triggered_at` |

"Scope fields" are `covered_season_start_years`, `squads` (id, name),
`competitions` (id, name) and `competition_round_requirements`
(`competition_id`, `competition_stages` with `round_name`). `triggered_events[]`
entries have `date_triggered` and `trigger_match`.

Condition `type` values named on the salary page:

- `clubAchievementBonuses`: `club_appearances_percentage`,
  `qualified_to_continental_competition`, `minutes_played_percentage`,
  `league_finish_position_xth`, `league_finish_position_xth_or_higher`,
  `progressed_in_cup_competitions`, `got_promoted`, `avoided_relegation` (given as
  examples).
- `salaryReviews`: `starts_or_appearances`, `club_appearances_percentage`,
  `minutes_played_percentage`, `got_promoted`, `contract_extension_exercised`.
- `contractExtensions`: `starts_or_appearances`, `club_appearances_percentage`,
  `progressed_in_cup_competitions`, `avoided_relegation`.

The docs say the salary page's top-level field names "follow the same camelCase
convention confirmed on CAI - Transfers" and are "worth a quick sanity check
against a live pull". Check them against your own response before you build on
them.

## Identity

The docs describe `playerId` as the "Unique TransferRoom player ID", the same
description that the other TransferRoom APIs use for their player IDs.
`masterSquadId` is the ID of the requesting club; `squadId`, `fromSquadId` and
`toSquadId` are squad IDs. Competitions and squads inside conditions are
`{id, name}` pairs. `contractId` and `salaryContractId` are Contingency AI IDs.
