# Amer Karim — Conservation of Mechanical Energy (حفظ الطاقة الميكانيكية)

An Arabic mechanics page: kinetic and potential energy together, the slide down a rough incline where friction takes its share, and a vertical throw worked backwards from conservation. Work-Energy-Power covers work, power and efficiency; the conservation statement itself, with friction as a loss, was the gap.

Live page: https://amerkarim2.github.io/Amer-Karim-Mechanical-Energy/

## What it does

**Card 1 — the two energies.** For a body of mass m at speed v and height h,

    E_k = ½ m v²        E_p = m g h        E = E_k + E_p

The page reports both, the total, and the speed the body would reach if it fell from that height with its present speed, `v = √(v² + 2gh)`, which is conservation stated forwards.

**Card 2 — a rough incline.** A body starts from rest at a height h on a plane at angle θ with coefficient of friction μ. The length of the plane is `h / sin θ`, so

    work against friction = μ m g cos θ × length
    energy left = m g h − that work        speed at the bottom = √(2 × energy left / m)

The page reports the length, the friction work, the energy left and the speed. If the friction work is larger than the starting potential energy the body never reaches the bottom, and the page says so instead of returning an imaginary speed.

**Card 3 — a vertical throw.** With an initial speed v₀,

    greatest height = v₀² / 2g        speed at height h = √(v₀² − 2gh)

The page reports the greatest height and the speed at the height you ask for. If that height is above the greatest height the page refuses, because the body never gets there.

## Refusals (all in Arabic)

- A mass of zero or less, a negative speed or a negative height.
- An incline angle outside the open range 0 to 90 degrees, or a negative coefficient of friction.
- An initial speed of zero or less in the throw, or a height above the greatest height.
- Anything that is not a number.

## Limits

- g is fixed at 9.8 m/s². The page has no input for another planet or for a height where g has fallen off.
- The incline is a straight plane with one coefficient of friction, and the body slides without rolling. A rolling body would keep some of the energy in its rotation.
- Air resistance is ignored everywhere except through the friction term on the incline.
- Card 2 assumes the body starts from rest. A starting speed would have to be added by hand.
- Card 3 is a vertical throw, so there is no horizontal component and no range.

## Run it

    npm test

The suite runs on Node 18, 20 and 22 through GitHub Actions, and the page loads the same `lib.js` the tests load.

## Licence

MIT.
