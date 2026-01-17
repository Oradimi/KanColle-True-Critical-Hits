# KanColle True Critical Hits

## Features
##### What it is
This is a patch to be used with [KCCacheProxy](https://github.com/Tibowl/KCCacheProxy) or [Damecon](https://github.com/planetarian/damecon-browser).\
In KanColle, critical hits are only properly displayed if damage dealt is between 15 and 39 included.\
Damage strictly above 39 will always be displayed as a critical hit even if it isn't,\
and damage below 15 will never be displayed as such even if it is.\
Moreover, when a hit deals 0 damage, the game will display it as a miss.\
This patch is here to fix this unnecessarily convoluted and unclear behaviour to make the game easier to understand.\
Unfortunately, as a side effect, misses in the airstrike phase will always be displayed as 0 damage instead,\
but I think that's a rather minor issue compared to the benefit of getting clearer damage display.

##### How it works
When the game is launched, this patch will look for the line of code responsible for the behaviour,\
and delete it using regex, basically textual pattern recognition.\
This way, minor changes to the game's code won't break it.