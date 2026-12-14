#!/usr/bin/env python3
"""Rank hackathon events or project topics and print a markdown table.

Usage:
  python rank.py events events.json [--today YYYY-MM-DD] [--max-fee 500]
  python rank.py topics topics.json

events.json: a list of objects. Fields used (all optional except name):
  name, deadline (YYYY-MM-DD or null), start (YYYY-MM-DD),
  prize_inr (number; convert other currencies first, cash only if possible),
  shortlist (number of finalist teams, or null; with prize_inr gives prize per finalist),
  registrants (number, or null),
  fee_inr (total the team pays across all rounds, 0 if free; judged against the prize),
  fit (1-5: how well its tracks match the team's skills/topics),
  status ("open" | "soon" | "closed" | "unconfirmed")

topics.json: a list of objects with name and 1-5 scores for
  judge, feasibility, data, sponsor, originality.

Scoring is deliberately simple and transparent so a person can argue with it.
"""
import json, math, sys
from datetime import date

def parse(d):
    if not d:
        return None
    y, m, dd = map(int, d.split("-"))
    return date(y, m, dd)

def score_event(e, today, max_fee):
    if e.get("status") == "closed":
        return 0.0, "closed"
    dl = parse(e.get("deadline"))
    if dl and dl < today:
        return 0.0, "deadline passed"
    prize = float(e.get("prize_inr") or 0)
    # Prize: log scale, Rs 10k -> ~0.2, Rs 1L -> ~0.6, Rs 5L+ -> 1.0. Unknown prize is neutral, not punished,
    # so an event with a complete-but-small listing doesn't beat a richer one that just hasn't published details.
    p = min(1.0, max(0.0, (math.log10(prize) - 3.5) / 2.2)) if prize > 0 else 0.3
    # Odds: prize money per finalist team is what you actually compete for once shortlisted.
    # Rs 2k per finalist -> ~0.37, Rs 9k -> ~0.79. Falls back to registrant count, then neutral.
    sl = e.get("shortlist")
    reg = e.get("registrants")
    if sl and prize > 0:
        c = min(1.0, max(0.1, (math.log10(prize / sl) - 2.7) / 1.6))
    elif reg:
        c = max(0.1, 1.0 - math.log10(max(reg, 10)) / 4)
    else:
        c = 0.5
    # Fee judged against the prize: paying 10%+ of the whole pool to enter is poor value.
    fee = float(e.get("fee_inr") or 0)
    if fee == 0:
        f = 1.0
    elif prize > 0:
        f = max(0.0, 1.0 - 10 * fee / prize)
    else:
        f = max(0.0, 1.0 - fee / max(max_fee, 1))
    # Deadline feasibility: tomorrow is tight but doable for an idea round; 3-30 days is ideal
    if dl:
        days = (dl - today).days
        t = 0.5 if days <= 1 else 0.8 if days <= 3 else 1.0 if days <= 30 else 0.8
    else:
        t = 0.5
    fit = (float(e.get("fit") or 3) - 1) / 4
    s = 0.30 * p + 0.20 * c + 0.15 * f + 0.15 * t + 0.20 * fit
    if e.get("status") == "unconfirmed":
        s *= 0.7
    if e.get("status") == "soon":
        s *= 0.9
    note = f"{(dl - today).days}d left" if dl else "no deadline"
    return round(s * 100, 1), note

W = {"judge": 0.25, "feasibility": 0.25, "data": 0.15, "sponsor": 0.20, "originality": 0.15}

def score_topic(t):
    return round(sum(W[k] * (float(t.get(k, 3)) - 1) / 4 for k in W) * 100, 1)

def main():
    if len(sys.argv) < 3 or sys.argv[1] not in ("events", "topics"):
        print(__doc__)
        sys.exit(1)
    kind, path = sys.argv[1], sys.argv[2]
    args = sys.argv[3:]
    today = date.today()
    max_fee = 2000.0
    for i, a in enumerate(args):
        if a == "--today":
            today = parse(args[i + 1])
        if a == "--max-fee":
            max_fee = float(args[i + 1])
    items = json.load(open(path))
    if kind == "events":
        rows = [(score_event(e, today, max_fee), e) for e in items]
        rows.sort(key=lambda r: -r[0][0])
        print("| Rank | Event | Score | Deadline | Prize (INR) | Fee | Note |")
        print("|---|---|---|---|---|---|---|")
        for i, ((s, note), e) in enumerate(rows, 1):
            print(f"| {i} | {e['name']} | {s} | {e.get('deadline') or '-'} | {e.get('prize_inr') or '-'} | {e.get('fee_inr') or 0} | {note} |")
    else:
        rows = sorted(((score_topic(t), t) for t in items), key=lambda r: -r[0])
        print("| Rank | Topic | Score | Judge | 48h | Data | Sponsor | Original |")
        print("|---|---|---|---|---|---|---|---|")
        for i, (s, t) in enumerate(rows, 1):
            print(f"| {i} | {t['name']} | {s} | {t.get('judge')} | {t.get('feasibility')} | {t.get('data')} | {t.get('sponsor')} | {t.get('originality')} |")

if __name__ == "__main__":
    main()
