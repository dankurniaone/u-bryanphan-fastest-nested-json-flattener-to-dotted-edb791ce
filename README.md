# Fastest Nested JSON Flattener to Dotted CSV

[![make.fun](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![rank](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/dankurniaone/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![reward](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/dankurniaone/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)

[Bounty page](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)

Node entry for the make.fun bounty. `main.ts` loads `main.mjs`, which reads the
one JSON file in `/input`, flattens nested objects into dotted columns, sorts
the column names with JavaScript's default string order, and writes the CSV
table to `/output`. Arrays stay as compact JSON text, null and missing fields
are empty cells, and a field is quoted only when it holds a comma, a quote, a
line feed, or a carriage return.

The shape came out of timing a few variants on the practice test. A text
scanner and per-row object maps both lost to this one: `JSON.parse`, one
recursive walk that records each row as column-index/cell pairs, then a
fill-and-join pass per row once the header order is known. All five public
examples match the reference output byte for byte.
