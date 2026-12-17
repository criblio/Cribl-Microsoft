# Release notes

Status: Record - an append-only log of what shipped, newest first. Every entry is true of its own release and is never edited afterwards.

Newest first. One accumulating file rather than the per-version directory used
by the deprecated PowerShell toolkit: this app releases often, and a single file
is harder to forget to update than a directory that has to be remembered.

---

## 1.13.42

Packages 1.13.8 to 1.13.42, the per-PR versions since 1.13.7.

**The Acceptable Use Agreement no longer locks you out (DBT-317).** On a Cribl.Cloud leader the agreement could open with I Accept disabled and nothing to scroll: the app checked only once, on load, whether the text fitted, and the Cribl iframe settles its height after that. The check now runs again whenever the window or the agreement resizes, so a fully visible agreement can always be accepted.

**Azure Native Source Onboarding automates more sources (AZR-98, AZR-99, AZR-36).** The app creates the subscription diagnostic setting that streams the Activity Log to the chosen Event Hub, the tenant diagnostic setting that streams Entra ID sign-in and audit categories, and a Listen rule with a dedicated consumer group for the Cribl Event Hub source. Defender alerts and the Activity Log can be routed to Cribl Lake (AZR-35).

**Remove what onboarding created (AZR-105, AZR-141).** Every object the onboarding screen creates - Cribl sources, the Lake route objects, the diagnostic settings - can be removed, and paused where that applies. A blank recorded rule no longer matches a setting that sends to no Event Hub on removal (DBT-307).

**One onboarding screen (AZR-147, AZR-107, AZR-100).** Tenant Logging Gaps is folded into Azure Native Source Onboarding, which opens with a read-only tenant inventory for Entra ID, Activity Log and Defender for Cloud and has a single source chooser instead of two that could disagree.

**Change requests ask for what Azure needs (AZR-81 to AZR-88, AZR-143).** The requested grants are narrowed and measured - for example Log Analytics Contributor at the workspace rather than the resource group - and the Cribl principal follows one rule. The Data Receiver grant added in 1.13.35 was removed again in 1.13.37.

**More capabilities are measured (CAP-2 to CAP-5, CAP-10, CAP-11).** Policy, identity, incident and Graph capabilities, and Activity Log settings, are probed rather than assumed.

**Data Volume Inventory (MIG-33).** Licence counts on the card face and 30-day totals, billable versus allowance.

**Fixes.** Wiring a source no longer risks replacing a worker group's whole routes table with only the app's routes (DBT-301). Opening a folded section takes one click and folds the open one (DBT-256, DBT-257). Onboard and Batch refuse to run while the options read is unreadable, five more KV calls report a refused read or write instead of swallowing it, and the capture warning reads the filter's boolean structure (DBT-180, DBT-181, DBT-188, DBT-190). The live flow on Cribl.Cloud is measured (AZR-95), and the Blob lane signs in as the Cribl principal (AZR-66).

## 1.13.7

Packages 1.13.1 to 1.13.7, the per-PR versions since 1.13.0 (versions now rise with every merge to main; DBT-299).

**Data Volume Inventory has its own page, with data allowances (MIG-10 to MIG-26).** The workspace inventory moved out of SIEM Migration to Tools > Data Volume Inventory. Every table is tagged with the allowance it falls under - Free, E5 5 MB/user, Defender for Servers P2 500 MB/machine, or Billable - and each grant shows granted, eligible, used and over, with the arithmetic and the query behind every number. Used and over come from the workspace's own `Operation` table, because `Usage.IsBillable` does not subtract these benefits. Granted needs one new optional Graph permission, `LicenseAssignment.Read.All` (SKU and seat counts only). A null or unreadable benefit amount now makes Used a floor rather than a definite 0, and the E5 benefit's published name ("SentinelMicrosoft365") is matched.

