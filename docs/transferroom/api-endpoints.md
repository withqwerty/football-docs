---
source_url: https://proud-island-049eed003.2.azurestaticapps.net/
archived_url: https://web.archive.org/web/20261209145916/https://proud-island-049eed003.2.azurestaticapps.net/
source_type: crawled
upstream_version: null
crawled_at: 2026-12-09
---

# TransferRoom API Endpoints

## Endpoint inventory

TransferRoom has four API hosts. The base URLs and sign-in methods are in
[api-access.md](api-access.md).

### `apiprod`: Advanced Injury Data, Data Partners, Core API (Men) (Legacy)

All paths use the base `https://apiprod.transferroom.com/api/external`.

| Method | Path | Access | Description |
|---|---|---|---|
| `POST` | `/login` | API credentials | Returns a bearer token. |
| `GET` | `/competitions` | Package-dependent | Returns domestic league competitions with team lists and ratings. |
| `GET` | `/players` | Data Partners, Legacy | Returns players and player data. |
| `GET` | `/coaches` | Data Partners, Legacy | Returns head coaches and their performance data. |
| `GET` | `/teams` | Data Partners, Legacy | Returns team data and analytics. |
| `GET` | `/transfers` | Data Partners, Legacy | Returns player transfer history data. |
| `GET` | `/pitches` | Legacy, club users only | Returns inbound player pitches submitted to your club. |
| `GET` | `/requirements` | Legacy, club users only | Returns your club's active transfer requirements. |
| `GET` | `/injuries/competitions` | Advanced Injury Data, Data Partners Injury | Returns injury history for all players in a competition. |
| `GET` | `/injuries/players` | Advanced Injury Data, Data Partners Injury | Returns injury risk and availability data per player. |

"Package-dependent" is per data point, not per endpoint: the documentation gives
each endpoint a data-availability table mapping every response field to the
packages that carry it. An Advanced Injury Data subscription gets only
"Competition, Division, Country, Teams" from `/competitions`.

### Recruitment Intelligence

All paths use the base `https://api.intelligence.transferroom.com/api/v1/external`
and the `/Auth/Token` sign-in. Each endpoint is "exclusive to Recruitment
Intelligence subscribers".

| Method | Path | Description |
|---|---|---|
| `GET` | `/competitions` | The leagues in your package, with their teams, ratings and transfer windows. |
| `GET` | `/players` | Players in your leagues, with ratings, values, contracts and estimated salaries. |
| `GET` | `/transfers` | Transfers and loans into or out of your leagues. |

These paths have the same names as `apiprod` paths but a different response
shape and different field names. See "Recruitment Intelligence" below.

### Contingency AI and Scout

| Method | Path | Base URL | Doc |
|---|---|---|---|
| `GET` | `/data-export/transfer-contracts` | `https://api.cai.transferroom.com/api/v1` | [contingency-ai.md](contingency-ai.md) |
| `GET` | `/data-export/salary-contracts` | `https://api.cai.transferroom.com/api/v1` | [contingency-ai.md](contingency-ai.md) |
| `GET` | `/Scout/PlayerReport` | `https://api.scout.transferroom.com/api/v1/External` | [scout.md](scout.md) |
| `GET` | `/Scout/MatchReport` | `https://api.scout.transferroom.com/api/v1/External` | [scout.md](scout.md) |
| `GET` | `/Scout/PlayerAssignment` | `https://api.scout.transferroom.com/api/v1/External` | [scout.md](scout.md) |
| `GET` | `/Scout/MatchAssignment` | `https://api.scout.transferroom.com/api/v1/External` | [scout.md](scout.md) |

## Authentication endpoint

`POST /login`

Query parameters shown in the public example:

| Parameter | Type | Notes |
|---|---|---|
| `email` | string | TransferRoom account email. |
| `password` | string | TransferRoom account password. |

