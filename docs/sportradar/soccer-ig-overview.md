---
source_url: https://developer.sportradar.com/soccer/docs/soccer-ig-overview
archived_url: https://web.archive.org/web/20261128214818/https://developer.sportradar.com/soccer/docs/soccer-ig-overview
source_type: llms_txt
upstream_version: Soccer v4 / Soccer Extended v4
crawled_at: 2026-12-09T11:47:35.251Z
---
# Overview

Welcome to the Sportradar Soccer API Integration Guide. These pages walk through the practical work of building against the Soccer API: setting up an account, learning the Soccer API basics, studying the match workflows, and tackling in-depth integration scenarios.

The Soccer API provides fixtures, live match updates, lineups, rosters, transfers, seasonal statistics, standings, and tournament structures across a global suite of men's and women's leagues, including top-tier competitions and emerging markets worldwide. The Soccer Extended API builds on it with advanced statistics, XY coordinates for events, and AI-driven content.

  ### Soccer API vs. Soccer Extended API

  All concepts covered in this guide apply to both the Soccer and Soccer Extended API. If a feature or rule applies only to Soccer Extended, we note that explicitly.

  To learn more about the differences between the Soccer API and the Soccer Extended API, see our [**feature comparison guide**](https://developer.sportradar.com/soccer/docs/soccer-api-vs-soccer-extended-api).

Coverage depth varies by competition tier. Before building against a specific competition, confirm what is available for it: see [Data Coverage and Tiers](https://developer.sportradar.com/soccer/docs/soccer-ig-data-coverage-tiers) and the [Coverage Matrix](https://coverage-matrix.sportradar.com/).

> 📘 Note on Coverage Tiers
>
> Most concepts in this integration guide, especially around [**feed timings and data availability**](https://developer.sportradar.com/soccer/docs/soccer-ig-update-frequencies), apply primarily to Tier 1 competitions. For a competition in another tier, confirm its coverage level before you apply them.
>
> To learn more about tiers and coverage levels, visit the **[Data Coverage and Tiers](https://developer.sportradar.com/soccer/docs/soccer-ig-data-coverage-tiers)** page.

<br />

***

## How the Guide Is Organized

  
    Soccer Integration Guide
    Every page, grouped by how you will use it
  
  
    
      Start here
      Overview (you are here)
      <a href="https://developer.sportradar.com/soccer/docs/soccer-ig-api-basics" style={{display: "inline-block", padding: "4px 10px", borderRadius: "999px", border: "1px solid #C5CAE9", background: "#F3F6FA", color: "#1A237E", fontSize: "12.5px", fontWeight: 600, whiteSpace: "nowrap", textDecoration: "none"}}>Soccer API Basics</a>
      <a href="https://developer.sportradar.com/soccer/docs/soccer-ig-fundamentals" style={{display: "inline-block", padding: "4px 10px", borderRadius: "999px", border: "1px solid #C5CAE9", background: "#F3F6FA", color: "#1A237E", fontSize: "12.5px", fontWeight: 600, whiteSpace: "nowrap", textDecoration: "none"}}>Soccer Fundamentals</a>
      <a href="https://developer.sportradar.com/soccer/docs/soccer-api-vs-soccer-extended-api" style={{display: "inline-block", padding: "4px 10px", borderRadius: "999px", border: "1px solid #C5CAE9", background: "#F3F6FA", color: "#1A237E", fontSize: "12.5px", fontWeight: 600, whiteSpace: "nowrap", textDecoration: "none"}}>Soccer API vs. Soccer Extended: Feature Comparison</a>
      <a href="https://developer.sportradar.com/soccer/docs/soccer-ig-data-coverage-tiers" style={{display: "inline-block", padding: "4px 10px", borderRadius: "999px", border: "1px solid #C5CAE9", background: "#F3F6FA", color: "#1A237E", fontSize: "12.5px", fontWeight: 600, whiteSpace: "nowrap", textDecoration: "none"}}>Data Coverage and Tiers</a>
    
    
      Foundations
      <a href="https://developer.sportradar.com/soccer/docs/soccer-ig-match-status-workflow" style={{display: "inline-block", padding: "4px 10px", borderRadius: "999px", border: "1px solid #C5CAE9", background: "#F3F6FA", color: "#1A237E", fontSize: "12.5px", fontWeight: 600, whiteSpace: "nowrap", textDecoration: "none"}}>Match Status Workflow</a>
      <a href="https://developer.sportradar.com/soccer/docs/soccer-ig-id-handling" style={{display: "inline-block", padding: "4px 10px", borderRadius: "999px", border: "1px solid #C5CAE9", background: "#F3F6FA", color: "#1A237E", fontSize: "12.5px", fontWeight: 600, whiteSpace: "nowrap", textDecoration: "none"}}>ID Handling</a>
      <a href="https://developer.sportradar.com/soccer/docs/soccer-ig-update-frequencies" style={{display: "inline-block", padding: "4px 10px", borderRadius: "999px", border: "1px solid #C5CAE9", background: "#F3F6FA", color: "#1A237E", fontSize: "12.5px", fontWeight: 600, whiteSpace: "nowrap", textDecoration: "none"}}>Update Frequencies</a>
      <a href="https://developer.sportradar.com/soccer/docs/soccer-ig-push" style={{display: "inline-block", padding: "4px 10px", borderRadius: "999px", border: "1px solid #C5CAE9", background: "#F3F6FA", color: "#1A237E", fontSize: "12.5px", fontWeight: 600, whiteSpace: "nowrap", textDecoration: "none"}}>Push Feeds</a>
    
    
      Scenarios
      <a href="https://developer.sportradar.com/soccer/docs/soccer-ig-scenarios" style={{display: "inline-block", padding: "4px 10px", borderRadius: "999px", border: "1px solid #C5CAE9", background: "#F3F6FA", color: "#1A237E", fontSize: "12.5px", fontWeight: 600, whiteSpace: "nowrap", textDecoration: "none"}}>Integration Scenarios (start here)</a>
      <a href="https://developer.sportradar.com/soccer/docs/soccer-ig-fixtures" style={{display: "inline-block", padding: "4px 10px", borderRadius: "999px", border: "1px solid #C5CAE9", background: "#F3F6FA", color: "#1A237E", fontSize: "12.5px", fontWeight: 600, whiteSpace: "nowrap", textDecoration: "none"}}>Fixtures (Schedules)</a>
      <a href="https://developer.sportradar.com/soccer/docs/soccer-ig-live-match-retrieval" style={{display: "inline-block", padding: "4px 10px", borderRadius: "999px", border: "1px solid #C5CAE9", background: "#F3F6FA", color: "#1A237E", fontSize: "12.5px", fontWeight: 600, whiteSpace: "nowrap", textDecoration: "none"}}>Live Match Updates</a>
      <a href="https://developer.sportradar.com/soccer/docs/soccer-ig-rosters-lineups-transfers" style={{display: "inline-block", padding: "4px 10px", borderRadius: "999px", border: "1px solid #C5CAE9", background: "#F3F6FA", color: "#1A237E", fontSize: "12.5px", fontWeight: 600, whiteSpace: "nowrap", textDecoration: "none"}}>Rosters, Lineups, and Transfers</a>
      <a href="https://developer.sportradar.com/soccer/docs/soccer-ig-seasonal-stats" style={{display: "inline-block", padding: "4px 10px", borderRadius: "999px", border: "1px solid #C5CAE9", background: "#F3F6FA", color: "#1A237E", fontSize: "12.5px", fontWeight: 600, whiteSpace: "nowrap", textDecoration: "none"}}>Seasonal Statistics</a>
      <a href="https://developer.sportradar.com/soccer/docs/soccer-ig-tracking-standings" style={{display: "inline-block", padding: "4px 10px", borderRadius: "999px", border: "1px solid #C5CAE9", background: "#F3F6FA", color: "#1A237E", fontSize: "12.5px", fontWeight: 600, whiteSpace: "nowrap", textDecoration: "none"}}>Tracking Standings</a>
      <a href="https://developer.sportradar.com/soccer/docs/soccer-ig-tracking-tournaments" style={{display: "inline-block", padding: "4px 10px", borderRadius: "999px", border: "1px solid #C5CAE9", background: "#F3F6FA", color: "#1A237E", fontSize: "12.5px", fontWeight: 600, whiteSpace: "nowrap", textDecoration: "none"}}>Tracking Tournaments</a>
      <a href="https://developer.sportradar.com/soccer/docs/monitoring-data-changes" style={{display: "inline-block", padding: "4px 10px", borderRadius: "999px", border: "1px solid #C5CAE9", background: "#F3F6FA", color: "#1A237E", fontSize: "12.5px", fontWeight: 600, whiteSpace: "nowrap", textDecoration: "none"}}>Monitoring Data Changes</a>
    
    
      Going deeper
      <a href="https://developer.sportradar.com/soccer/docs/soccer-ig-historical-data" style={{display: "inline-block", padding: "4px 10px", borderRadius: "999px", border: "1px solid #C5CAE9", background: "#F3F6FA", color: "#1A237E", fontSize: "12.5px", fontWeight: 600, whiteSpace: "nowrap", textDecoration: "none"}}>Historical Data</a>
      <a href="https://developer.sportradar.com/soccer/docs/soccer-reference-docs" style={{display: "inline-block", padding: "4px 10px", borderRadius: "999px", border: "1px solid #C5CAE9", background: "#F3F6FA", color: "#1A237E", fontSize: "12.5px", fontWeight: 600, whiteSpace: "nowrap", textDecoration: "none"}}>Soccer Reference Docs</a>
    
  
  Scenario pages assume the foundations; each links back to what it relies on.

<br />

***

## Where to Start

* New to Sportradar? Set up a [Sportradar account](https://developer.sportradar.com/soccer/docs/soccer-ig-account-setup) first.
* New to the API? Begin with [Soccer API Basics](https://developer.sportradar.com/soccer/docs/soccer-ig-api-basics) for authentication, URL structure, and the resources available to you. Then read [Soccer Fundamentals](https://developer.sportradar.com/soccer/docs/soccer-ig-fundamentals) for how competitions, seasons, and matches fit together, and [Data Coverage and Tiers](https://developer.sportradar.com/soccer/docs/soccer-ig-data-coverage-tiers) for data availability and coverage information.
* Building a live experience? Follow the [Match Status Workflow](https://developer.sportradar.com/soccer/docs/soccer-ig-match-status-workflow) to see how matches move through their lifecycle, read [Live Match Updates](https://developer.sportradar.com/soccer/docs/soccer-ig-live-match-retrieval) for the live feeds, and check [Update Frequencies](https://developer.sportradar.com/soccer/docs/soccer-ig-update-frequencies) for how often each feed updates.
* Ready for a specific task? Study the common [Integration Scenarios](https://developer.sportradar.com/soccer/docs/soccer-ig-scenarios) for step-by-step workflows.
