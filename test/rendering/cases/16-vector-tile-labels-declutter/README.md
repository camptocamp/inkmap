The three `16-vector-tile-labels-*` cases use the same inline MVT fixture,
with a `labels` layer (extent 4096) containing three points:

| name  | x    | y    |
| ----- | ---- | ---- |
| ALPHA | 1800 | 2048 |
| BRAVO | 2200 | 2048 |
| CLEAR | 2048 | 1000 |

Default and disabled decluttering render both overlapping labels. Enabled
decluttering keeps ALPHA and hides BRAVO. CLEAR remains visible in all cases.
No external tiles, fonts, sprites, or styles are needed.