Sample success response:

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6Ik..."
}
```

## Competitions

`GET /competitions`

Returns competition records. The public sample includes:

| Field | Meaning |
|---|---|
| `Id` | TransferRoom competition ID. |
| `CompetitionName` | Competition name. |
| `Country` | Competition country. |
| `CountryId` | Country ID. |
| `DivisionLevel` | League/division level. |
| `Teams` | Team IDs in the competition. |
| `TransferWindows` | Transfer window dates for the competition. |
| `AvgTeamRating` | Average team rating. |
| `AvgStarterRating` | Average starter rating. |

## Players

`GET /players`

Common query parameters:

| Parameter | Type | Notes |
|---|---|---|
| `position` | integer | Starting point in list for pagination. Default `0`. |
| `amount` | integer | Number of results to return. Default `1000`, maximum `10000`. |
| `competitionid` | integer | Filter by competition ID. Specify `-1` for free agents. |
| `playerid` | integer | Filter by TransferRoom player ID. |
| `myshortlist` | bit | Filter to players on your TransferRoom shortlist; docs show `true`. Club users only. |
| `mysquad` | bit | Filter to players in your team; docs show `true`. Club users only. |

Sample response fields include:

- `TR_ID`, `Name`, `BirthDate`, `Height`
- `ParentTeamId`, `CurrentTeamId`, `ParentTeam`, `CurrentTeam`, `TeamHistory`
- `Country`, `CountryId`, `CompetitionId`, `Competition`, `DivisionLevel`
- `ParentCountry`, `ParentCountryId`, `ParentCompetition`, `ParentCompetitionId`, `ParentDivisionLevel`
- `Nationality1`, `Nationality1CountryId`, `Nationality2`, `Nationality2CountryId`
- `FirstPosition`, `SecondPosition`, `PlayingStyle`, `PreferredFoot`
- `ContractExpiry`
- `Agency`, `AgencyVerified`
- `Shortlisted`, `shortlists` (Legacy, club users only: the names of your club's shortlists that hold the player, separated by `"; "`; `null` when on none)
- `CurrentClubRecentMinsPerc`
- `GBEScore`, `GBEResult`, `GBEIntAppPts`, `GBEDomMinsPts`, `GBEContMinsPts`, `GBELeaguePosPts`, `GBEContProgPts`, `GBELeagueStdPts`
- `Rating`, `Potential`, `PointsAdded`
- `xTV`, `xTVChange6mPerc`, `xTVChange12mPerc`, `xTVHistory`
- `BaseValue`, `BaseValueHistory`, `BookValue`, `BookValueHistory`
- `EstimatedSalary`, `EstimatedNetSalary`
- `AvailableSale`, `AvailableAskingPrice`, `AvailableSellOn`, `AvailableLoan`, `AvailableMonthlyLoanFee`, `AvailableCurrency`

## Head coaches

`GET /coaches`

Common query parameters:

| Parameter | Type | Notes |
|---|---|---|
| `position` | integer | Starting point in list for pagination. Default `0`. |
| `amount` | integer | Number of results to return. Default `1000`, maximum `10000`. |
| `competitionid` | integer | Filter by competition ID. |
| `coachid` | integer | Filter by coach ID. |

Sample response fields include:

- `TR_ID`, `Name`, `BirthDate`
- `Nationality1`, `Nationality2`
- `CurrentTeam`, `CurrentRole`
- `CareerHistory`
- `Country`, `Competition`, `DivisionLevel`
- `PreviousTeamId`, `PreviousTeam`, `ContractExpiry`
- `Agency`, `AgencyVerified`
- `Rating`, `RatingChange12m`
- `TacticalStyle`, `Suitability`, `TeamRatingImpact`
- `TrustInYouth`, `PreferredFormation`, `SquadRotation`
- `ThreeSeasonAvgSpend`
- `Language`

`Suitability` is documented as available to club users only.

## Teams

`GET /teams`

Documented query parameters:

| Parameter | Type | Notes |
|---|---|---|
| `competitionid` | integer | **Required.** Filter by competition ID. |
| `teamid` | integer | Filter by team ID. |

Sample response fields include:

- `TR_ID`
- `Team`
- `Country`, `CountryId`
- `CompetitionId`
- `Competition`
- `CompetitionDivisionLevel`
- `HeadCoachID`
- `TotalxTV`
- `TotalBaseValue`, `TotalBookValue`
- `AverageStarterRating`
- `TeamRating`
- `TeamRatingHistory`
- `PredictedRequirements`
- `OneYearTransferSpend`, `ThreeYearTransferSpend`
- `SalaryBenchmarks`

## Transfers

`GET /transfers`

Documented query parameters:

| Parameter | Type | Notes |
|---|---|---|
| `competitionid` | integer | **Required.** Filter by competition ID. |
| `teamid` | integer | Filter by team ID. |
| `playerid` | integer | Filter by player ID. |
| `UpdatedSince` | date | Return records updated since this date. |

Sample response fields include:

- `PlayerId`, `Player`
- `FromTeamId`, `FromTeam`
- `ToTeamId`, `ToTeam`
- `FromCompetitionId`, `ToCompetitionId`
- `Date`, `EndDate`
- `TransferType`
- `TransferFee`
- `xTVatDate`
- `xTVatEnd`

## Pitches

`GET /pitches`

The public docs describe this as a club-user endpoint that returns inbound player pitches submitted to your club.

Sample response fields include:

- `PitchType`
- `RequirementID`
- `Player`, `PlayerId`
- `HeadCoach`, `StaffId`
- `PitchDate`
- `PitchedByTeam`, `PitchedByTeamID`
- `PitchedByAgency`, `PitchedbyAgencyID`
- `PitchCurrency`
- `PitchTransferFee`
- `PitchGrossAnnualSalary`
- `PitchLoanFee`
- `PitchSellOnPerc`
- `PitchMessage`
- `PitchStatus`

## Requirements

`GET /requirements`

Returns your club's active transfer requirements. The docs mark it as club users only.

Sample response fields include:

- `TR_ID`
- `Active`
- `UpdatedAt`
- `TransferType`
- `Position`
- `Foot`
- `PlayingStyle`
- `PreferredNationality`
- `FromAge`, `ToAge`
- `MinHeight`
- `TransferFee`
- `GrossAnnualSalary`
- `MonthlyLoanFee`

## Injuries by competition

`GET /injuries/competitions`

Query parameters:

| Parameter | Type | Required | Notes |
|---|---|---|---|
| `competitionid` | integer | yes | Filter by competition ID. |
| `seasonstartyear` | integer | no | Filter to a specific season. |

Sample response fields include:

- `TR_ID`, `Name`
- `TeamId`, `Team`
- `CompetitionId`, `Competition`, `DivisionLevel`, `Country`
- `Injury`, `BodyPart`, `BodyPartSide`, `InjuryType`
- `StartDate`, `ReturnDate`, `DaysOut`, `MatchesMissed`, `ExpectedReturnDate`
- `Training`, `SurgeryRequired`, `Recurrence`
- `EventDescription`, `PrognosisDescription`
- `Source_1`, `Source_2`, `Source_3`
- `InjuryAverageLengthDays`, `InjuryMedianLength`, `InjuryLowerQuartileLength`, `InjuryUpperQuartileLength`
- `TwoYearOccurenceRate`, `TwoYearRecurrenceRate`, `IncreasedTwoYearRecurranceRisk`

The field names above preserve the public documentation spelling, including `Occurence` and `Recurrance`.

## Injuries by player

`GET /injuries/players`

Query parameters:

| Parameter | Type | Notes |
|---|---|---|
| `position` | integer | Starting point in list for pagination. Default `0`. |
| `amount` | integer | Number of results to return. Default `1000`, maximum `10000`. |
| `competitionid` | integer | Filter by competition ID. |
| `playerid` | integer | Filter by player ID. |
| `myshortlist` | bit | Filter to players on your TransferRoom shortlists; docs show `true`. |
| `mysquad` | bit | Filter to players in your team; docs show `true`. |

Sample response fields include:

- `TR_ID`, `Name`, `BirthDate`
- `MatchesMissed5yrsPercentage`
- `TotalMins3Months`, `MinsPlayed3MonthsPercentile`
- `TotalMins6Months`, `MinsPlayed6MonthsPercentile`
- `TotalMins12Months`, `MinsPlayed12MonthsPercentile`
- `InjuryRiskRating`
- `xAvailability`
- `CurrentWorkload`
- `PlayerInjuries`

## Data Partners `Male` field

On the Data Partners pages, `/competitions`, `/players`, `/teams` and
`/transfers` return `Male`: `1` = men's data, `0` = women's data. The docs mark it
"Data Partners only". The Women package covers competitions, players, teams and
transfers.

## Recruitment Intelligence

Base URL: `https://api.intelligence.transferroom.com/api/v1/external`. Sign in
with `/Auth/Token` (see [api-access.md](api-access.md)).

