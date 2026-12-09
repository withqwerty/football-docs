---
source_url: https://proud-island-049eed003.2.azurestaticapps.net/
archived_url: https://web.archive.org/web/20261209145916/https://proud-island-049eed003.2.azurestaticapps.net/
source_type: crawled
upstream_version: null
crawled_at: 2026-12-09
---

# TransferRoom Identity Surfaces

## Primary IDs

The public docs use `TR_ID` as the primary TransferRoom identifier on several entity types:

- Players: `TR_ID`
- Head coaches: `TR_ID`
- Teams: `TR_ID`
- Requirements: `TR_ID`

Some endpoint-specific fields use entity-specific names:

- `CompetitionId` or `Id` for competitions.
- `PlayerId` for player references in transfers, pitches, and injury records.
- `HeadCoachID` for the head coach of a team.
- `TeamId`, `FromTeamId`, `ToTeamId`, `PitchedByTeamID`, and similar fields for team references.
- `RequirementID` for linking a pitch to a posted recruitment requirement.

Store IDs with entity namespaces. For example, do not assume that player `TR_ID=123` and team `TR_ID=123` refer to the same object.

## Player identity fields

The player surface includes:

- `TR_ID`
- `Name`
- `BirthDate`
- `Nationality1`
- `Nationality2`
- `ParentTeamId`, `ParentTeam`
- `CurrentTeamId`, `CurrentTeam`
- `TeamHistory`
- `CompetitionId`, `Competition`
- `FirstPosition`, `SecondPosition`
- `PreferredFoot`

For matching players to another provider, use `TR_ID` as the TransferRoom key and combine name, birth date, nationality, current/parent teams, positions, and team history as disambiguation evidence.

## Coach identity fields

The coach surface includes:

- `TR_ID`
- `Name`
- `BirthDate`
- `Nationality1`
- `Nationality2`
- `CurrentTeam`
- `CurrentRole`
- `CareerHistory`
- `PreviousTeam`
- `ContractExpiry`
- `Agency`

Coach identity should be treated separately from player identity even if the person is historically both a former player and a coach.

## Team and competition identity fields

Team fields include:

- `TR_ID`
- `Team`
- `Country`
- `CompetitionId`
- `Competition`
- `CompetitionDivisionLevel`
- `HeadCoachID`

Competition fields include:

- `Id`
- `CompetitionName`
- `Country`
- `DivisionLevel`
- `Teams`

For local mirrors, store a stable competition table before consuming team, transfer, and injury feeds. Several endpoints use `competitionid` as a query parameter.

## Transfer linkage fields

The transfer surface links players and clubs through:

- `PlayerId`
- `Player`
- `FromTeamId`, `FromTeam`
- `ToTeamId`, `ToTeam`
- `Date`
- `TransferType`

Use `PlayerId`, `FromTeamId`, and `ToTeamId` for identity joins. Team and player names should be treated as display or fallback matching fields.

## Pitch and requirement linkage

Pitches can link back to requirements, to the pitched player and to the sender:

- `RequirementID`: the requirement the pitch responds to, if any
- `PlayerId`: the pitched player
- `StaffId`: the pitching staff member
- `PitchedByTeamID`: the pitching team
- `PitchedbyAgencyID`: the pitching agency, if any (note the lower-case `b`)

`HeadCoach` is the name of the pitching club's head coach, not a pitched coach.
If `RequirementID` is null, the pitch was not tied to a posted requirement. Agency
fields are null when a team, not an agency, sent the pitch.

## Injury identity fields

Competition injury records use:

- `TR_ID` for the player
- `Name`
- `TeamId`, `Team`
- `CompetitionId`, `Competition`

Player injury records use:

- `TR_ID`
- `Name`
- `BirthDate`
- `PlayerInjuries`

For injury joins, prefer `TR_ID`/`PlayerId` over names. Injury records include current team context at the time of injury, which can differ from current club context in `/players`.

## Recruitment Intelligence IDs

Recruitment Intelligence (`api.intelligence.transferroom.com`) spells the primary
key `TR_id`, not `TR_ID`, on competitions and players. A player's `TR_id` is the
`playerId` filter and the `PlayerId` field on its `/transfers` endpoint. Team
references are `CurrentSquadId` and `ParentSquadId` on players, and `TR_id`
objects inside the competition `Teams` list. Transfers have their own
`TransferId`.

## Contingency AI and Scout IDs

- Contingency AI: `playerId` ("Unique TransferRoom player ID"), squad IDs
  (`masterSquadId`, `squadId`, `fromSquadId`, `toSquadId`), and its own
  `contractId` and `salaryContractId`. See [contingency-ai.md](contingency-ai.md).
- Scout: `playerId`, or `customPlayerId` for a player the club created that is not
  in the TransferRoom database; `fixtureId` (null for a custom fixture);
  `scoutId` and `scoutEmail`. The docs say to match scouts on `scoutEmail`
  because "two scouts can share a name". See [scout.md](scout.md).

## Cross-provider IDs

Recruitment Intelligence `/players` returns two third-party IDs:

| Field | Meaning |
|---|---|
| `wyscout_id` | The player's Wyscout ID, integer or null. |
| `trmarkt_id` | The player's Transfermarkt ID, integer or null. |

These are the only third-party IDs in the public docs. The `apiprod` endpoints
(Data Partners, Advanced Injury Data, Legacy) do not show them, and no endpoint
shows StatsBomb, Opta or Football Manager IDs. Without Recruitment Intelligence,
treat TransferRoom identity as its own namespace and build cross-provider matches
from names, birth dates, team history, nationality, competition context and
dates. Both fields can be null, so keep the same fallback for players without
them.
