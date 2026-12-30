# Login

## Goal

Let customers sign in before checkout.

## Screens

Sign-up, email confirmation, login and sign-out

## Data used

Supabase Auth session and the signed-in user’s profiles row

## Rules

Let guests browse and fill a cart.
Ask them to sign in before payment.
Let Supabase Auth handle passwords.
Keep the cart during sign-in and clear private data on sign-out.
TODO - Write a friendly sign-in message.

## Acceptance checklist

- [ ] Sign-in and error messages work at 360px and on desktop.
- [ ] A new account has the customer role.
- [ ] A wrong password shows a useful error without revealing account details.
- [ ] A signed-in customer stays signed in after refresh.
- [ ] After sign-out, private pages require login again.

## Prompt to give the AI

> Read AGENTS.md and plan Supabase email and password login.
> Check the profile trigger and test sign-out before adding admin screens.