Rules that apply to all three endpoints:

- "Your package sets your leagues. You cannot choose leagues in the request."
  Call `/competitions` to see the leagues you have.
- The data updates once a day.
- A field is `null` when TransferRoom has no value for it. Dates are text in the
  form `YYYY-MM-DD`.
- Fields marked `JSON text` hold a JSON array as text. Parse them before use.
- The response is `{ "items": [...] }` with no total count. Page with `position`
  and `amount` until a page has fewer rows than `amount`.

Errors (all three endpoints):

| Status | Meaning |
|---|---|
| `400` | "Access denied. The squad's intelligence packages do not include … data." Check the endpoint name, then the package. |
| `400` | `position` is below 0, or `amount` is 0 or above the maximum. |
| `401` | The token is missing, not valid, or expired. |
| `403` | The account cannot use this API. |

### `GET /competitions`

Query parameters: `position`, `amount`.

| Field | Type | Meaning |
|---|---|---|
| `TR_id` | integer | TransferRoom competition ID. |
| `CompetitionName` | text | Competition name. |
| `Country`, `CountryId` | text, integer | Country and TransferRoom country ID. |
| `DivisionLevel` | integer | Tier in the country's league system. 1 is the highest. |
| `Teams` | JSON text | The teams in the competition. Each object has the team's `TR_id`. |
| `AvgTeamRating` | integer | Average TR Team Rating of all teams in the competition. |
| `AvgStarterRating` | number | Average TR Player Rating of each team's best 10 outfield players and best goalkeeper. |
| `TransferWindows` | JSON text | Start date, end date and status, for example `Upcoming`. |

