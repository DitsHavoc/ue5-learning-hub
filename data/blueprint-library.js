// Hub-authored examples. Each row is title | sample inputs | postfix expression or action | use | optional branch messages.
// Inputs a–e follow the order shown. An action starting with @ changes the Actor or Character that owns the graph.
window.HUB_BLUEPRINTS=`
#Movement
Directional dash|Forward cm/s:1100,Right cm/s:0,Up cm/s:80|@launch|Launch a Character along world axes. Try a negative X for a backwards dash.
Double jump boost|Up cm/s:680|@jump|Replace vertical speed while keeping horizontal momentum. Connect to the second jump input.
Jump pad impulse|X cm/s:240,Y cm/s:0,Z cm/s:900|@boost|Add launch velocity to existing momentum. Call once as the Character enters the pad.
Sprint stamina drain|Stamina:65,Drain per second:12,Delta seconds:0.5|a b c * - 0 max|Subtract a time-scaled cost and stop at zero. Feed the result back into Stamina.
Allow sprint|Stamina:15,Minimum:10,Grounded:true,Crouched:false|a b >= c and d not and|Require enough stamina and a grounded, standing character.|Sprint allowed|Walk
Crouch speed limit|Base speed:600,Crouch fraction:0.4|a b 0 1 clamp *|Calculate the reduced movement limit. Wire the result to Max Walk Speed.
Fall damage threshold|Velocity Z:-1200,Safe speed:850,Damage per excess unit:0.05|0 a - b - 0 max c *|Use vertical velocity just before landing. Upward movement deals no damage.
Air control blend|Ground control:1,Air control:0.25,Blend:0.6|a b c 0 1 clamp lerp|Blend two steering multipliers during take-off.
Slide entry check|Speed:620,Minimum:500,Grounded:true,Slide held:true|a b > c and d and|Start sliding only above the threshold while on the ground.|Start slide|Keep moving
Walking speed from XY|Velocity X:300,Velocity Y:400|a b hypot|Ignore vertical velocity when choosing a locomotion animation.
Wall jump eligibility|Touching wall:true,Falling:true,Charges:1|a b and c 0 > and|Allow a jump only while airborne with a wall contact and a charge.|Wall jump|No wall jump
Brake to a stop|Speed:480,Braking:300,Seconds:0.5|a b c * - 0 max|Reduce non-negative speed without reversing direction.
Moving walkway speed|Walk speed:420,Belt speed:-140|a b +|Combine signed velocities along the same axis. Reverse the belt to test resistance.
Jump height estimate|Launch Z:700,Gravity magnitude:980|a square 2 b * /|Estimate rise in cm under constant downward gravity. Use positive gravity with no extra jump hold.
Dodge recharge|Remaining seconds:0.4,Elapsed:0.45,Stunned:false|a b - 0 <= c not and|Check that recovery has expired and the character is free to dodge.|Dodge ready|Wait
#Combat and health
Death check|Health:0|a 0 <=|Route zero and negative health to the same death path.|Dead|Still alive
Armour absorbs damage|Incoming:48,Armour:12,Resistance:0.25|a b - 0 max 1 c 0 1 clamp - *|Apply flat armour first and percentage resistance second.
Healing pickup|Health:85,Heal:30,Maximum:100|a b + 0 c clamp|Cap healing at maximum health. Test with an almost full bar.
Critical hit roll|Roll:17,Chance percent:20|a b 0 100 clamp <|Supply a random roll from 0 to just below 100 for each hit.|Critical hit|Normal hit
Shield overflow|Damage:65,Shield:40|a b - 0 max|Send only the portion that passes through the shield to Health.
Remaining shield|Shield:40,Damage:65|a b - 0 max|Calculate the shield left after a non-negative hit.
Poison over time|Health:80,Damage per tick:4,Ticks:6|a b c * - 0 max|Calculate remaining health after a batch of poison ticks.
Can fire weapon|Ammo:3,Reloading:false,Cooldown:0|a 0 > b not and c 0 <= and|Gate fire input on ammunition, reload state and cooldown.|Fire|Blocked
Reload transfer|Magazine:7,Capacity:30,Reserve:12|b a - 0 max c min|Move the smaller of free magazine space and available reserve ammo.
Headshot multiplier|Base damage:30,Multiplier:2.5,Bonus:5|a b * c +|Calculate damage after a confirmed head hit and add a flat bonus.
Distance damage falloff|Range:1200,Near cm:500,Far cm:2000,Near damage:80,Far damage:20|a b c d e map|Reduce damage between two ranges and clamp shots outside them.
Invulnerability window|Game time:8.2,Last hit time:8,Grace seconds:0.5|a b - c >=|Compare elapsed time with the protected window after a hit.|Take damage|Protected
Combo damage|Base:20,Hits:4,Bonus per hit:0.1,Max multiplier:2|a 1 b 1 - 0 max c * + d min *|Raise the multiplier from the second hit and cap it.
Lifesteal return|Damage dealt:35,Fraction:0.2,Missing health:5|a b * c min|Return a fraction of damage without exceeding missing health.
Parry timing|Impact time:10,Input time:9.92,Tolerance:0.12|a b - abs c <=|Accept inputs inside a symmetric timing window.|Parry|Miss
Friendly fire filter|Shooter team:1,Target team:1,Friendly fire:false|a b != c or|Use whole-number team IDs and an explicit friendly fire override.|Allow hit|Ignore hit
Low health warning|Health:24,Maximum:120,Threshold:0.25|a b c 0 1 clamp * <= a 0 > and|Warn at the threshold but suppress the warning on death.|Show warning|Hide warning
Burst ammunition cost|Rounds left:2,Burst size:3|a b min 0 max|Determine how many shots a burst can actually fire.
Explosion radius test|Distance X:300,Distance Y:400,Radius:550|a square b square + c square <=|Check a horizontal blast radius without taking a square root.|Inside blast|Safe
Enemy stagger|Poise:45,Impact:30,Heavy bonus:20|b c + a >=|Compare total impact against the remaining poise.|Stagger|Resist
#Interaction and puzzles
Keycard door|Has key:true,Powered:true,Locked down:false|a b and c not and|Require a key and power while allowing lockdown to override both.|Unlock door|Access denied
Swing door and return|Yaw degrees:90,Hold seconds:2|@door|Turn a movable Actor about its pivot, wait and turn back. Put the pivot on the hinge.
Lift platform and return|Rise cm:250,Hold seconds:3|@lift|Offset a movable platform along world Z and return after a pause.
Collect and respawn|Respawn seconds:5|@respawn|Hide a pickup and disable collision, then restore both after a delay.
Two pressure plates|Plate A:true,Plate B:false|a b and|Require simultaneous activation of both floor switches.|Open gate|Keep closed
Exclusive switches|Left:true,Right:true|a b xor|Solve only when exactly one lever is on.|Solved|Change a lever
Three digit lock|Hundreds:3,Tens:1,Units:4,Code:314|a 100 * b 10 * + c + d ==|Use individual digits from 0 to 9 to build the entered code.|Code accepted|Try again
Hold to interact|Held seconds:1.2,Required seconds:1.5,In range:true|a b >= c and|Finish a hold only if the player remains in range.|Interact|Keep waiting
Chest already looted|Opened:false,Has space:true|a not b and|Prevent repeat rewards and avoid opening with a full bag.|Give loot|No transfer
Carry weight gate|Carried:18,Item weight:7,Limit:25|a b + c <=|Check the proposed total before picking up an object.|Pick up|Too heavy
Lever sequence|Expected step:2,Pressed step:2,Timed out:false|a b == c not and|Compare whole-number sequence indices and reject late presses.|Advance|Reset sequence
Generator capacity|Supply:120,Current load:85,New load:40|a b - c >=|Check spare power before connecting another machine.|Connect|Overloaded
Shop purchase|Coins:75,Unit price:18,Quantity:4|a b c * >=|Test whether a stack of items is affordable.|Buy|Need more coins
Trade change|Coins:100,Unit cost:14,Count:3|a b c * -|Calculate change after affordability has been checked.
Torch fuel use|Fuel:10,Burn rate:0.5,Seconds:3,Wet:false|a b c * > d not and|Keep the torch lit only if it stays dry and fuel remains.|Lit|Extinguished
Valve alignment|Dial degrees:43,Target degrees:45,Tolerance:3|a b - abs c <=|Compare a mechanical dial with a target on a bounded scale that does not wrap.|Aligned|Adjust dial
Activate bridge|Enabled:true|@collision|Toggle collision on a bridge with collision-enabled components. Set false to let players pass through.
Rotate puzzle piece|Pitch:0,Yaw:90,Roll:0|@turn|Rotate a movable piece around its local axes on a button press.
Checkpoint priority|Current index:3,New index:2,Allow backtrack:false|b a > c or|Activate a later checkpoint or explicitly permit earlier ones.|Set checkpoint|Keep current
Timed escape|Seconds left:8,Keys:3,Required:3,Inside exit:true|a 0 > b c >= and d and|Check the timer, collected keys and exit overlap together.|Escaped|Cannot leave
#AI and detection
Sight confirmation|In cone:true,Clear trace:true,Invisible:false|a b and c not and|Combine your vision test and line trace with the invisibility flag.|Spotted|Unseen
Hearing range|Noise radius:900,Wall factor:0.5,Distance:520|a b * c >=|Attenuate hearing through a wall before checking distance.|Investigate|Ignore
Suspicion gain|Current:40,Rate per second:30,Seconds:0.8|a b c * + 0 100 clamp|Accumulate exposure towards a maximum alert value of 100.
Lose pursuit|Seconds unseen:4,Memory:3,Heard sound:false|a b >= c not and|Drop pursuit when memory expires without a fresh sound.|Return to patrol|Keep searching
Patrol arrival|Delta X:35,Delta Y:40,Acceptance:75|a b hypot c <=|Measure horizontal distance to a patrol point and compare with acceptance radius.|Arrived|Keep walking
Choose nearer target|Distance A:800,Distance B:620|a b <=|Select target A on a tie to keep selection stable.|Target A|Target B
Retreat decision|Health:20,Retreat below:25,Allies:0|a b < c 1 < and|Retreat when injured and isolated.|Retreat|Hold ground
Attack range band|Distance:350,Minimum:200,Maximum:600|a b >= a c <= and|Keep a ranged enemy outside its minimum distance but inside firing range.|Attack|Reposition
Flank opportunity|Target distracted:true,Path clear:true,Stamina:18,Cost:20|a b and c d >= and|Require a distraction, a route and enough stamina.|Flank|Wait
Cover score|Protection:0.8,Distance:400,Penalty per cm:0.0005|a b c * -|Rank cover points by protection minus travel cost.
Squad reinforcement|Current units:3,Desired units:8,Wave cap:4|b a - 0 max c min|Calculate a reinforcement count without exceeding the wave budget.
Guard cone test|Signed angle:-28,Full cone:90|a abs b 2 / <=|Compare absolute angle from forward against half the field of view.|In cone|Outside cone
Lead moving target|Target X:600,Velocity X:120,Travel seconds:0.8|a b c * +|Predict X at impact assuming constant velocity. Repeat for the other axes.
Search timeout|Search started:12,Now:15,Duration:5|a c + b - 0 max|Calculate time left to search before abandoning a trail.
Despawn distant enemy|Distance:3500,Limit:3000,Visible:false,In combat:false|a b > c not and d not and|Avoid removing enemies that are visible or actively fighting.|Can despawn|Keep active
#HUD and inventory
Health bar fraction|Health:30,Maximum:120|a b / 0 1 clamp|Convert health to the zero-to-one range used by UMG Set Percent. Supply a positive maximum.
Shield overcharge bar|Shield:135,Base:100,Extra capacity:50|a b - c / 0 1 clamp|Display only the part of a shield above its base limit.
Cooldown radial fill|Remaining:3,Duration:10|1 a b / 0 1 clamp -|Fill the ability icon as the remaining cooldown decreases.
Experience to next level|Current XP:670,Level start:500,Next level:900|a b c 0 1 map|Show progress within the current level rather than total XP.
Stack free space|Stack size:16,Stack limit:20,Incoming:6|b a - 0 max c min|Choose the number of incoming items that can fit in this stack.
Inventory slot index|Row:2,Column:3,Columns:5|a c * b +|Turn a zero-based grid position into a linear slot number. Use whole numbers.
Quick slot selection|Selected:3,Slot:3,Occupied:true|a b == c and|Highlight the active inventory slot only if it contains an item.|Highlight|Normal
Damage vignette strength|Health:15,Fade below:40,Maximum opacity:0.8|a 0 b c 0 map|Increase the red screen overlay as health approaches zero.
Crosshair spread|Speed:360,Top speed:600,Rest px:8,Moving px:32|a 0 b c d map|Convert horizontal movement speed into reticle separation.
Compass marker offset|Relative yaw:-20,Half view:45,Half width:320|a b / -1 1 clamp c *|Use signed relative yaw and clamp a marker to the compass edges.
Low ammo prompt|Rounds:2,Warn at:3,Reserve:12|a b <= c 0 > and|Show a reload prompt only when spare ammunition exists.|Reload|Hide prompt
Quest counter remaining|Goal:12,Collected:9|a b - 0 max|Show how many collectibles are still required after counting extras.
Show interaction prompt|Target valid:true,Menu open:false,In dialogue:false|a b not and c not and|Prevent the interaction prompt from covering menus or dialogue.|Show prompt|Hide prompt
Score popup lifetime|Points:300,Minimum seconds:0.5,Maximum seconds:3|a 0 1000 b c map|Let high-value rewards stay on screen longer, up to a limit.
Drag preview position|Cursor X:512,Widget width:80,Viewport width:1280|a b 2 / - 0 c b - clamp|Centre a dragged icon under the cursor while keeping it in a wider viewport.
#World and effects
Move a prop locally|Forward:100,Right:0,Up:0|@local|Nudge a movable prop along its own axes. Rotate it first to see how local and world movement differ.
World space teleport offset|X cm:0,Y cm:0,Z cm:150|@world|Move a movable Actor by a world offset without sweeping. Test in clear space.
Blink out and back|Hidden seconds:0.6|@blink|Hide a prop briefly without changing collision. Start from visible.
Toggle prop visibility|Hidden:true|@hide|Set the owning Actor hidden in game. Collision is unaffected.
Daylight intensity|Hour:9,Sunrise:6,Noon:12,Peak lux:80000|a b c 0 d map|Calculate a morning light ramp that holds peak intensity after noon.
Night lights|Hour:22,Sunset:19,Sunrise:6|a b >= a c < or|Handle a night interval that crosses midnight. Use a 24-hour clock.|Lights on|Lights off
Linear lift height|Start Z:20,End Z:420,Alpha:0.25|a b c 0 1 clamp lerp|Convert a Timeline alpha to a lift height between two floors.
Pendulum angle|Time seconds:0.75,Period:3,Amplitude degrees:35|a b / 360 * sin c *|Calculate a periodic swing in degrees. Use positive period seconds.
Tide height|Time:15,Period:60,Amplitude:80,Sea level:300|a b / 360 * sin c * d +|Oscillate water height above and below a fixed sea level.
Fog density by altitude|Height:200,Low:0,High:800,Dense:0.08,Thin:0.01|a b c d e map|Reduce fog density with altitude while clamping outside the height band.
Rain surface wetness|Wetness:0.1,Rain rate:0.06,Drying rate:0.02,Seconds:4|a b c - d * + 0 1 clamp|Accumulate and dry a material parameter in the zero-to-one range.
Flicker pulse|Time:1.2,Degrees per second:800,Base:800,Variation:90|a b * sin d * c + 0 max|Build a repeatable light pulse with no negative intensity.
Sound fade by distance|Distance:300,Full radius:150,Silent radius:900|a b c 1 0 map|Calculate a linear volume multiplier for a positional effect.
Wind gust angle|Base yaw:120,Time:2,Degrees per second:45,Swing:15|a b c * sin d * +|Offset a base wind direction with a smooth cyclic gust.
Hazard activation|Powered:true,Player near:true,Disabled:false|a b and c not and|Activate a trap only while it has power, proximity and no safety override.|Trap active|Safe
#Game systems
Round win condition|Score:10,Target:10,Overtime:false|a b >= c not and|Check the normal victory rule while leaving overtime to separate logic.|Round won|Continue
Match countdown|Limit:120,Elapsed:72.5|a b - 0 max|Display non-negative seconds left in a timed match.
Wave size progression|Base count:4,Wave:3,Extra per wave:2,Maximum:16|a b 1 - c * + d min|Start at wave one and increase spawn count up to a cap.
Combo score|Points:100,Combo:4,Bonus per step:25|a b 1 - 0 max c * +|Award flat bonus points for each hit after the first.
Checkpoint save gate|Reached:true,Saving:false,New progress:true|a b not and c and|Avoid simultaneous saves and skip unchanged progress.|Request save|Skip save
Pause eligibility|Playing:true,Cutscene:false,Online:false|a b not and c not and|Allow a single-player pause outside cinematics.|Pause|Keep running
Respawn ticket check|Lives:0,Team tickets:2|a 0 > b 0 > or|Allow a respawn from either a personal life or a team ticket.|Respawn|Spectate
Difficulty scaling|Base health:100,Difficulty:1.4,Extra players:2,Bonus each:25|a b * c d * +|Combine a difficulty multiplier with flat health per extra player.
Race split difference|Current time:64.2,Best time:66.5|a b -|A negative split means the current run is ahead.
Lap validation|Crossed line:true,Passed gates:4,Gate count:4,Wrong way:false|a b c == and d not and|Check all ordered gates before allowing a forward crossing to count.|Count lap|Invalid lap
Loot rarity band|Roll:94,Rare from:85,Epic from:97|a b >= a c < and|Isolate the rare tier without also granting epic items.|Rare|Other tier
Team balancing|Red players:4,Blue players:6|a b <|Send the next player to the smaller team. A tie goes to blue.|Join red|Join blue
Overtime trigger|Time left:0,Red score:3,Blue score:3|a 0 <= b c == and|Start overtime when the timer expires with tied whole-number scores.|Overtime|No overtime
Reward with time bonus|Base:50,Seconds left:12,Points per second:3|a b 0 max c * +|Reward time remaining without deducting points for a late finish.
Level complete delay|Wait seconds:2|@wait|Print a completion cue, wait and print the next cue. Replace the final print with your level transition.
#Utilities
Clamp a value|Value:127,Minimum:0,Maximum:100|a b c clamp|Keep an input inside ordered bounds.
Remap an input range|Value:35,Input start:20,Input end:80,Output start:0,Output end:10|a b c d e map|Convert one interval to another while clamping outside values.
Midpoint between coordinates|Start:150,End:450|a b + 2 /|Find the centre along one axis. Repeat for Y and Z.
Distance between XY points|First X:20,First Y:30,Second X:50,Second Y:70|c a - d b - hypot|Calculate planar distance from two positions.
Degrees to radians|Degrees:90|a 3.141592653589793 * 180 /|Convert an angle for a function that expects radians.
Metres per second to km per hour|Metres per second:15|a 3.6 *|Convert metric speed to a vehicle speedometer reading.
Centimetres to metres|Centimetres:325|a 100 /|Convert default Unreal distance units to metres for a waypoint label.
Safe divide check|Denominator:0.0001,Tolerance:0.001|a abs b >|Reject divisors too close to zero before running a separate division.|Can divide|Use fallback
Inside rectangular area|Offset X:-40,Offset Y:80,Half width:50,Half height:90|a abs c <= b abs d <= and|Test offsets against the half extents of an axis-aligned box in the XY plane.|Inside|Outside
Frame rate estimate|Delta seconds:0.01667|1 a /|Use positive frame duration for an instantaneous FPS estimate.
Normalise stick dead zone|Signed input:-0.7,Dead zone:0.2|a abs b 1 0 1 map|Return input magnitude beyond the dead zone. Direction is intentionally discarded.
Average three samples|First:12,Second:20,Third:16|a b + c + 3 /|Smooth three recent readings using their arithmetic mean.
Tolerance check|Measured:4.98,Expected:5,Tolerance:0.05|a b - abs c <=|Compare noisy measurements with a permitted difference.|Within tolerance|Outside tolerance
Delayed debug marker|Delay seconds:1|@debug|Wait before printing a debug marker to confirm that execution reached this path.
Reset orientation|Pitch:0,Yaw:0,Roll:0|@orient|Set a movable Actor to an absolute world rotation. Change Yaw to test another facing.
`;
