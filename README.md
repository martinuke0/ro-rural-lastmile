# RO Rural Last-Mile

Simple coordination tool for last-mile delivery in smaller Romanian towns and rural areas where courier demand massively exceeds supply (ANOFM: 26k+ courier vacancies nationally).

**Problem**: Pharmacies, local shops, construction suppliers and restaurants in cities under 100k people struggle to get same-day or next-day delivery. National apps (Glovo, Bolt) are thin outside big cities.

**Solution**: Local driver pool + simple order board. Businesses post delivery requests, available drivers claim them.

## Profit model
- 8-12 RON fixed fee per successful delivery, or 15% of delivery charge.
- Monthly subscription for pharmacies/shops that do volume.
- Start in one town (e.g. Suceava, Bacău, Oradea, Pitești).

## Action plan (practical)
1. **Days 1-3**: Pick one town. Recruit 8-10 drivers via Facebook groups + local radio. Offer guaranteed 200 RON/day for first week if they complete 6 deliveries.
2. **Days 4-7**: Sign 5 pharmacies + 3 local shops. Manual WhatsApp group first to prove demand.
3. **Week 2**: Deploy this app. Drivers check the board on phone. Businesses post orders.
4. **Week 3-4**: Track completion rate and average time. If it works, add simple SMS alerts and expand to neighboring towns.

## Tech
Next.js + Tailwind. Mock data layer. Swap for Supabase/Postgres in production. Mobile-first.

## Deploy
`npm install && npm run dev` or Docker / Vercel.

## Architecture
Clean pages for businesses (post delivery) and drivers (available jobs). Minimal state.