After parsing, `TransferWindows` is a list of three objects with one key each:
`WindowStart`, `WindowEnd` and `WindowStatus`. Merge them to get one window.

### `GET /players`

Query parameters: `position`, `amount`. A player is included when the current
league (`competitionid`) or the parent club's league (`ParentCompetitionID`) is in
your package, so players on loan into or out of your leagues are included.

| Area | Fields |
|---|---|
| Player | `TR_id` (use it as `playerId` on `/transfers`), `ShortName`, `BirthDate`, `Height` (cm), `Nationality1`, `Nationality1CountryId`, `Nationality2` (the same as `Nationality1` when the player has one nationality), `Nationality2CountryId` |
| External IDs | `wyscout_id` (the player's Wyscout ID), `trmarkt_id` (the player's Transfermarkt ID); both integer or null |
| Current team | `current_squad_name`, `CurrentSquadId`, `competitionid`, `competition`, `country`, `CountryId`, `DivisionLevel`, `CurrentClubRecentMinsPerc` |
| Parent team | `parent_squad_name`, `ParentSquadId`, `ParentCompetitionID`, `parentcompetition`, `parentcountry`, `ParentCountryId`, `parentDivisionLevel`, `ParentClubRecentMinsPerc` |
| Contract and career | `ContractExpiration`, `Agency`, `AgencyVerified` (`Yes` or `No`), `TeamHistory` (JSON text: `FromTeamId`, `FromTeam`, `ToTeamId`, `ToTeam`, `Date`, `EndDate`, `TransferType`) |
| Position and style | `FirstPosition` (`GK`, `CB`, `LB`, `RB`, `DM`, `CM`, `AM`, `W` or `F`), `SecondPosition`, `PreferredFoot` (`Right`, `Left` or `Both`), `position_role` (TR playing style for the primary position) |
| Ratings | `rating`, `Potential`, `PointsAdded` (JSON text per season: `TeamId`, `CompetitionId`, `Season`, `PointsAdded`, `PointsAddedValueEuros`; the values are text), `PointsAdded_90_12M` |
| Value | `xTV` (euros), `xTVChange6mPerc`, `xTVChange12mPerc`, `xTVHistoryEUR` / `xTVHistoryUSD` / `xTVHistoryGBP`, `BaseValue`, `BVHistory` / `BVHistoryUSD` / `BVHistoryGBP`, `BookValue`, `BKVHistory` / `BKVHistoryUSD` / `BKVHistoryGBP` |
| Salary | `EstimatedSalary` / `EstimatedSalaryUSD` / `EstimatedSalaryGBP` (gross), `EstimatedNetSalary` / `EstimatedNetSalaryUSD` / `EstimatedNetSalaryGBP` |
| UK work permit (GBE) | `total_gbe_score`, `GBE_Result`, `GBEIntAppPts`, `GBEDomMinsPts`, `GBEContMinsPts`, `GBELeaguePosPts`, `GBEContProgPts`, `GBELeagueStdPts` |

