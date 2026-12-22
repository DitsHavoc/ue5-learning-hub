#pragma once

#include "CoreMinimal.h"
#include "Kismet/BlueprintFunctionLibrary.h"
#include "HubGameplayFunctions.generated.h"

// UE5 Learning Hub. Place in your project source module, then rebuild the Editor target.
UCLASS()
class UHubGameplayFunctions : public UBlueprintFunctionLibrary
{
    GENERATED_BODY()

public:
    /** Ignore a flat amount of armour, then apply diminishing damage reduction. Use before Apply Damage. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|Combat and health", meta=(DisplayName="Damage after armour"))
    static double ArmourDamage(double Damage, double Armour, double Penetration)
    {
        return ((FMath::Max(Damage, 0.0) * 100.0) / (100.0 + FMath::Max((Armour - FMath::Max(Penetration, 0.0)), 0.0)));
    }

    /** Keep full damage up to the first range, then fade to a fraction over the next stretch. Distances are in cm. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|Combat and health", meta=(DisplayName="Weapon damage falloff"))
    static double RangeDamage(double BaseDamage, double Distance, double FullRange, double FadeLength, double MinimumFraction)
    {
        return (FMath::Max(BaseDamage, 0.0) * FMath::Lerp(1.0, FMath::Clamp(MinimumFraction, 0.0, 1.0), FMath::Clamp(((Distance - FullRange) / FMath::Max(FadeLength, 1.0)), 0.0, 1.0)));
    }

    /** Send bypass damage straight to health and absorb the rest up to the remaining shield. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|Combat and health", meta=(DisplayName="Damage past a shield"))
    static double ShieldOverflow(double Incoming, double Shield, double BypassFraction)
    {
        return ((FMath::Max(Incoming, 0.0) * FMath::Clamp(BypassFraction, 0.0, 1.0)) + FMath::Max(((FMath::Max(Incoming, 0.0) * (1.0 - FMath::Clamp(BypassFraction, 0.0, 1.0))) - FMath::Max(Shield, 0.0)), 0.0));
    }

    /** Pass in a random roll from 0 up to 1. A roll strictly below the chance triggers a critical hit. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|Combat and health", meta=(DisplayName="Critical hit damage"))
    static double CriticalHit(double Damage, double Multiplier, double Roll, double Chance)
    {
        return ((Roll < FMath::Clamp(Chance, 0.0, 1.0)) ? (FMath::Max(Damage, 0.0) * FMath::Max(Multiplier, 1.0)) : FMath::Max(Damage, 0.0));
    }

    /** Gate a shot on ammo, reload state and elapsed seconds. Use game time for both timestamps. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|Combat and health", meta=(DisplayName="Can fire weapon"))
    static bool CanFire(double Ammo, bool Reloading, double Now, double LastShot, double Interval)
    {
        return (((Ammo > 0.0) && (!Reloading)) && ((Now - LastShot) >= FMath::Max(Interval, 0.0)));
    }

    /** Transfer only what fits and what the player owns. Use whole rounds and subtract the result from reserve. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|Combat and health", meta=(DisplayName="Rounds to reload"))
    static double RoundsToLoad(double InMagazine, double Capacity, double Reserve)
    {
        return FMath::Min(FMath::Max((Capacity - FMath::Max(InMagazine, 0.0)), 0.0), FMath::Max(Reserve, 0.0));
    }

    /** Estimate reaction travel plus constant braking distance in cm. Deceleration has a minimum of 1 cm/s². */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|Movement", meta=(DisplayName="Stopping distance"))
    static double BrakingDistance(double Speed, double Deceleration, double ReactionTime)
    {
        return ((FMath::Abs(Speed) * FMath::Max(ReactionTime, 0.0)) + (FMath::Square(Speed) / (2.0 * FMath::Max(Deceleration, 1.0))));
    }

