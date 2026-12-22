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

};