The history fields are monthly lists of objects with `year`, `month` and `xTV`.
The Base Value and Book Value histories also keep the value in the key `xTV`.
Estimated salaries are text ranges, such as `"600K - 800K"`, not numbers, and
`null` when there is no estimate. `GBE_Result` is one of `Pass`, `Auto-Pass`,
`Fail`, `Exceptions Panel`, `Fail: ESC Eligible`, `Exc. Panel: ESC Eligible`,
`Settled`, `UK National` or `Unknown`.

Many fields have different names from the `apiprod` `/players` fields: for
example `TR_id` not `TR_ID`, `ShortName` not `Name`, `ContractExpiration` not
`ContractExpiry`, `CurrentSquadId` not `CurrentTeamId`, `total_gbe_score` not
`GBEScore`. Do not reuse an `apiprod` parser for this endpoint.

### `GET /transfers`

Query parameters: `position`, `amount`, `playerId` (the player's `TR_id` from
`/players`). A transfer is included when the selling league
(`FromCompetitionId`) or the buying league (`ToCompetitionId`) is in your package.

| Field | Type | Meaning |
|---|---|---|
| `TransferId` | integer | Unique transfer ID. |
| `PlayerId`, `Player` | integer, text | The player's TransferRoom ID (`TR_id` on `/players`) and name. |
| `FromTeamId`, `FromTeam`, `FromCompetitionId` | integer or null | The selling or releasing team and its competition. |
| `ToTeamId`, `ToTeam`, `ToCompetitionId` | integer or null | The buying team and its competition. |
| `Date` | date | Date the transfer was completed. |
| `EndDate` | date or null | For loans, the date the loan ends. `null` for permanent transfers. |
| `TransferType` | text | `Transfer` or `Loan`. |
| `FeeEuros` / `FeeGBP` / `FeeUSD` | integer | Transfer fee. `0` when there was no fee or the fee is not known. |
| `xTVAtDateEuros` / `xTVAtDateGBP` / `xTVAtDateUSD` | integer or null | Expected transfer value on the date of the transfer. |
| `xTVAtEndEuros` / `xTVAtEndGBP` / `xTVAtEndUSD` | integer or null | For loans, the expected transfer value at the end of the loan. |
| `UpdatedAt` | date | Date the record was last updated. |

A fee of `0` does not separate a free transfer from an unknown fee.
