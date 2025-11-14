# TODO: Update ChildDashboard to use child's data

- [x] Add fetchChildById function in api.ts to get child details by ID
- [x] Add fetchTransactionsForChild function in api.ts to get recent transactions for the child
- [x] In ChildDashboard.tsx, add state for child data and transactions
- [x] Fetch child data and transactions in useEffect on component mount
- [x] Update the header to display child's firstname instead of "Zyad"
- [x] Update the balance card to display actual balance and spending_limit (as daily limit)
- [x] Replace hardcoded recent purchases with fetched transactions
- [x] Handle loading states for new fetches
