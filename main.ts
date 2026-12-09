// first-1000-playbook: emits a seven-day plan for a newcomer's first
// $1,000 with an AI agent. The agent does the prospecting, demo building,
// outreach and delivery; local trades pay for booking pages they have
// already seen working with their own name on them.
import { mkdirSync, writeFileSync } from "node:fs";

const PLAN = [
  "Day 1: pick one trade (plumbers, salons, dentists). Agent finds 200 firms rated 4+ stars with no online booking, clones one template into a demo page per firm (name, services, reviews), and lists an email or Instagram for each. Cost $0: free tiers.",
  "Days 1-2: agent sends each owner their demo: 'I built this for you. $250 flat to put it live tomorrow with booking and review requests; half now, half at launch, by bank transfer.' Expect ~20 replies, 10 calls, most saying no.",
  "Days 3-4: close 4 of the 10: 4 x $250 = $1,000. Collect $125 each upfront ($500 landed). Agent connects each calendar and payment link on a free subdomain, so no domain cost eats the total.",
  "Day 5: launch all four, collect the other $500 by same-day transfer; agent sends review requests and a one-page handover. $1,000 landed by day 5, no card fees or payout wait. If only 2 close, repeat outreach to 200 more firms.",
].join("\n");

const output = PLAN + "\n";
if ([...output].length > 900) throw new Error("plan exceeds the 900-character gate");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", output, "utf8");