**By source view (MIG-27 to MIG-32).** Beside By table, Data Volume Inventory can group volume by who sent it: a product (CommonSecurityLog rows read "Cisco ASA", not the collector's host name), a machine, or a resource, with the collector shown separately and billed versus free per source.

**Multi-tenant Azure (AZR-61 to AZR-65, AZR-92).** Setup accepts several tenant IDs as a comma-separated list and produces one change request per tenant. Each tenant keeps its own session, and a gap dashboard shows what each tenant still lacks. Two connections can no longer write through one token slot: the app checks who owns the slot (tenant and client) before it writes.

**Azure setup asks how connected you are (DBT-246, DBT-248).** Setup opens on one choice: Fully, Partially or Disconnected. Every change request, the az role script and the next action follow it, and Partially Connected never asks for a role you did not tick. Setup and the first-run wizard now fold like Sentinel Integration: one-line summaries, with running and failed sections kept open.

**Azure onboarding live pass (AZR-34, AZR-54 to AZR-58, AZR-60, AZR-67, DBT-249).** Event Hub creation, Entra ID sign-in, the Cribl source safety checks and permission banners were confirmed against a live tenant. Every dropdown is a searchable select with a filter box.

**Field matching (DBT-250 to DBT-253).** The destination table override offers every table in the Azure-Sentinel schema repo again, not four. Dest Field has a filter box. ASim tables re-match properly whatever their case, and PAN-OS TRAFFIC fields such as zones, session id and start time reach their ASim columns instead of `AdditionalFields`.

**Docs.** The DCR template docs state DCE cost correctly.

## 1.13.0

**Sentinel Integration folds what you are not using (DBT-232).** When you work in a section - click or tab into it, press Done - next, or use a footer pill - the other open sections fold to their one-line summary. Pinned sections stay open (the Pin button on each header, remembered for you), as do the section waiting for your action and Deploy while it runs. Scrolling never folds anything. Near the top of the page, sections above the one you are in stay open, so it never jumps under the pointer (DBT-234).

**Less on screen after each step (DBT-228 to DBT-231).** Sample cards carry one line, and the routing caveat for column-order samples is said once below them. The capture checklist is a compact grid with the vendor-documented log types grouped, and the generated filter is behind Edit filter. Gap Analysis shows destination, learned decisions and unused fields on one line; enrichment fields and a satisfied vendor identity are one line each until you edit them. Select Azure Resources keeps creating a resource group or workspace, and the ingestion role, closed until they are needed. Deploy shows its prefilled table, client id and secret as one summary line. Anything that needs your attention, such as a missing required value, opens by itself.

**Select Sentinel Solution waits for a search (DBT-227).** Before you pick a solution the section shows the search box and how many solutions there are, not the whole list. Type to filter, or press Browse all to see every solution.

**One coverage step, and Enable Sentinel Content waits for a load (DBT-226).** Review Analytics Rule Coverage and Review Workbook Coverage are now one step, Review Coverage, with an Analytics rules / Workbooks switch, so Sentinel Integration has eight sections instead of nine. Enable Sentinel Content shows only its Load button until the solution content has been read.

**Configure Cribl asks where events go first (DBT-225).** The Sentinel destination question (new or existing) now opens the section. With an existing destination, Pack wiring is a single line and Select Azure Resources says only that it is not needed, with the detail behind (i). Adding more worker groups, the overwrite check and Rebuild pack only are under More pack options, which opens by itself when one of them needs your attention.

**Sample Data asks how you will supply samples (DBT-224).** Sentinel Integration no longer shows Lake, live capture, paste and upload at once: it asks How will you supply samples? and shows only the chosen method. Paste and Upload are offered even without a Cribl connection. Selecting a solution now shows how many log types it expects, with the full list behind Show the expected log types instead of printed in full.

**Rule Coverage counts a column per log type (DBT-223).** With more than one
log type, a column used to count as covered once any one log type filled it,
so choosing a close match for TRAFFIC cleared the missing-field chip for
THREAT as well, and a THREAT detection reading that column was reported
covered. A column now counts as covered only when every log type whose table
has it fills it. A chip names the log types still missing a field ("ReceivedBytes
- missing in THREAT"), and its close matches are offered per log type, so each
log type gets its own choice. Coverage figures can read lower than before: they
no longer count a column for log types that never carry it.

**SIEM Migration can inventory an existing Sentinel workspace (MIG-1..3).** A
new panel at the foot of the SIEM Migration screen finds the Log Analytics
workspaces the connected identity can see across the tenant, marks which have
Sentinel enabled, and inventories the one you pick. It lists every table with
data in the last 30 complete UTC days, the daily average and billable volume
for each table (from the Usage table), and the sources feeding each table (from
`_BilledSize`, attributed to `_ResourceId`, `Computer` or the CEF device). The
workspace-wide daily average is shown above the table, and the inventory
downloads as CSV. The workspace picker has a filter box that matches name, subscription, resource group and Sentinel state, and switching workspace keeps the shown inventory until the next one is read, saying which workspace it belongs to. It needs Log Analytics Reader on the workspace. A refused read
is reported as a refusal, not as an empty workspace. A table whose source
breakdown fails keeps its volume and says why.

**Ensure Cribl secret no longer overwrites a secret it cannot show it wrote
(DBT-152).** Sentinel Integration's "Ensure Cribl secret" and the Labs
flow-log pack used to replace an existing secret of the same name
(`sentinel_client_secret`, `Azure_vNet_Flowlogs_Secret`) whoever had made it,
and the pack did so on a 400 as well. Now a create that answers 409 is followed
by a read of the secret, and it is updated only when its description carries
this app's `[managed-by:soc-optimizationtoolkit]` stamp. Otherwise it is left
unchanged and the operator is told why. A 400 is reported as an error. Secrets
written by 1.12.9 and earlier carry no stamp, so updating one of those is
refused the first time: delete it in Cribl, or add the stamp to its
description, then run the action again. A refused flow-log pack secret stops
the finish before the commit; the pack itself has already been installed.

**A failed read of the saved deployment options no longer leads to them being
overwritten (DBT-158).** When the app could not read its saved options, it
showed the defaults, and the next Sentinel Integration DCE toggle saved those
defaults over the real options. Sentinel Integration and DCR Automation (single
and batch) now say the saved options could not be read and offer "Retry
reading options". Until a read succeeds, the toggle is read-only and nothing is
saved; the values on screen are the defaults.

**A refused cache or token-status read is no longer reported as something
else (DBT-159).** Repositories shows "Token status unknown" instead of saying no
token is saved when the saved-token status cannot be read. The solution browser
fetches from GitHub when its content cache refuses a read or a write, and shows
a note saying so; it no longer fails the index load with a message that blamed
the GitHub token. Sample intake says when a saved vendor name could not be read.

**A DCE toggle no longer deletes options it does not show, and a failed save is
said (DBT-172, DBT-173).** Each Sentinel Integration DCE toggle used to rewrite
the whole saved options record, dropping any key the app does not manage (older
`_comments`, a section a newer version wrote). It now changes only the one
value. When the save fails, the page says the change was not saved, with the
reason, and the toggle shows the saved value again instead of looking saved.
"Retry reading options" shows "Retrying..." while it runs, and a retry that
fails again says how many reads have failed in a row.

**More refused saves and reads are said (DBT-175).** In Sentinel Integration,
"Use this vendor" shows "Saving..." and turns to "Saved" only once the name is
stored; a refused save is shown with its reason. When a saved column order
cannot be read, saved or removed, one note under sample intake says which, and
what that means for the next sample. SIEM Migration says when a saved analysis
could not be read, rather than showing an empty page as if none was saved.
Repositories offers "Clear token" when it cannot read whether a token is saved.

**An unreadable Content Hub catalog is no longer "not in the catalog" (DBT-176).**
Sentinel Integration's Enable Sentinel Content section used to keep saying
"Load to look up this solution in Content Hub" after a load when the catalog
could not be read. It now says the catalog could not be read, with the reason,
or that no package matches among the packages it read. An empty catalog counts
as unreadable. The solution browser says when it could not read the catalog, so
its deprecation flags come from the repository alone. A parser install whose
check for an existing function of the same name could not run now says so.

**The capture filter warning recognises the form Cribl's events carry
(DBT-169).** In Sentinel Integration's capture from Cribl, a filter written as
`__inputId === "<type>:<id>"` or `__inputId.startsWith("<type>:<id>:")` used to
draw the "may capture from a different source" warning, and a filter naming the
bare input id, which matched nothing when captured, drew none. Now the typed
forms are silent. The bare id gets a warning that the capture will likely be
empty, with the filter to write instead. A `startsWith` prefix that also selects
other sources (`startsWith("syslog:")`) warns that the capture may be a mixture.
A filter written with `__inputId.endsWith(":<id>")`, silent before, now gets
the different-source warning.

**The Dataflow screen marks routes it cannot confirm (DBT-170).** The Live
Workgroup View lists, under "Unconfirmed routes", each flow whose route filter
names its source only by the bare input id, with an (i) saying why and what to
write instead. The flow picker adds the same words. Azure Native Source
Onboarding already used them for the same route.

**Validate words a look-alike object by what it is (DBT-178, DBT-179).** On
Azure Native Source Onboarding, a result found under another name used to read
"which targets the plan's hub" for every check, which was not true for policy
assignments and remediations. Each check now says what it matched on, and how
many others like it were found. The Event Grid subscription check now needs the
plan's storage account. It reports a subscription whose queue or topic is on
another account as different. When Azure does not say which account it uses,
the result reads as could not be read.

## 1.12.9

**An empty worker-group list now says why (DBT-134).** A tester saw a worker
group picker with nothing in it and no explanation. Every picker - Sentinel
Integration (and its multi-group option), DCR Automation's single-table and
batch forms, Pack Maintenance's Deploy target, the Dataflow live views and the
Labs flow-log panel - now shows one of four states: loading; an error with
Retry; "Cribl returned no worker groups this account can see", naming the
likely causes (the Cribl role, or the app's policies awaiting an admin's
re-approval); or "none are Stream worker groups", naming each group Cribl did
return and its type. An empty list no longer reads "No matches", which is what a
filter typo shows. Pack Maintenance always shows its Deploy target, reports a
failed group listing as a worker-group problem rather than "Deployed status
unavailable", and no longer badges a pack "Not deployed" from a read that never
ran. The multi-group option shows an error instead of "Loading worker groups..."
forever. A group now counts as Stream when either its product or its type says
so.

**One more API path to approve.** The app now declares `GET /master/groups/:id`
in its policies, alongside the group list it already read. An admin re-approves
the policies when upgrading.

**The permission audit shows its age (HON-6).** The connection bar now says when
this connection's Azure and Cribl permissions were last checked - "permissions:
checked 4 days ago" - with an (i) and a Re-check permissions button. The age
keeps counting while the page stays open.

**Sentinel Integration reads in one line per section (DBT-125, DBT-126,
DBT-127).** Each step leads with one line; the detail moved behind (i) icons,
and an (i) stays open when clicked. Done folds a finished section to a summary,
and the footer's pills jump back to their section.

**Security.** react-router moves to 7.18.4, which clears a high-severity
advisory in the shipped bundle.

## 1.12.8

**Captures with hyphenated keys now split by their real log type, and some will
regroup (DBT-84).** The capture splitter read `key=value` lines with a key class
that stopped at the first hyphen, so `log-type`, `sub-type` and `src-ip` became
`type`, `type` and `ip`. Keys that truncated to the same name collided and the
last one won: `log-type=TRAFFIC sub-type=end` grouped by the SUBTYPE (`END`),
which one won depended on the order the pairs were written in, and a line such
as `src-ip=.. dst-ip=.. action=..` counted as two pairs instead of three and
sent the whole capture to the single fallback group. Keys are now read whole.
Three hyphenated keys are aliased to a discriminator: `log-type` to `type`
(what it used to truncate to), `sub-type` to `subtype` and `event-type` to
`eventType` (both used to truncate to `type`). Any other hyphenated key that
used to truncate onto a discriminator no longer does, so a capture grouped only
by such a key now lands in the single fallback group - re-capture it.
When a line carries both `type=` and `log-type=`, the exact `type` wins. A
CEF or LEEF header, a `prog:` tag or a `[timestamp]` in front of the first pair
still ends at the `|`, `:` or `]`, so the first extension key is read as itself.

**A pack that keeps a field Cribl cannot address no longer builds (GEN-5).** A
source field kept under its own name - because the destination has a column
spelled the same - was never checked, so a name like `Source IP` or `aws.account`
built cleanly and then read as nothing at runtime. The preview now reports it
and the build is blocked, the same as an unaddressable rename already was. The
same now holds for a field read as the input of a base64 decode. A field that is
only dropped is not checked yet; that waits on a live Cribl measurement. The
build refusal now reads "pipeline validation found N issue(s)", because the
count includes these field-name checks as well as the Cribl YAML loader's.

**Dotted keys regroup too.** A dot cut a key the same way a hyphen did, so
`event.type` used to be read as `type` and split the capture by it. Dotted keys
are now read whole and are NOT treated as `type`, so a capture that was grouped
through a dotted key such as `event.type` comes back as one group (or under a
different discriminator) and should be re-captured like the hyphenated case.

**Re-capture affected samples.** A log type is the tagged-sample store's key, so
a capture that contained colliding hyphenated or dotted keys - one that was
grouped under a subtype, or that came back as one undifferentiated group - or
that was grouped through a dotted key, will split differently now, under new
names. Samples stored under the old names stay
where they are and are not migrated; capture those sources again to get the
corrected groups.

**Rebuild packs to pick up the changes below.** Each one changes what a newly
built pack contains. A pack built and installed before this release keeps its
old output until it is rebuilt and reinstalled.

**VPC Flow packs stamp TimeGenerated from the flow start (GEN-7).** A
recognised VPC Flow v2 pack looked for a timestamp field no event carries, so
Azure stamped every flow with its ingestion time, and `Start` and `End` shipped
as raw epoch-second strings into datetime columns. The pack now carries an Eval
that sets TimeGenerated from the flow start and rewrites `Start` and `End` as
ISO-8601; a non-numeric value such as `-` leaves the field unset. The DCR
transform is unchanged. Flow events from a rebuilt pack will carry a different
TimeGenerated than the same flows did before.

**Syslog packs parse syslog instead of JSON (DBT-116).** A syslog pack's
pipeline, and its fallback reduction pipeline, were generated with a JSON serde,
so every field the sample parser had read (Hostname, Program, Message ...) was
undefined in the installed pipeline. Both now extract RFC 3164 and RFC 5424
with an Eval built from the sample parser's own patterns, including integer
Priority, PID and Version. The route filter for an NDJSON log type now looks
for a token a JSON line actually contains, where it used to look for a
`key=value` token.

**The pack's Sentinel destination id now matches the one Deploy creates
(GEN-18).** For a table name with a hyphen, dot or space, the pack generator
only stripped `_CL`, while Deploy also replaced every non-alphanumeric
character with `_`. A pack for such a table wrote an `outputs.yml` id and route
outputs that Deploy never creates. The pack now uses Deploy's rule, so for
those table names the destination id in `outputs.yml` and in every route output
CHANGES on rebuild - for `My-App_CL`, from `MS-Sentinel-My-App-dest` to
`MS-Sentinel-My_App-dest`.
A routable pack's prerequisite check now expects that one id. The pack and that
check also now apply your Cribl destination prefix and suffix, as Deploy always
did; before, they used the default naming whatever you had set. Table names made
only of letters, digits and underscores, with default prefix and suffix, are
unaffected.

**An undetected sample gets a placeholder route, not a filter that cannot match
(GEN-11).** A sample whose format was not detected was routed as JSON, and the
log type got a filter on a parsed field that no unparsed event at route time
carries; the preview still read valid. Such a log type now gets a placeholder
route, and the preview reports it, offering a `_raw` filter example and saying
which formats reach the route unparsed. Detected JSON and NDJSON routing, and
route conditions set by hand, are unchanged.

**Every built pack ships a README (GEN-14).** App-built packs carried no
`README.md`, so Cribl's Pack Settings showed its own unedited placeholder
template. Each pack now ships one naming the solution, its tables, one row per
log type (table, pipelines, destination, stream) and how the pack is wired; it
carries no DCR id, endpoint, tenant or client id. The Labs flow-log pack ships a
fixed README of its own.

**Unreadable CEF lines are dropped and reported (DBT-109).** A syslog-wrapped
line whose CEF header could not be read (a dangling trailing backslash, or
fewer than seven header fields) used to be kept as an event carrying only its
syslog header, counted in the sample's event total and shipped in the pack's
sample file. It is now
dropped, and the sample shows a parse note counting the lines that were
skipped. Event counts for affected CEF samples go down.

**RULE badges appear as soon as the DCR Gap Analysis runs (DBT-121).** The badges
on the Field Mappings table that mark columns an analytics rule references used
to appear only after a separate click on Analyze in Rule Coverage, so an
operator who ran the gap analysis alone saw none and read the feature as
missing. They now light on every gap analysis, from the solution's rules already
fetched when it was selected. Rules uploaded in Rule Coverage still add to them.
The rules come from GitHub; without a GitHub token the fetch can fail silently
and no badges appear.

**Smaller fixes.**
- AZR-13: the coverage catalog derives its Entra profile options from the
  three profiles the app knows, so a stored SecurityOnly selection is kept
  rather than silently reverted to Standard. No screen reads that catalog yet.
- DBT-118: Repositories no longer shows the Elastic sample section, which
  described a fetch the app stopped doing and spent GitHub calls on a probe;
  the Add Sample Data tip now names capture and Lake query.
- DBT-14: the solution list only holds the mouse wheel while it actually
  scrolls, so a short list no longer stops the page from scrolling.
- DBT-58: the workbook-coverage tip now says that workbooks already deployed
  in your subscription are not analyzed.
- DBT-106: DCR Gap Analysis shows AWS's own hyphenated spelling beside each VPC
  Flow v2 field. Display only - the pipeline still uses the parsed name.
- DBT-122: the DCR Gap Analysis Field Mappings table has an Example Value
  column showing the first value seen for each source field.

---

## 1.12.7

**A pack can now be wired either way, and the routable way says what it needs.**
An app-built pack installed into the worker group and then could not be selected
from the pipeline dropdown on the Cribl Routes page. Diffing against a known-good
pack found exactly two differences - every route carried `output: <destinationId>`
where the good one carries `output: default`, and the pack shipped a
`default/outputs.yml` the good one has no equivalent of.

Which of the two is the gate was established live, and it is not the one that
looked obvious. Setting the pack route's destination to Cribl's own "Send to
Worker Group Routes" - the UI form of `output: default` - did not make the pack
appear. Deleting the destination from the pack did, immediately. So the gate is
the existence of a configured destination object inside the pack, and the route
output is its necessary companion: a route naming a destination the pack no
longer ships would dangle.

Neither shape is right in general, so Pack wiring is a choice rather than a fix.
**Self-contained** ships the destination and its secret, works on install, and
stays out of that dropdown; it is the default and what every pack built before
this was. **Routable** ships no destination and hands every route's events back,
appears in the dropdown, and can be dropped into a flow that already exists.

**Choosing routable now tells you what the worker group must already have.** The
app does create a group-level Sentinel destination - Deploy step 6 does it, with
a collision-and-reuse scan - but that is a separate action from building a pack,
and nothing connected the two. The pack builder cannot create one itself: doing
so needs the DCR immutable id, the ingestion endpoint, and the ingestion client
secret, and that secret is transient because the platform's encrypted KV is
write-only and can never be read back. So the group is read and the prerequisite
reported, naming Deploy as the step that satisfies it, and the build is never
blocked - building before deploying is a legitimate thing to do.

**A capture window longer than 12 seconds no longer reports a failure for a
capture that ran.** The ceiling was the transport's, not the product's: the
platform's fetch bridge applied one short default to every call, so a capture
asked to hold its response open for 600 seconds timed out client-side. The
request now carries its own wait - the window plus headroom - and the ceiling
moves from 12 seconds to the 600 the control already offered.

---

## 1.12.6

**The first-run wizard offers the workspace picker its own copy promised.** The
Connect Azure step said "Azure roles are granted in the Select resources and
grant permissions section below" and then rendered only the credentials form, so
the step ended at Save and connect and the sentence pointed at nothing. That
section is where the deployment-target pickers live, so the wizard gave no way to
name a Log Analytics workspace at all - the four options an operator saw were the
setup-path radios.

1.12.5 ungated those pickers correctly and put them in a component the wizard
never rendered. The wizard now receives that section the same way it already
received the credentials form, so both appear in the step that names them, and
the target can be set while the tenant, client and secret are being entered.

---

## 1.12.5

**The Log Analytics workspace can be chosen, and changed, from Setup.** The
workspace picker was gated on one setup path and the resource-group picker on a
different, mutually exclusive one - so no path ever showed both, and the
lab-new-rg path showed neither. An operator installing into a fresh org saw the
setup-path chooser and no way to name a workspace at all. The discovery call was
gated the same way, so the lists were not hidden, they were never fetched.

Both pickers now sit with the Azure credentials that scope them, on every path,
and both lists load together whenever a subscription is selected. The path now
only decides what the CREATE fields below them offer. Selecting a workspace
still fills the resource group from its ARM id; either can be changed at any
time to repoint the app, and every screen that names a workspace reads the same
value.

The two lists also degrade independently now: a permission that covers resource
groups but not workspaces fills the picker it covers instead of emptying both.
The same fix landed on the Azure Targeting screen, where a denied workspace list
had been taking down the resource-group fallback written for exactly that case -
and where a measured failure was being reported with the wording reserved for a
list nothing had measured.

---

## 1.12.4

**AWS VPC Flow Logs are read, and the pack built from them extracts what the
screen showed.** A user uploaded a 22-line VPC Flow sample and got no events:
the format is whitespace-positional, `SampleFormat` had no positional member, so
detection fell through to `unknown` and nothing parsed - while the app's own
catalog advertised the source as supported. Positional parsing now names the v2
columns when it recognises the shape and numbers them `field1..fieldN` when it
does not, which is the honest answer for a format that keeps its schema outside
the file.

That fix left a second half open, and it is the one that would have cost an
operator the most: `pipeline-conf.ts` had never been taught about positional
either, so the generated pack's extract step ran Cribl's JSON serde over a
whitespace line and extracted nothing. The app showed success at every screen and
handed over a pack that could not reproduce any of it. The pipeline now splits
`_raw` itself and assigns the same names the parser produced - the case where the
app mints the runtime name, so parse and pack agree by construction.

**A Cribl capture of a positional log unwraps to the events, not the envelope.**
Reported with a live capture off an S3 feed: uploading it gave 100 events and 13
fields, and the 13 were `__criblEventType`, `__channel`, `cribl_breaker` and the
rest of the Cribl wrapper, with an empty error list. The capture unwrap exists
and is first-class; it declines when it cannot identify the inner format, and its
detector had no positional branch. Same file now yields the 14 VPC columns. The
app's own capture path shared the detector and is fixed with it.

**Field names are no longer silently truncated, collided, or overwritten.**
`src-ip=1.1.1.1 dst-ip=2.2.2.2` parsed to a single field `ip` - the prefixes
discarded and the two fields collapsed onto one, so one value was lost with no
error. CEF was worse: its extension parser truncated the key AND swallowed the
pairs that followed into the previous value. Both key classes are widened, with
the escape rules, empty values and syslog prefixes each pinned.

**A CEF header written to the spec is read to the spec.** `CEF:0|V\|W|P|...`
escapes the pipe exactly as CEF requires; the parser split on it anyway and every
header field shifted by one, silently, since all seven names were still present.
The parser and the generated pack now share one escape-consuming pattern, so they
cannot disagree.

**Names Cribl cannot address are reported at the sample, and refused at the
build.** A hyphen fails loudly in Cribl; a dot is worse, because `a.b` is a valid
accessor for a nested field, so a rename addressing it silently does nothing and
reports success. The sample screen now names such fields when it reads them, and
pack generation refuses them on a rename - including names containing whitespace,
which the validator's line matcher could not previously see.

**A log type that cannot be routed says so, and says what does work.** Routes are
evaluated before the pipeline extracts, so for CSV, whitespace-positional and
syslog the field names shown in the app do not exist yet at route time. Those log
types were getting filters in which every disjunct was false - a dead route that
previewed clean. They now get a placeholder and an explanation that points at the
raw line instead of sending the operator to collect more samples, which could
never have helped.

**The SIEM migration knowledge base no longer points two vendors at the wrong
solution.** Every `f5_` sourcetype resolved to Cisco ASA, and `zeek_` to Windows
Security Events, with the same confidence as every correct mapping. Solutions
that name no Sentinel folder are now declared rather than offering a pivot that
cannot complete.

**The pivot into Sentinel Integration says that it discards samples.** It reaches
the same branch the Clear button does, and Clear has carried that warning since
1.11; this button was presented as navigation and said nothing.

The solution deep-link chip is gone: it advertised a URL the shipped shell cannot
serve, so an operator who copied it got nothing. The mechanism behind it is
unchanged and still carries the SIEM pivot.

## 1.12.3

**A rebuilt pack no longer inherits the previous build's pipelines.** Building a
pack over one that was already installed took Cribl's "Upgrade a Pack" (`PATCH
/packs/{id}`), and an upgrade MERGES the archive over what is there. Pipeline
directory ids are derived from the operator's log type, so the moment a log type
was renamed between builds the earlier ids were no longer in the archive - and
the merge left them behind with no configuration. In the Cribl UI they appear as
nameless pipelines with 0 functions reading "Missing pipeline configuration".
The trigger is the rename rather than the rebuild: across five app-built packs
in one workspace, the two whose log types changed between builds carried four
and twelve-plus leftovers, while a never-rebuilt pack and two rebuilt ones whose
log types stayed put carried none. Re-deriving log types from a fresh sample set
is exactly what renames them, so the common case hits it - and an operator could
not tell a leftover from a pipeline the build had failed to write.

An overwrite now REPLACES: the existing pack is deleted and reinstalled, so its
old tree goes with it. The documented upgrade is kept for the one case that
needs it - a pack whose pipelines are referenced by routes outside it cannot be
deleted - and that path now says so out loud instead of passing as a clean
overwrite, because it still leaves the earlier pipelines in place. This makes
the code do what the button already promised: "Building will overwrite it
there."

**Verified against the deployed pack, not the preview.** A report that the
`AdditionalExtensions` catch-all was missing from generated pipelines was closed
as not reproduced, after building a pack end to end from live Cribl Lake samples
and reading it back in Cribl: with a non-zero overflow (8 fields for one log
type) every transform pipeline carries an Overflow Collection group whose
`Serialize` writes to `AdditionalExtensions`.

**Correcting the record on 1.12.0: it HAS now run against a real workspace.**
The 1.12.0 entry below ends "What this release has NOT done: run against a real
workspace", which was true when written and has been false since 2026-08-25.
That entry is left as it stands - it is a record of its own release - so the
correction lives here, at the top, because a reader working newest-first was
otherwise still concluding that ADR-0003 shipped unverified.

All eight platform beliefs in `live-verify.test.ts` are settled, against the lab
workspace `main-busy-yonath-kz1bxn7`, Stream group `DatacenterEast`, Lake dataset
`winevt_plwindows`. Rows 1-7 confirmed. Row 8 answered the OTHER way: Cribl
tolerates a filter referencing an undeclared field, so the `typeof` guards in
`capture-filter.ts` are insurance rather than load-bearing. The guards stay -
what was wrong was the module's stated model, not its code.

**The run's yield was defects, not confirmations**, which is the case for having
run it. Four product defects, all silent, the first three each enough on their
own to stop the Lake path: job status was read at the top level when it lives at
`items[0].status` inside the `{items,count}` envelope, so every job reported
"still pending"; no clock was injected into the poll loop, so twenty polls fired
inside about four seconds and only an EMPTY dataset could finish in time;
`data_source` was missing from `DISCRIMINATOR_FIELDS`, so the one
security-shaped dataset reported no log types at all for 789K events already
split by Windows channel; and `GET /search/query` turned out not to be a query
route - it creates a job and returns `{isFinished:false, job:{...}}` - so
preferring it orphaned a job on every Lake query and put a raw platform error
under a success headline. It has been deleted from `queryLakeSamples` and its
grant withdrawn from `policies.yml`.

Plus seven harness defects, four of which had been returning confident wrong
answers rather than failing: row 1 could never have passed, because it read
`__inputId` off the payload strings after the envelope carrying `__inputId` had
been discarded. A green run of a lying harness is worse than a red one, because
nobody investigates it.

---

## 1.12.2

**Cribl Lake is a working sample source.** The Lake query ran but returned
nothing usable; it now runs, enumerates the log types a dataset actually holds,
and sizes them in bytes. Log-type detection was a coin flip - a dataset whose
events carry no discriminator was assigned one at random - and now reports what
it found, including an explicit group for events carrying no `msgid` rather than
silently folding them elsewhere. A single-log-type dataset is offered as such
instead of being described as a mixture of one.

**Positional CSV columns can be named.** A comma-delimited vendor feed arrives
as `field1..fieldN` and nothing said which was which. Columns can now be named
from a bundled vendor order, the naming is visible before it is applied, a
half-named definition stays reopenable rather than being lost, and samples that
arrive by Lake query or capture get the same offer as pasted ones. Four PAN-OS
column orders were transcribed from Palo Alto's published field descriptions -
transcribed, not inferred: a fifth (`AUTH`) was declined because Palo Alto
publishes no such log type and guessing one would mislabel every column after
the first mistake.

**Four live defects, all found by driving the product rather than reading it.**

- A successful commit erased its own summary. The re-seed effect was keyed on a
  value rebuilt from coverage, and committing samples always changes coverage -
  so the panel fell back to "Nothing is added until you confirm" immediately
  after adding something.
- A hand-edited capture filter was recomposed away by the same identity change,
  and to a NARROWER filter than the operator wrote, because the just-committed
  log types came back `provided` and un-ticked themselves.
- The dataflow canvas discarded a node drag and the undo history that would have
  recovered it, whenever the diagram was redrawn for a reason not in its storage
  key - ticking a flow was enough.
- The mapping review would not let a field be kept: with "Drop unneeded fields"
  on, a field moved back to overflow was re-dropped on the next render.

**Azure targeting finishes its own initial load.** It sat on "Checking Azure
permissions..." and "Loading subscriptions..." indefinitely, with no request in
flight and no error. Refresh from Azure appeared to fix it - it only worked
because it changes the loader key. The cause was a claim that outlived the run
that made it: the loader marks a key claimed before awaiting, the cleanup
cancels the run and discards its answer, and the claim stayed behind, so the
next run skipped a fetch nobody was waiting for.

**Workbook parameters are no longer offered as log types.** Sentinel workbooks
parameterise their queries, so `PaloAlto-PAN-OS` recommended `{activities}` and
`{EventClass}` beside TRAFFIC and THREAT - pre-ticked, compiled into a live
capture filter where nothing can match them, and counted in a warning that could
therefore never reach zero.

**Documentation is checked like code.** Nine documents were found asserting
things the repo had already disproved, the worst an unbuilt plan still telling a
future reader to build for a shell deleted six weeks earlier. Every document now
declares whether its instructions bind (`Living` / `Proposed` / `Record` /
`Superseded`), accepted ADRs must name what they invalidate, proposed plans
expire, and `npm run check-docs` fails the build on a live document naming a
deleted path. `docs/board.md` is new: the Kanban index over the backlog.

**Also**: a Zscaler NSS lab (three Lake datasets, three wire formats) and three
more Lake benches, capped at 7-day retention; the acquisition panels report what
a commit actually stored rather than what was requested.

**What this release has NOT done.** It is not installed anywhere: the lab
workspace still runs its own installed build, and packaging does not deploy.
One guard in the Azure targeting fix - that a cancelled run stops working rather
than merely stopping its state writes - is verified only against the live
product and resisted three attempts at a unit pin; it is called out in
`azure-targeting-screen.dom.test.tsx` so a green suite is not mistaken for
cover.

---

## 1.12.1

**Guid columns are no longer dropped, and the data no longer disappears with
them.** Any column typed `guid`/`uniqueidentifier`/`uuid` in Log Analytics was
removed from the DCR stream declaration entirely. Because a Kind:Direct DCR
treats its stream declaration as the input contract, and `transformKql` is a
pass-through of declared columns, the field was discarded at the DCR boundary
and the table column stayed **null forever** - with the DCR deploying
successfully and no error raised.

Guid columns are now declared as `string` and promoted with `toguid()` in the
transform. The gap analysis KQL parser learned `toguid` in the same change,
because without it a phantom field named `toguid` appears in the analysis.

This deliberately breaks the v1 bug-compatibility contract in
`domain/schema-mapping` (RULE 2b) and two `legacy-fixtures.json` fixtures. The
reasoning is recorded in
[ADR 0004](adr/0004-cast-guid-columns.md): the v1 script this was ported from
emitted an illegal `guid` type and got a loud Azure 400, so the port removed the
400 and kept the data loss, silently. Found by following up external PR #26,
open and unreviewed since 2026-06-11, whose author diagnosed it correctly.

Not verified against live Azure - the conclusion rests on documented
Direct-DCR stream semantics plus the absence of any repopulation path.

**Housekeeping** from the 2026-08-24 architecture audit, which came back clean
on layering, core purity, duplicated decisions and test-pin integrity: the dead
`screens/review/` module is deleted (1,232 LOC, no consumer since the Review
route retired), two nav comments that no longer matched the route table are
corrected, eleven provenance paths pointing at the pre-`deprecated/` PowerShell
tree are repaired, and five documents that contradicted the code are reconciled
- including the capability-model plan, which now records that its "every blocked
action falls back to a downloadable artifact" rule is **not actually clickable**.

---

## 1.12.0

**The Browse Samples modal is gone, and the app now says which log types to
bring instead of guessing which file fits.** This is ADR-0003 executed in full,
phases 0 through 5. A minor bump rather than a patch because a whole acquisition
path was replaced, not repaired.

Why the browser went: `scoreFileName` was the entire selection mechanism, and it
scored the FILENAME against vendor-name keywords - it never opened the file. The
one content check only ever rejected, so nothing confirmed a sample fit. The
operator got many files per vendor, most wrong for their solution, with no way to
tell which. A smarter fit check was designed and deliberately rejected: it is
real work to make a browser trustworthy that should not exist, and even a correct
one still hands the operator someone else's data as the starting point for their
own integration.

**What replaced it: `LogTypeRecommendation`, with three tiers of evidence.**

- `detection` - a shipped analytic rule filters on this value. The strongest
  claim available: the solution demonstrably breaks without it.
- `workbook` - a shipped workbook queries it. Real, and weaker; a dashboard panel
  is not a detection. Workbooks were already fetched, but only inside the
  workbooks section's Analyze button, pressed long after samples are chosen. They
  now come from the same content-first mount effect as the rules, which also
  fixed a real inconsistency - the early content requirements saw rules alone and
  under-counted the columns content needs.
- `vendor` - the vendor documents this feed. Says nothing about what the solution
  needs and everything about what exists to be collected, which is exactly the
  decision facing an operator whose solution ships no detections at all.

The tier is on every row and in the lead sentence. Collapsing them would tell an
operator their solution requires data it has never mentioned, so it is pinned. A
list built entirely from vendor docs reads "this solution ships no detections
that name a log type; Zscaler documents ...", never "your solution needs".

The panel and the completeness confirmation below the intake section now read ONE
coverage result, computed once, with a pin asserting they agree.

**The vendor catalog is both halves.** Thirteen hand-curated vendors, each cited
to the vendor's own documentation, plus 157 packs mined from elastic/integrations
(197 KB). Hand packs win the per-value dedupe - the same precedence the mapping
packs already settled. Packs carry `excludeKeywords` because substring matching
cannot express "most specific wins": every Zscaler Private Access solution name
contains "zscaler", so the ZIA pack would have told a ZPA operator to collect a
feed their product does not emit, and "Palo Alto Networks Cortex XDR" contains
"palo alto" and would have been handed the firewall's TRAFFIC and THREAT.
Recommending the wrong product's feeds is worse than recommending nothing, and
both cases are pinned from both directions.

**Two ways to acquire, and upload is still always there.** The panel asks one
question first - query a Cribl Lake dataset, or capture from a live source.
Search is not a third surface: it is HOW a Lake dataset is queried, verified live
by finding the same datasets in both listings. Discovery is lazy, so page load
costs one request and nothing else.

- **Lake query** returns the complete log-type list and per-type volumes. Counts
  and events are two separate reads on purpose.
- **Filtered capture** runs one bounded `POST /system/capture` and splits the
  result by discriminator. It PREVIEWS - nothing is tagged without a click,
  because the sample store is replace-by-logType and a capture is the one intake
  path where the app chose the content rather than the operator.

Two capture traps worth knowing. A capture request has NO source field, so the
source is an `__inputId` clause inside the filter string; deleting that clause
silently widens the capture to every source in the group, and that is the one
edit the warning checks. And the log-type predicate anchors on the SET of
delimiters this app's parsers use rather than on a comma - the operator picks a
source, not a format, so a comma anchor against a pipe-delimited CEF vendor
matches nothing, which reads as "this source does not carry that log type". `/`
is excluded on purpose so a URL path cannot match. The predicates are pinned by
EVALUATING them as JavaScript, not by asserting on their text.

**Volumes rank the recommendation (phase 5).** Lake counts reach the
recommendation, entries and the unreferenced set carry an event count, and both
rank by it. There is no threshold, nothing is flagged, and no headline mentions a
volume: a cutoff correct in one tenant is wrong in the next, and this module
already documents unreferenced log types as "NOT a problem - a vendor emits more
than any one solution detects on". Ranking asserts only what was measured. Two
rules the pins hold: unmeasured renders NOTHING - not 0, not "unknown" - and
volume ranks WITHIN a tier, never across one, so a vendor-documented feed with
890K events stays below a detection-tier log type with three.

**A parsing defect found and fixed along the way.** A syslog-prefixed PAN-OS
upload used to parse to ZERO events: detection called it syslog, and the syslog
parser cannot match a PAN-OS body. Detection now recognises the PAN-OS positional
fingerprint ahead of the syslog check, characterized first across both modes and
every format, because that detector is one every vendor depends on. RFC 5424's
`msgid` is now a discriminator too.

**Removed, with the salvage recorded:** the browse modal, its state module, the
`acquire-samples` usecase, `repo-samples` and the solution map. The splitter
SURVIVED - rehomed to `domain/sample-parsing`, because it is load-bearing for
capture and for mixed uploads and its only caller was on the deleted path.
`consolidateByTableRouting` was deleted as a capability the app never had: both
callers pass two arguments, so its branch had never executed. CEF/LEEF raw-line
preservation turned out to be a live defect on the INTAKE path rather than a
browse-path risk, so it was fixed in `parseSampleContent` and every intake path
benefits - LEEF, syslog, headerless CSV and Cribl captures included.

**What this release has NOT done: run against a real workspace.** Every platform
belief behind the Lake and capture paths is pinned against a fake Cribl client,
which catches our own logic and cannot catch a wrong belief about the platform.
`packages/core/src/testing/live-verify.test.ts` holds those eight beliefs as
runnable rows and skips unless `CRIBL_LIVE_BASE` and `CRIBL_LIVE_TOKEN` are set,
so the normal gate stays hermetic. The case for running it is already on the
record: `__inputId` turned out to be `<type>:<id>` rather than the bare id, so
every capture would have come back empty and been reported as an idle source -
caught by reading the vendored spec, not by any of the sixty-odd green tests over
it.

---

## 1.11.15

**The workspace table list is gone from DCR Gap Analysis; the listing is not.**
Reported 2026-08-18: the section was making the screen busy for no return. It
was built as a picker - list the workspace's tables, choose ONE for the whole
analysis - and when the choice became per log type in 1.11.13 the picking moved
onto the mapping-review cards while the panel kept its filter box, its ~842-row
list and its count line. Nobody selected from any of it.

The fetch stays, because the workspace's table inventory is one fact shared by
every log type - what is per log type is the choice over it - so it remains one
call rather than one per card. It is now a hook with no surface: on success it
renders nothing, and the tables appearing in each Destination selector are the
evidence that it worked.

A failed listing is one line in the mapping review's existing routing-notes
block, naming what the failure cost ("the destination selectors below offer only
this solution's tables and the common natives") with an inline Retry. It is not
re-attempted automatically, so one 403 cannot become a request storm.

**Two overflow fixes ride along.** The triage now NAMES the fields with no
destination equivalent instead of only counting them, and says when the pairing
itself is the suspect - an ASim authentication sample pointed at
CrowdStrikeAlerts left 161 of 161 overflow fields unmappable against 108
columns, where the useful next step is checking the sample, not adding a column.
And the remedy now depends on who owns the table: "add a column" is sound for a
custom `_CL` table and impossible for a Microsoft-managed one, which is exactly
what shipped for those 161 fields.

**Also:** the run button reads "Deploy" in every state rather than renaming
itself to "Deploy everything", and choosing a destination table now asks ARM
whether it exists rather than consulting a listing that may not have loaded -
which had been analysing against the derived schema while the UI promised live
columns from Azure.

---

## 1.11.14

**The live schema is now awaited before the analysis re-runs.** Choosing a
destination table fetched its live columns and re-analysed in the same breath,
so the run could read a catalog the new columns had not reached yet - the
results looked like the new table and were computed against the old schema.
`changeTable` now fetches first and passes the schema into the run it starts.

## 1.11.13

**A destination table is chosen PER LOG TYPE, not per analysis.** A solution
rarely lands in one table - CrowdStrike alone spreads its log types across
several, and each destination is its own DCR with its own schema. The live
schema tier holds a map of every table any log type was pointed at, and
replacement is scoped to the tables in that map; everything else still resolves
through the derived fallback, because pointing one log type at a real table says
nothing about the others.

## 1.11.12

**The gap analysis can be pointed at a table that already exists.** The workspace
table listing feeds every log type's Destination selector, and picking a real
table replaces the derived schema with the live columns from Azure rather than
blending the two - a blend would match neither source, and every verdict computed
against it would describe a table that does not exist. A `table.read` denial
annotates the picker; it never hides or disables it, because Azure's own 403 is
the real gate.

## 1.11.11

**CSV operators are told the truth about route filters.** Both route
discriminators return early for CSV - data rows are positional, so at route time
the event is unparsed and the field name never appears in `_raw` - which means
every CSV log type placeholders by construction. That is correct, and it made
the write-a-filter hint the only routing guidance a CSV vendor's operator ever
got. It was offering `event_type === 'dns'`, a parsed-field test that cannot
work at route time for exactly the reason the discriminators bail. The hint is
now format-aware: CSV gets a `_raw`-based example and a line explaining why a
field test is undefined there.

## 1.11.10

**One definition of "characteristic field", and an honest header.** The two
route discriminators asked the same question - is this field characteristic of
the log type, or of one event? - and gave different answers to the same input,
each with its own inline arithmetic. They now share `fieldPresence`, which
returns three states rather than a boolean so the one place the callers
genuinely differ (`not-in-evidence`) has to be stated rather than drifted into.
The value-discriminator header was also rewritten to describe the guards that
actually run, after two dead ones were removed.

## 1.11.9

**The presence discriminator stops over-fitting on per-event ids.** A field
present in only some of a log type's events yielded a filter that missed the
rest; a per-event id lands there by construction across a large sample.

## 1.11.8

**A route filter's value must NAME its log type.** The governing rule: each
vendor log type can be defined with the contents of the log itself, so the field
that defines a log type carries a value that names it - `action` is "Cautioned"
in CAUTIONED. Measured live on the Zscaler pack, the previous fewest-distinct-
values ranking offered `client_tls_sig_pqc_offers === '1'` for ALLOWED and
`client_tls_keyex_hybrid_offers === '0'` for web-BLOCKED: TLS capability flags,
structurally perfect and semantically meaningless, three of four offers wrong and
one click from being applied. Fewest-distinct-values actively favours binary
incidental flags, because a two-valued flag scores better than a real column.

## 1.11.7

**Both rule-reading paths report the same count.** They disagreed, which meant
one of the two numbers an operator saw was always wrong.

## 1.11.6

**A route filter is written for the rest, and three blocks got their styling.**
Log types with no qualifying discriminator now get a placeholder filter that
matches no event, so the route, pipeline, lookup and sample all survive and start
working the moment an operator writes a filter - rather than a match-all, which
made every later route unreachable because routes are final. A class-name sweep
also found `.link-button` rendering as full chrome and the identity-mismatch
block with no container or row layout.

## 1.11.5

**Route derivation gained the column test.** A discriminator must behave like a
column across the whole corpus: every log type carrying the field is single-valued
on it, and those values are pairwise distinct. The looser "no sibling sends this
value" test let incidental fields through that partitioned three sample events and
would not have survived live traffic.

## 1.11.3

**A pack sample id collision no longer drops every sample.** Two samples that
hashed to the same id left the pack with one.

## 1.11.1

**The identity module reads the fields it owns.** It was reading fields resolved
elsewhere, so a correction applied in one place did not reach the other.

## 1.11.0

**The CEF identity override is surfaced on the analysis card.** The finding used
to exist only in the model. `IdentityBlock` and `IdentityMismatchBlock` now render
inside each mapping-review card, including "Vendor identity does not match this
solution's rules" with its one-click correction - and the override is carried into
the GENERATED PIPELINE by `buildCefIdentityOverrideFn`, placed right after CEF
extraction so the reduction rules see the corrected value. An override that only
changed the analysis would leave deployed data still carrying the wrong vendor.

## 1.10.0

**The inventory standard applies across every lister.** An empty result is only a
zero once the read was verified: an RBAC-filtered `200 []` is byte-identical to a
genuinely empty workspace and would read as one. Every lister now distinguishes
"nothing has been loaded" from "the read completed and found nothing", and only a
measured capability may call the second a fact about the environment.

---

## 1.9.0

**DeviceVendor and DeviceProduct can be changed after they are set.** Reported
2026-08-12. Picking NSSWeblog left a read-only row whose hint pointed at another
section, so correcting a one-click choice meant leaving the card you made it on.
A value the SAMPLE provided could not be corrected at all - a wrong
DeviceProduct in the data was simply unfixable in the app.

Every identity row is now the same editable control in every state: the current
value, a text box, a Replace button, and the vendor's known values as one-click
chips. Only the framing changes - Required while missing. Candidates are still
offered and never auto-picked, because the wrong constant silently breaks
Sentinel's content filters.

Replacing a sample-provided value now says what it costs: the constant
overwrites the per-event value for every event.

**A `startswith` filter is no longer read as a product value.** Zscaler's
connector filters `DeviceProduct startswith "NSS"`, and the app took `NSS` as
the product and auto-seeded it - a value Zscaler never emits (the real ones are
NSSWeblog and NSSFWlog). It satisfied the one connector query it came from and
failed every analytic rule comparing the product with `==`; being seeded, it
also looked settled, so nothing prompted a correction.

Stems are now offered as candidates. A single `==` product is still seeded -
that one names a constant the vendor actually emits.

---

## 1.8.0

**Pipelines now do what the DCR Gap Analysis says.** Reported 2026-08-12 while
testing Zscaler: the analysis promised 133 of 170 fields would land in
`AdditionalExtensions`, and the generated pipeline had no function that put them
there. It happened for every solution, not just Zscaler.

The planner resolves a table's fields through a priority ladder. Only the rung
fed by the field matcher ever supplied a real overflow config; the rung the gap
analysis actually uses hardcoded a DISABLED one. So a field marked `overflow`
fell through the emitter completely - excluded from the renames (correct), then
skipped by the serialize step (gated on enabled) and missed by the cleanup drops
(which only remove `drop`). It reached the DCR under its raw vendor name and was
discarded there.

Silent by construction: nothing errored, the YAML validated, the pack installed,
and the only symptom was fields missing from the table.

Overflow is now enabled by the FIELDS - if any field asks for it, the table's own
catch-all column collects them. That fixes the reviewer-edit path too, which had
the same hole. The field matcher's own config still wins when it is present.

**Dropping stays per-field.** Fields bound for the catch-all are never removed as
a block, so you can send most of them to `AdditionalExtensions` and drop just the
noisy handful. Marking a row `drop` keeps it out of the catch-all AND removes it
from the event; everything else still lands there.

---

## 1.7.1

**Fixes a crash in 1.7.0 that blanked the Sentinel Integration screen.** The
pack-name change read the selected solution from a `useState` initializer, which
runs immediately on first render - before the line that declares it. Every visit
to the screen threw and rendered nothing.

If you installed 1.7.0, upgrade. Nothing else in it was affected, and no data or
configuration is involved.

Typecheck could not see it (the read sits inside a closure, where TypeScript
cannot know when it runs) and 3,498 tests passed, because none of them rendered
that screen - the flagship of the app. There is now a smoke test that mounts it,
verified to fail on exactly this bug.

---

## 1.7.0

**The pack name now includes the solution.** It was prefilled from the Cribl
destination prefix alone, so EVERY solution proposed the same name -
`MS-Sentinel`. Building a second solution therefore landed on the first one's
pack, and the only thing between that and a silent replacement was an operator
reading the overwrite prompt carefully.

The pack's *display* name was already solution-derived ("Gigamon Sentinel",
"Cloudflare Sentinel"), which made the collision harder to spot: two packs
reading as different things, sharing one id.

Now `MS-Sentinel-Gigamon`, `MS-Sentinel-Cloudflare`, and so on. The vendor is
shortened by the same rule the pipeline ids and sample filenames use, so a pack
and its contents never abbreviate a vendor differently, and underscores become
hyphens to match the prefix.

The name also **re-derives when you change solution** - previously the prefill
ran only on first load, so switching solutions silently kept the old name. A
name you have typed yourself is never overwritten.

`naming.ts` had no test file of its own until now, which is how the pack name
came to ignore the solution entirely without a suite noticing.

**Existing packs are untouched.** This changes the proposed default only; a pack
already installed keeps its name until you rebuild with the new one.

---

## 1.6.0

**Packs stopped shipping placeholder Sentinel destinations.** Reported
2026-08-11. A rebuilt pack could carry
`dcr-00000000000000000000000000000000` and `UPDATE-DCE-ENDPOINT` as its
destination - installing cleanly, showing green, and sending nothing anywhere.

The cause: the pack read real DCR values ONLY from the Integrate screen's
in-session deploy outcomes. Those are React state - cleared on every deploy and
gone on reload - so deploying, reloading, and rebuilding produced placeholders
while the real rules sat in Azure the whole time. The "Rebuild pack" button was
the flow that hit it hardest, and its tooltip promised the opposite.

**The pack now asks Azure.** Anything the session does not know is resolved from
the deployed DCRs themselves, matched on the tables a rule actually routes - so
a renamed or hand-created DCR resolves too, which name prediction would have
missed.

**It refuses to guess.** Two rules routing one table is a real situation, and
picking either would bake the wrong endpoint into a pack that installs without
complaint. That resolves to placeholders with both rule names in the reason.
A DCE-based rule (no logs-ingestion endpoint) is reported differently from no
rule at all, because the fixes differ.

**And it is never silent again.** Every table shipping placeholders is named in
the build log with why, and carried into the Deploy summary - a green summary
over a pack that sends nowhere is the worst thing this screen can produce.
`assemblePack` now returns `placeholderTables` so no caller has to re-derive it.

Minor rather than patch: `AssembledPack` gained a field.

---

## 1.5.5

**The permission check now measures everything the change request asks for.**
1.5.3 started asking for Microsoft Sentinel Contributor and RBAC Administrator,
and nothing verified either - so an identity holding neither passed Permission
Verification clean and then failed at content install and at the DCR ingestion
grant, one request at a time.

Three checks added to the existing-workspace path (Sentinel analytic rules,
Sentinel workspace onboarding, and the DCR role grant) and one to the
bring-your-own-lab-RG path.

**They report without blocking.** Deploy readiness is a single boolean, so
adding a check for anything short of essential would have told an operator who
can deploy DCRs perfectly well that they were not ready. Checks are now `core`
or `feature`: only core gates readiness, feature ones are measured and shown.
A scope with everything but the optional grants now reads "all required actions
granted; 1 optional action(s) missing" rather than a flat MISSING, and those
rows render `[optional]` instead of `[missing]`.

A contract test now pins that the two lists agree - the ticket cannot ask for a
role the preflight does not measure without failing the build.

---

## 1.5.4

**Change-request permission blocks wrap properly.** Caught reviewing 1.5.3 in a
live preview: the justification and "if not granted" lines ran to 300-plus
characters unwrapped, so they reflowed to the left margin and destroyed the
block alignment, in a document that hard-wraps everything else. They now wrap at
78 columns with a hanging indent under the value. Resource ids longer than the
wrap width overhang rather than break, since a split id is worse than a long
line.

---

## 1.5.3

**The app-registration change request now asks for every permission the app
needs.** It used to ask only for the registration and a client secret - so an
operator who got exactly what they requested had an app that could
authenticate and do nothing else, then met each missing permission one failed
request at a time, each needing a fresh ticket.

The ticket now carries the full plan, in two sections because they are usually
two different approvers:

- **Microsoft Graph** - `Application.Read.All`, admin-consented on the
  registration. This was documented nowhere an operator would look: the app
  needs it to list service principals so you can pick Cribl's ingestion
  identity by name rather than hunting for its object id. Requested instead of
  the broader `Directory.Read.All`, which also works but reads the whole
  directory.
- **Azure RBAC** - the setup path's roles, plus two that no setup path grants:
  **Microsoft Sentinel Contributor** (content install writes
  `Microsoft.SecurityInsights` resources; Log Analytics Contributor grants read
  but no write there) and **RBAC Administrator**, constrained, for granting
  Cribl's identity Monitoring Metrics Publisher on each deployed DCR.

Every line names the feature that needs it, why, and **what stops working
without it**, marked `[core]` or `[feature]`. An approver who can grant some of
it and not the rest can now see the cost of each refusal instead of guessing -
and a partial grant leaves a working app with fewer features, never a broken
one.

The plan is composed from the existing role model rather than restated, so a
lab path whose Contributor grant already covers Sentinel content is not asked
for both. `1.5.2` shipped the credential form in the wizard's Connect Azure
step, which previously offered the change request and no way to connect.

---

## 1.5.0

Additive. Nothing an operator does changes, and there is no migration.

**DeviceVendor / DeviceProduct override.** These two CEF header fields are what
Sentinel content keys off - rules filter on them by literal string, so a sample
whose vendor does not match what the rules expect deploys cleanly, ingests
cleanly, and never fires a rule. Nothing errors, because nothing is broken.

The toolkit can now derive what a solution's rules expect (from the literals
coverage analysis already extracts), compare it against the sample, and force
the corrected value into the generated pipeline. Wrong CASING is reported
separately from a wrong vendor, because the rule corpus mixes `==` and `=~` and
only one of them cares.

**Workspace table listing.** The tables in the connected Log Analytics workspace
can be listed and a table's live schema fetched - the groundwork for pointing
DCR gap analysis at any existing table.

**Not yet reachable from the UI.** Both arrived as capability this release; the
screens that expose them come next. The pipeline override is live for anything
that sets a value, so a pack built with one carries the corrected vendor.

---

## 1.4.0

**Operating modes are gone. What this app can do is now MEASURED, not chosen.**

### Read this first: every existing install sees the setup wizard once

Upgrading from 1.3.x or earlier lands you in the first-run wizard on the next
load. This is expected and it is not a reset of your configuration.

The old app persisted an operating mode, and a missing mode was also how the app
knew setup had never been completed - one value doing two jobs. Removing modes
meant giving "setup is finished" its own record, and existing installs do not
have one yet. Nothing else is touched: **connections, the GitHub token, the
committed Azure target and the stored client secret all survive.** Click through
the wizard once and the next load goes straight to the app.

Verified on a live workspace before release, not just in tests.

### What changed

**Modes are replaced by a permission audit.** Full / Azure Only / Cribl Only /
Air-Gapped are removed. The app now audits what the connected identity can
actually do - effective Azure RBAC actions plus live Cribl capability probes -
and adapts to the answer.

**The menu tells you what you cannot do; it no longer hides it.** Previously a
mode removed screens from the sidebar. Now every screen is listed, and anything
unavailable carries a short flag and a reason:

| Flag | Meaning |
| --- | --- |
| `no access` | Measured: the identity cannot do this |
| `unchecked` | Not measured yet - run the permission check |
| `not connected` | No Azure/Cribl connection at all |

`unchecked` is deliberately quiet: not having measured is not the same as having
been refused, and the app never renders the first as the second.

**Nothing is disabled.** A screen flagged `no access` still opens, and the action
still runs. The audit informs and offers; Azure's own 403 is the real gate. A
stale or wrong audit costs you an annotation, never the ability to work.

**The permission check moved to the end of the setup wizard** - verify what the
identity can do, then Get Started - and finishing no longer requires choosing a
mode.

**Settings:** the "Operating mode" section is now "Setup". Reconfigure still
works; it reopens the first-run wizard instead of the mode chooser.

### Known gaps

- **Blocked actions do not yet offer their downloadable artifact.** The model
  decides correctly that a blocked action should hand you an ARM template, a
  change request or a `.crbl` to pass to someone with access, but no screen
  renders that offer yet. It is annotation only for now.
- **The audit's age is not shown**, and there is no manual re-check button. The
  audit refreshes on connection switch, scope commit and secret entry.
- **Event Hub Discovery is never flagged.** It reads through Azure Resource
  Graph, which the capability taxonomy does not cover. Rather than mis-report it
  as a workspace or DCR read, it is left unannotated and the screen reports its
  own errors.

### Upgrade notes

Nothing to do beyond clicking through the wizard once. No configuration
migration, no re-entering credentials.

---

## 1.3.0 and earlier

Not documented here; this file starts at 1.4.0.