    /** Calculate the vertical launch speed for an apex in cm under constant gravity. Include gravity scale in GravityZ. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|Movement", meta=(DisplayName="Jump launch speed"))
    static double JumpSpeed(double Height, double GravityZ)
    {
        return FMath::Sqrt(((2.0 * FMath::Max(Height, 0.0)) * FMath::Abs(GravityZ)));
    }

    /** Estimate flight time to the current range. Multiply by target velocity for a first approximation of the lead offset. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|Movement", meta=(DisplayName="Aim lead time"))
    static double LeadTime(double Distance, double ProjectileSpeed, double MaxLead)
    {
        return FMath::Clamp((FMath::Max(Distance, 0.0) / FMath::Max(ProjectileSpeed, 1.0)), 0.0, FMath::Max(MaxLead, 0.0));
    }

    /** Remove the centre dead zone and rescale the remaining travel while preserving direction. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|Movement", meta=(DisplayName="Analogue stick response"))
    static double StickResponse(double Axis, double DeadZone, double Sensitivity)
    {
        return ((FMath::Clamp(((FMath::Abs(Axis) - FMath::Clamp(DeadZone, 0.0, 0.99)) / (1.0 - FMath::Clamp(DeadZone, 0.0, 0.99))), 0.0, 1.0) * FMath::Max(Sensitivity, 0.0)) * ((Axis < 0.0) ? -1.0 : 1.0));
    }

    /** Keep stamina in reserve for a dodge. Supply a positive cost per second. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|Movement", meta=(DisplayName="Sprint time remaining"))
    static double SprintBudget(double Stamina, double DrainRate, double Reserve)
    {
        return (FMath::Max((Stamina - FMath::Max(Reserve, 0.0)), 0.0) / FMath::Max(DrainRate, 0.001));
    }

    /** Use the dot product of normalised forward and target directions. Combine the angle test with range and line of sight. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|AI and detection", meta=(DisplayName="Inside vision cone"))
    static bool VisionCone(double FacingDot, double Threshold, double Distance, double Range, bool ClearSight)
    {
        return (((FacingDot >= Threshold) && (Distance <= Range)) && ClearSight);
    }

    /** Compare nearby enemies using proximity points and weighted damage. Choose the highest score. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|AI and detection", meta=(DisplayName="Target priority"))
    static double ThreatScore(double Distance, double Range, double RecentDamage, double DamageWeight)
    {
        return (((1.0 - FMath::Clamp((Distance / FMath::Max(Range, 1.0)), 0.0, 1.0)) * 100.0) + (FMath::Max(RecentDamage, 0.0) * DamageWeight));
    }

    /** Reduce hearing range behind cover. Compare the result against distance to the sound. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|AI and detection", meta=(DisplayName="Hearing through cover"))
    static double HearingLimit(double Radius, double Loudness, bool Occluded, double WallFactor)
    {
        return ((FMath::Max(Radius, 0.0) * FMath::Max(Loudness, 0.0)) * (Occluded ? FMath::Clamp(WallFactor, 0.0, 1.0) : 1.0));
    }

    /** Use a wider exit radius once a chase starts so enemies do not switch state at every small movement. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|AI and detection", meta=(DisplayName="Pursuit hysteresis"))
    static bool KeepPursuing(double Distance, double StartRange, double StopRange, bool AlreadyChasing)
    {
        return (Distance <= (AlreadyChasing ? FMath::Max(StartRange, StopRange) : StartRange));
    }

    /** Return how many offered items fit in slots reserved for this item type. Use whole item counts. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|HUD and inventory", meta=(DisplayName="Available item space"))
    static double StackCapacity(double Slots, double StackSize, double Owned, double Offered)
    {
        return FMath::Min(FMath::Max(((FMath::Max(Slots, 0.0) * FMath::Max(StackSize, 0.0)) - FMath::Max(Owned, 0.0)), 0.0), FMath::Max(Offered, 0.0));
    }

    /** Calculate the total after a discount and sales tax. Use fractions for rates and round once at checkout. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|HUD and inventory", meta=(DisplayName="Discounted shop total"))
    static double ShopTotal(double Price, double Quantity, double Discount, double Tax)
    {
        return (((FMath::Max(Price, 0.0) * FMath::Max(Quantity, 0.0)) * (1.0 - FMath::Clamp(Discount, 0.0, 1.0))) * (1.0 + FMath::Max(Tax, 0.0)));
    }

    /** Move a delayed HUD bar by a limited amount per frame. Feed the result back into Displayed. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|HUD and inventory", meta=(DisplayName="Trailing health bar"))
    static double BarCatchup(double Displayed, double Target, double Speed, double Delta)
    {
        return FMath::Clamp((Displayed + FMath::Clamp((Target - Displayed), ((FMath::Max(Speed, 0.0) * FMath::Max(Delta, 0.0)) * -1.0), (FMath::Max(Speed, 0.0) * FMath::Max(Delta, 0.0)))), 0.0, 1.0);
    }

    /** Expand the reticle with movement and halve its size while aiming. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|HUD and inventory", meta=(DisplayName="Crosshair spread"))
    static double CrosshairSpread(double Base, double Speed, double TopSpeed, double MovingExtra, bool Aiming)
    {
        return FMath::Max(((Base + (FMath::Clamp((Speed / FMath::Max(TopSpeed, 1.0)), 0.0, 1.0) * MovingExtra)) * (Aiming ? 0.5 : 1.0)), 0.0);
    }

    /** Start the chain at one. Increase the reward on consecutive hits up to the multiplier cap. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|Game systems", meta=(DisplayName="Combo score"))
    static double ComboScore(double BasePoints, double Chain, double BonusStep, double MaxMultiplier)
    {
        return (FMath::Max(BasePoints, 0.0) * FMath::Min((1.0 + (FMath::Max((Chain - 1.0), 0.0) * FMath::Max(BonusStep, 0.0))), FMath::Max(MaxMultiplier, 1.0)));
    }

    /** Turn cumulative XP into a 0 to 1 progress value using the thresholds for this level. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|Game systems", meta=(DisplayName="Progress to next level"))
    static double LevelProgress(double TotalXP, double LevelStart, double NextLevel)
    {
        return FMath::Clamp(((TotalXP - LevelStart) / FMath::Max((NextLevel - LevelStart), 1.0)), 0.0, 1.0);
    }

    /** Calculate spawn points for the current wave and party size. Spend points on different enemy costs. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|Game systems", meta=(DisplayName="Enemy wave budget"))
    static double WaveBudget(double Wave, double Initial, double PerWave, double Players, double ExtraPerPlayer)
    {
        return FMath::Max(((Initial + (FMath::Max((Wave - 1.0), 0.0) * PerWave)) * (1.0 + (FMath::Max((Players - 1.0), 0.0) * ExtraPerPlayer))), 0.0);
    }

    /** Open an exit once items are collected and enemies are cleared. Allow a scripted override. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|Game systems", meta=(DisplayName="Objective unlock"))
    static bool ObjectiveReady(double Collected, double Required, double Enemies, bool Override)
    {
        return (((Collected >= Required) && (Enemies <= 0.0)) || Override);
    }

    /** Subtract measured input latency before checking how close the button press was to the beat. Use seconds. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|Game systems", meta=(DisplayName="Perfect timing window"))
    static bool PerfectWindow(double PressTime, double BeatTime, double Latency, double Tolerance)
    {
        return (FMath::Abs(((PressTime - Latency) - BeatTime)) <= FMath::Max(Tolerance, 0.0));
    }

    /** Subtract a fraction only when the attacker is inside the defended arc. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|Combat and health", meta=(DisplayName="Directional guard"))
    static double BlockDamage(double Incoming, double FacingDot, bool Blocking, double Reduction, double MinDot)
    {
        return (FMath::Max(Incoming, 0.0) * ((Blocking && (FacingDot >= MinDot)) ? (1.0 - FMath::Clamp(Reduction, 0.0, 1.0)) : 1.0));
    }

    /** Return a safe revive value even when minimum health exceeds the character cap. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|Combat and health", meta=(DisplayName="Revive health floor"))
    static double ReviveHealth(double MaxHealth, double Fraction, double Minimum)
    {
        return FMath::Clamp(FMath::Max((FMath::Max(MaxHealth, 0.0) * FMath::Clamp(Fraction, 0.0, 1.0)), Minimum), 0.0, FMath::Max(MaxHealth, 0.0));
    }

    /** Regenerate using frame time. Poison suspends regeneration. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|Combat and health", meta=(DisplayName="Healing over time"))
    static double HealOverTime(double Health, double Cap, double PerSecond, double Delta, bool Poisoned)
    {
        return FMath::Clamp((Health + (Poisoned ? 0.0 : (FMath::Max(PerSecond, 0.0) * FMath::Max(Delta, 0.0)))), 0.0, FMath::Max(Cap, 0.0));
    }

    /** Cool the barrel before adding heat for a shot. Use a 0 to 100 gauge. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|Combat and health", meta=(DisplayName="Weapon heat after firing"))
    static double HeatBudget(double Heat, double ShotCost, double Cooling, double Elapsed, bool Fired)
    {
        return FMath::Clamp((FMath::Max((Heat - (FMath::Max(Cooling, 0.0) * FMath::Max(Elapsed, 0.0))), 0.0) + (Fired ? FMath::Max(ShotCost, 0.0) : 0.0)), 0.0, 100.0);
    }

    /** Apply full damage inside the inner radius and reduce it to zero at the outer edge. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|Combat and health", meta=(DisplayName="Explosion damage by radius"))
    static double BlastFalloff(double Distance, double Inner, double Outer, double Peak)
    {
        return (FMath::Max(Peak, 0.0) * (1.0 - FMath::Clamp(((Distance - Inner) / FMath::Max((Outer - Inner), 1.0)), 0.0, 1.0)));
    }

    /** Permit a short jump window after leaving a ledge. Reset Spent on landing. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|Movement", meta=(DisplayName="Late jump allowance"))
    static bool CoyoteJump(bool Grounded, double Now, double LastGrounded, double Grace, bool Spent)
    {
        return ((Grounded || ((Now >= LastGrounded) && ((Now - LastGrounded) <= FMath::Max(Grace, 0.0)))) && (!Spent));
    }

    /** Pass positive downward speed captured before landing. Charge only for speed over the safe limit. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|Movement", meta=(DisplayName="Safe fall threshold"))
    static double LandingDamage(double DownSpeed, double SafeSpeed, double DamagePer100, double Cap)
    {
        return FMath::Min(((FMath::Max((DownSpeed - FMath::Max(SafeSpeed, 0.0)), 0.0) / 100.0) * FMath::Max(DamagePer100, 0.0)), FMath::Max(Cap, 0.0));
    }

    /** Estimate time to peak under constant non-zero gravity. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|Movement", meta=(DisplayName="Time to jump apex"))
    static double JumpApex(double LaunchZ, double GravityZ, double GravityScale)
    {
        return (FMath::Max(LaunchZ, 0.0) / FMath::Max((FMath::Abs(GravityZ) * FMath::Abs(GravityScale)), 0.001));
    }

    /** Reduce speed above capacity and preserve a minimum walking pace. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|Movement", meta=(DisplayName="Encumbrance penalty"))
    static double OverloadSpeed(double WalkSpeed, double Weight, double Capacity, double FloorFraction)
    {
        return (FMath::Max(WalkSpeed, 0.0) * FMath::Clamp((1.0 - ((Weight - Capacity) / FMath::Max(Capacity, 1.0))), FMath::Clamp(FloorFraction, 0.0, 1.0), 1.0));
    }

    /** Increase alertness during visual contact and let it fade in cover. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|AI and detection", meta=(DisplayName="Suspicion build and decay"))
    static double SuspicionMeter(double Suspicion, bool Visible, double Gain, double Decay, double Delta)
    {
        return FMath::Clamp((Suspicion + ((Visible ? FMath::Max(Gain, 0.0) : (FMath::Max(Decay, 0.0) * -1.0)) * FMath::Max(Delta, 0.0))), 0.0, 1.0);
    }

    /** Require an occupied target, a concealed route and a suitable approach distance. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|AI and detection", meta=(DisplayName="Flank opportunity"))
    static bool CanFlank(double Distance, double NearLimit, double FarLimit, bool AllyEngaged, bool Exposed)
    {
        return ((((Distance >= NearLimit) && (Distance <= FarLimit)) && AllyEngaged) && (!Exposed));
    }

    /** Blend between calm and alert waits and add a signed time variation. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|AI and detection", meta=(DisplayName="Patrol pause by alertness"))
    static double PatrolWait(double CalmSeconds, double AlertSeconds, double Alertness, double Variation)
    {
        return FMath::Max((FMath::Lerp(CalmSeconds, AlertSeconds, FMath::Clamp(Alertness, 0.0, 1.0)) + Variation), 0.0);
    }

    /** Reject future timestamps, expired noises and already checked locations. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|AI and detection", meta=(DisplayName="Investigate recent noise"))
    static bool HearingMemory(double Now, double HeardAt, double Memory, bool AlreadyChecked)
    {
        return (((Now >= HeardAt) && ((Now - HeardAt) <= FMath::Max(Memory, 0.0))) && (!AlreadyChecked));
    }

    /** Check a single ingredient recipe at a crafting bench. Use whole item counts. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|HUD and inventory", meta=(DisplayName="Recipe availability"))
    static bool CraftReady(double Owned, double CostPerItem, double Quantity, bool AtBench)
    {
        return ((((CostPerItem > 0.0) && (Quantity > 0.0)) && (Owned >= (CostPerItem * Quantity))) && AtBench);
    }

    /** A negative balance indicates how much more currency the player needs. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|HUD and inventory", meta=(DisplayName="Purchase balance"))
    static double WalletLimit(double Balance, double UnitPrice, double Quantity, double Fee)
    {
        return (Balance - ((FMath::Max(UnitPrice, 0.0) * FMath::Max(Quantity, 0.0)) + FMath::Max(Fee, 0.0)));
    }

    /** Use a signed angle delta in degrees to position a marker relative to the centre of a ribbon. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|HUD and inventory", meta=(DisplayName="Compass marker position"))
    static double CompassOffset(double AngleDelta, double HalfFov, double Width)
    {
        return ((FMath::Clamp((AngleDelta / FMath::Max(HalfFov, 0.001)), -1.0, 1.0) * FMath::Max(Width, 0.0)) * 0.5);
    }

    /** Fade a damage overlay in below the chosen health threshold. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|HUD and inventory", meta=(DisplayName="Low health vignette"))
    static double LowHealthVignette(double Health, double Maximum, double StartFraction, double Strength)
    {
        return ((1.0 - FMath::Clamp((Health / FMath::Max((Maximum * FMath::Clamp(StartFraction, 0.0, 1.0)), 0.001)), 0.0, 1.0)) * FMath::Clamp(Strength, 0.0, 1.0));
    }

    /** Return 3 for gold, 2 for silver, 1 for bronze and 0 otherwise. Order time limits fastest first. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|Game systems", meta=(DisplayName="Time trial medal"))
    static double MedalTime(double Seconds, double Gold, double Silver, double Bronze)
    {
        return ((Seconds <= Gold) ? 3.0 : ((Seconds <= Silver) ? 2.0 : ((Seconds <= Bronze) ? 1.0 : 0.0)));
    }

    /** Increase the cost per death while keeping it affordable with a ceiling. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|Game systems", meta=(DisplayName="Escalating respawn cost"))
    static double RespawnCost(double BaseCost, double Deaths, double Step, double Ceiling)
    {
        return FMath::Clamp((BaseCost + (FMath::Max(Deaths, 0.0) * Step)), 0.0, FMath::Max(Ceiling, 0.0));
    }

    /** Return signed seconds against a personal best. Negative means ahead. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|Game systems", meta=(DisplayName="Race split comparison"))
    static double SplitDelta(double StartTime, double Now, double PersonalBest)
    {
        return (FMath::Max((Now - StartTime), 0.0) - PersonalBest);
    }

    /** A score win always ends play. A tie at time runs on when overtime is enabled. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|Game systems", meta=(DisplayName="End a timed match"))
    static bool RoundOver(double SecondsLeft, double Score, double Goal, bool Tied, bool Overtime)
    {
        return ((Score >= Goal) || ((SecondsLeft <= 0.0) && (!(Tied && Overtime))));
    }

    /** Check range, visibility and lock state before showing an interaction prompt. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|Interaction and puzzles", meta=(DisplayName="Interaction permission"))
    static bool InteractionGate(double Distance, double Reach, bool Visible, bool Busy, bool Locked)
    {
        return ((((Distance <= Reach) && Visible) && (!Busy)) && (!Locked));
    }

    /** Power a door only when exactly one plate is down and the circuit is live. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|Interaction and puzzles", meta=(DisplayName="Exactly one switch"))
    static bool SwitchPair(bool Left, bool Right, bool Powered)
    {
        return (((Left && (!Right)) || (Right && (!Left))) && Powered);
    }

    /** Calculate progress from elapsed seconds and reset the display on release or lost range. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|Interaction and puzzles", meta=(DisplayName="Hold to interact"))
    static double HoldProgress(double Elapsed, double Delta, double Duration, bool Held, bool InRange)
    {
        return ((Held && InRange) ? FMath::Clamp(((Elapsed + FMath::Max(Delta, 0.0)) / FMath::Max(Duration, 0.001)), 0.0, 1.0) : 0.0);
    }

    /** Fade fog above a valley floor over the specified height in cm. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|World and effects", meta=(DisplayName="Fog by altitude"))
    static double FogBlend(double Altitude, double FloorHeight, double FadeHeight, double Density)
    {
        return ((1.0 - FMath::Clamp(((Altitude - FloorHeight) / FMath::Max(FadeHeight, 1.0)), 0.0, 1.0)) * FMath::Max(Density, 0.0));
    }

    /** Use horizontal offsets from the centre. The whole player capsule must fit. */
    UFUNCTION(BlueprintPure, Category="UE5 Hub|World and effects", meta=(DisplayName="Circular safe zone"))
    static bool SafeZone(double OffsetX, double OffsetY, double ZoneRadius, double PlayerRadius)
    {
        return (((FMath::Square(OffsetX) + FMath::Square(OffsetY)) <= FMath::Square(FMath::Max((ZoneRadius - FMath::Max(PlayerRadius, 0.0)), 0.0))) && (ZoneRadius >= FMath::Max(PlayerRadius, 0.0)));
    }

};
