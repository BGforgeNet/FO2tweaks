## Changelog

### Version 15.1

- Healing revision: treatment messages name who heals, using the game's own messages where they fit. The Healer perk only adds when the player's own skill is used.
- The Motion Scanner warnings from the highlight key [show](https://github.com/BGforgeNet/FO2tweaks/issues/131) the game's messages instead of "Error".
- Map hotkey:
  - Leaves in the car only when it is parked on the current map, or the current map is another entrance of its town, outside Arroyo. Otherwise, the party leaves on foot, and the car stays where it is.
  - Leaves on foot when the car is out of fuel, stolen, or about to be stolen in New Reno.
  - Leaving New Reno in the car no longer gets the car stolen.
  - Leaving in the car no longer leaves the trunk behind, or the car missing from the next map.
- Updated sfall to 4.5.2.

### Version 15.0

- Added charges to medical kits, on by default with healing revision: First Aid Kit, Doctor's Bag, Field Medic Kit and Paramedic's Bag have 10 charges each. Every attempted treatment spends one, and an empty kit is gone. Partial kits of the same kind can be combined by dropping one on the other in a hand.
- Added charges to the Super Tool Kit, on sfall only: 20 charges, one spent whenever using it makes a skill roll.
- Healing revision:
  - Fixed Doctor healing only 0-1 HP (plus the Healer bonus) unless both Doctor and First Aid were at 100%, introduced in v14: it now heals in proportion to both skills again.
  - A Doctor treatment of crippled limbs alone now takes an hour and counts as the day's treatment.
  - First Aid on a crippled target at full HP now says it can't help.
  - The "no chance" message no longer repeats during rest and travel.
  - A critter outside the party, made to use a kit by a script, uses its own skill instead of the party's best.
  - The Healer perk only adds to the player's own treatments.
- Fixed a molotov critical miss against a critter not starting a fire, introduced in v14.
- Updated sfall to 4.5.1.

### Version 14.7

- [Fixed](https://github.com/BGforgeNet/FO2tweaks/pull/127) intermittent issues with auto reload.

### Version 14.6

- [Fixed](https://github.com/BGforgeNet/FO2tweaks/issues/126) `no_drop_items_on_death` preventing the PC from dying in some cases.
- Updated sfall to 4.5.

### Version 14.5

[Fixed](https://github.com/BGforgeNet/FO2tweaks/issues/123) Fallout CE crashing on autoreload sometimes.

### Version 14.4

[Fixed](https://github.com/BGforgeNet/FO2tweaks/issues/122) every key functioning as town key on worldmap.

### Version 14.3

[Fixed](https://github.com/BGforgeNet/FO2tweaks/issues/121) level match not working for custom companions.

### Version 14.2

[Fixed](https://github.com/BGforgeNet/FO2tweaks/issues/120) AP rollover not working, introduced in v14.

### Version 14.1

Fixed: wrong ammo damage mod displayed, introduced in v14.

### Version 14

Rewritten in TSSL.

- Fix: alternative Gigolo implementation actually works.

### Version 13

- [Changed](https://forums.bgforge.net/viewtopic.php?t=129) damage formula implementation.
- Fix: autodoors will [no longer](https://github.com/BGforgeNet/FO2tweaks/issues/116) close stuck doors in Vault City.
- Fix: carry weight will reset back to normal if unlimited is disabled in the ini.

### Version 12.24

- Sfall updated to 4.4.8.

### Version 12.23

- Added option to [autoclose doors](https://github.com/BGforgeNet/FO2tweaks/issues/112).
- Sfall updated to 4.4.7.

### Version 12.22

- Using map hotkey to leave a random encounter while having a car [no longer causes](https://github.com/BGforgeNet/FO2tweaks/issues/111) next encounter to be skipped.
- Sfall updated to 4.4.5.1.

### Version 12.21

Added [Action Points rollover](https://github.com/BGforgeNet/FO2tweaks/?tab=readme-ov-file#action-points-rollover)
component.

### Version 12.20

- Tapping current HP hotkey now [also shows](https://github.com/BGforgeNet/FO2tweaks/issues/108) max (only for party and
  out of combat).
- Sfall updated to 4.4.4.

### Version 12.19

[Fixed](https://github.com/BGforgeNet/FO2tweaks/issues/107) Living Anatomy from Healing revision missing PDA message,
and occasionally crashing game.

### Version 12.18

[Fixed](https://github.com/BGforgeNet/FO2tweaks/issues/106) companions appearance changes on death in "no drop items"
component.

### Version 12.17

- If Molotov fire damage is enabled, burning death animation is enabled automatically as well.
- Sfall updated to 4.4.3.1.

### Version 12.16

- Fixed Unlimited Party doing unnecessary charisma boosts in some dialogs.
- Sfall updated to 4.4.2.

### Version 12.15

- Really ensured that instant death criticals inflict at least 1 point of damage.

### Version 12.14

- Ensured that instant death criticals inflict at least 1 point of damage.

### Version 12.13

- Fixed incorrect PID for homemade grenade from EcCo, added flares to the list of weapons allowed to target a hex.
- Sfall updated to 4.3.8.

### Version 12.12

- Fixed Improved Grenades in conjuction with other mods sometimes
  [causing](https://github.com/BGforgeNet/FO2tweaks/issues/98) party members to attack PC.
- Sfall updated to 4.3.8.

### Version 12.11

- Fixed unlimited party [giving](https://github.com/BGforgeNet/FO2tweaks/issues/96) free charisma points to PC with
  CHA 1.
- Sfall updated to 4.3.7.

### Version 12.10

- Sfall updated to 4.3.5.
- Fixed light level compatibility with Sonora.
- HP over head now can be displayed on key tap.

### Version 12.9

- Fixed light level tweak being always enabled.
- Sfall updated to 4.3.3.1.
- Allowed to disable custom map keys by setting value to 0.
- Cosmetic: several components would print initalization messages to debug.log even when disabled, that is fixed.

### Version 12.8

- Updated sfall to 4.3.2.
- Default ammo values for damage mod moved from config to code.
- Fixed message when using First Aid.
- Grenade mod included homemade grenade from EcCo by default.
- Grenade mod sets output CtH properly for better compatibility with other mods.

### Version 12.7

- Updated sfall to 4.3.0.2.
- More descriptive healing revision messages.
- Completed Italian, French, Portuguese, Polish translations.

### Version 12.6

Updated sfall to 4.3.0.1.

### Version 12.5

- Fixed level up match not working for Skynet.
- Pulse grenades can also be thrown onto empty hexes.
- Healing revision no longer allows to heal corpses (!).
- Unlimited trunk now supports EtTu's moto.
- Updated sfall to 4.3.

### Version 12.4

- Fixed max knockback being [always limited to 0](https://forums.bgforge.net/viewtopic.php?f=26&p=888) regardless of
  actual setting value.

### Version 12.3

- Fixed ammobox [not updating](https://forums.bgforge.net/viewtopic.php?f=26&p=861) when using red button to switch
  hands.
- Updated sfall to 4.2.8.1.

### Version 12.2

- Disabled automatic cursor by default.
- Added a note about enabling `UseFileSystemOverride` in `ddraw.ini` for Run Speed component.

### Version 12.1

- Fixed Healing Revision not accounting for items bonuses for First Aid.
- Healing Revision now also takes into account Healer perk, adding 2 HP per heal per perk level.
- Updated sfall to 4.2.5.1.

### Version 12

- Minimal light level is no longer enabled by default.
- Fixed HP being displayed for invisible critters.
- Speed up component makes HP counters instant, really.
- More robust check for worldmap key in Modoc shitter.
- Added auto cursor component.
- Grenades CtH now ignores armor class from all sources, not just armor.
- Added area attack for grenades.
- Added support for Sonora grenades and traps to highlighting.
- Town map key now works consistently on world map as well.
- Hotkeys in ini are now in human readable format.

### Version 11.2

- More robust damage mod: make sure correct `ddraw.ini` settings are correct and ammo modifiers are not reset by other
  mods.
- If fog of war is enabled, don't display HP for critters in the fog.
- Minor optimizations.

### Version 11.1

- Fixed knockback limit and no dropping items on death not working due to missing scripts.
- Fixed quicksave/quickload shortcuts getting stuck.

### Version 11

- Fixed being able to walk through watched doors when autodoors is disabled.
- Fixed attacker self-damage calculation in damage mod.
- Fixed being unable to use 'j' key when naming savegames.
- Fixed auto reload for solar scorcher.
- Fixed unlimited party setting not working for Dogmeat.
- Re-added party run speed component.
- Added Nirran's tweak for avoiding items being dropped on death.
- Allowed to limit knockback instead of disabling it completely.
- Re-added translations.
- Fixed savegame corruption under certain condition.

### Version 10

- Remapped some keys that were conflicting with [Party Orders](https://github.com/BGforgeNet/Fallout2_Party_Orders).
- Replaced free Night Vision with minimal light level.
- Ammobox will only show up for guns with ammo.
- Restored general speedup component.
- Fixed bug with Robobrain still checking party limit.
- Packed into `.dat`.

### Version 9.4

- Fixed bug with combat difficulty multiplier being applied to player damage.
- Added an option to decouple AI difficulty from damage difficulty.
- Fixed a number of issues related to perks (only dude is allowed to have them) in damage mod and healing revision.
- Remapped G to center on dude.

### Version 9.3

- Fixed living anatomy granted when healing revision is disabled.

### Version 9.2

- Fixed a mistake in damage mod's critical level calculation.

### Version 9.1

- Fixed incorrect damage calculation on critical.

### Version 9

- Massive overhaul with compatibility in mind. Now featuring only fully pluggable components.
- Removed inventory filter.
- Removed burst control (merged into [Party Orders](https://github.com/BGforgeNet/Fallout2_Party_Orders)).
- Removed unrestricted party AI.
- Removed general speedup and run speed.
- Removed silence fake reload.
- Removed stretch game plot.
- Removed oxygen tank radon protection.
- Removed Kaga component.
- Added ammobox.
- Added autodoors.
- Added auto reload.
- Added damage mod.
- Added healing overhaul.
- Added expanded highlighting.
- Added HP over head.
- Added keymap.
- Added light level component.
- Added town map hotkey.
- Added workaround for party killing Modoc brahmin.
- Added party level matching.
- Improved unlimited party.

### Version 8

- Added "Map hotkey" component.
- Re-enabled Molotov cocktail component.
- Fixed installation when `fallout.cfg` is missing.
- Fixed missing speedup settings when installed on old sfall version.

### Version 7.1

- Disabled Molotov cocktail temporarily, until sfall 4.0 is out.

### Version 7

- Fixed Molotov cocktail not exploding.
- Upgraded sfall to 3.8.3.

### Version 6

- Added "Disable Kaga" component.
- Added "Disable Knockback" component.
- Upgraded sfall to 3.7.4.
- Various under-the-hood changes for stability and reliability.
- Added combat speed increase to "general speedup" component.
- Added Russian translation for installation routine.
- Fixed Miria shotgun wedding/rape getting stuck.
- Don't require starting new game for "unlimited carry weight".

### Version 5

- Added unrestricted party AI component.
- Expanded component "run speed" to include party.
- Added component "stretch plotline".
- Added component "oxygen tank protects from radon".
- Enabled speed options in HRP as well.
- Specified license.
- Added "no scope penalties" component.
- Fixed uninstallation procedure to ensure there are no leftovers.
- Ensured that proto files get read-only attribute.
- Fixed installation on non-RP environments.
- Removed binary files from original game, instead implement a routine to extract them at install time.
- Moved level 5 and carry weight to game's beginning.

### Version 4

- Allowed carry weight of 9999.
- Added "general speedup" component.
- Updated sfall to version 3.7b.

### Version 3

- Fixed bug when enemies didn't receive same grenade CtH boost.
- Fixed bug with grenade CtH when Sfall wasn't installed previously.

### Version 2

Added "no burst" component.

### Version 1

Iinitial release.
