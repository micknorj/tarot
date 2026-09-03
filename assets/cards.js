(function (root, factory) {
  const cards = factory();

  if (typeof module === "object" && module.exports) {
    module.exports = cards;
  } else {
    root.ARCANA_CARDS = cards;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function freezeReading(value) {
    return Object.freeze({
      ...value,
      synthesis: Object.freeze({ ...value.synthesis })
    });
  }

  function card(id, number, symbol, name, basis, reading) {
    return Object.freeze({
      id,
      number,
      symbol,
      name,
      sourceNotes: Object.freeze({ tradition: "Rider–Waite–Smith", basis }),
      reading: freezeReading(reading)
    });
  }

  const cards = [
    card(
      "fool", "0", "✧", "The Fool",
      "A figure steps into a new journey with openness and little baggage, while the cliff keeps risk visible. The symbolic core is beginning, freedom, trust, and the need for awareness.",
      {
        single: "You are closer to a beginning than to an ending. The path will not explain itself before you step onto it, and that is part of what this card asks you to accept. Move with an open mind, but not with your eyes closed. One sincere step is enough for now; let experience show you what the next one should be.",
        situation: "A new chapter is opening, and you are still learning its shape. There is freedom here, but also uncertainty; you will understand more by entering the experience than by studying it from the edge.",
        obstacle: "The danger is at either extreme: waiting so long that nothing begins, or rushing forward simply because movement feels exciting. Neither hesitation nor impulse should make the choice for you.",
        direction: "Take the first step that you can stand behind. Keep the obvious risks in view, travel lightly, and leave yourself room to change course as you learn more.",
        synthesis: {
          situation: "You are standing at the edge of something new, and not every detail is meant to be settled in advance",
          obstacle: "what can spoil the beginning is either fear of starting or haste that ignores what is plainly in front of you",
          direction: "choose one honest first step, stay aware, and let the road teach you the rest"
        }
      }
    ),
    card(
      "magician", "I", "∞", "The Magician",
      "The Magician stands before the tools of the four suits, joining intention with available resources. The symbolic core is skill, will, focus, and effective use of what is already at hand.",
      {
        single: "You already have more to work with than you may be giving yourself credit for. Skill, information, influence, or opportunity is close at hand; the question is whether you will gather it into one clear intention. Stop waiting to feel completely prepared. Choose the result that matters most, use what is available well, and let your actions speak before your confidence has to.",
        situation: "You have real influence over what happens next. The necessary pieces are not all somewhere in the future; several of them are already in your hands, waiting to be used together.",
        obstacle: "Your strength is being scattered. Too many aims, too much performance, or confidence without follow-through can make genuine ability look weaker than it is.",
        direction: "Name the outcome clearly, bring the useful tools together, and work in sequence. Do less at once, but make each move intentional and visible.",
        synthesis: {
          situation: "You have useful ability and resources within reach, and this situation is more workable than it first appears",
          obstacle: "your advantage fades when attention is divided or when appearance takes the place of execution",
          direction: "gather what you already have around one clear intention and let consistent action carry it forward"
        }
      }
    ),
    card(
      "high-priestess", "II", "☾", "The High Priestess",
      "The High Priestess sits between contrasting pillars before a veil, holding partially concealed sacred knowledge. The symbolic core is intuition, hidden information, restraint, and insight that emerges through quiet attention.",
      {
        single: "Not everything important is ready to be seen yet. You may already sense that there is more beneath the surface, but this is not the moment to fill the gaps with guesses. Listen closely, notice what is not being said, and verify what can be verified. Your intuition is useful here when it makes you more observant—not when it asks you to treat a feeling as proof.",
        situation: "Part of the truth is still quiet or concealed. The situation will reveal more if you give it enough space instead of demanding an immediate conclusion.",
        obstacle: "Fear, hope, or secrecy can imitate intuition when the facts are incomplete. The difficulty is knowing whether the inner voice is showing you something real or merely echoing what you already expect.",
        direction: "Hold your position a little longer. Observe, ask the question that matters, and commit only when your inner sense and the available facts stop contradicting each other.",
        synthesis: {
          situation: "There is more beneath the surface than has been openly shown, and patience will reveal what pressure cannot",
          obstacle: "the unclear space can easily be filled by fear, wishful thinking, or secrecy that looks like intuition",
          direction: "stay observant, verify what you can, and wait to commit until instinct and evidence begin to agree"
        }
      }
    ),
    card(
      "empress", "III", "♀", "The Empress",
      "The Empress is surrounded by cultivated abundance, flowing water, grain, and Venus symbolism. The symbolic core is fertility in the broad sense: growth, care, creativity, receptivity, and material nourishment.",
      {
        single: "Something in your life wants to grow, and it will respond better to care than to pressure. Give it time, attention, comfort, and the practical support it actually needs. There is no virtue in making every good thing difficult. Let yourself receive as well as give, and remember that healthy nurturing includes boundaries; growth needs room, not constant control.",
        situation: "You are in a fertile period for creating, strengthening, or caring for something that can become more substantial. What receives steady attention now is likely to show it later.",
        obstacle: "You may be giving too much, expecting growth too quickly, or caring so closely that the thing has no room to develop on its own. Exhaustion is not proof of devotion.",
        direction: "Feed what is genuinely alive. Give it consistent care, protect enough space for yourself, and allow progress to come through cultivation rather than force.",
        synthesis: {
          situation: "There is real potential for growth here, especially where care and consistency are already present",
          obstacle: "the risk is overgiving, overprotecting, or demanding visible results before the roots have had time to take hold",
          direction: "nourish what is alive, keep your boundaries, and let steady care do the work that pressure cannot"
        }
      }
    ),
    card(
      "emperor", "IV", "♜", "The Emperor",
      "The Emperor is enthroned in a severe landscape with symbols of rulership and order. The symbolic core is structure, authority, boundaries, stability, responsibility, and disciplined leadership.",
      {
        single: "This situation needs a firmer shape. Decide what is yours to manage, what the rules are, and where the line must be drawn. Consistency will protect you better than changing your answer every time pressure rises. Be clear and steady, but do not confuse leadership with control; structure should make the situation safer and more workable, not merely make you feel powerful.",
        situation: "Order, responsibility, and clear boundaries are becoming central. The situation can stabilize, but only if someone is willing to define what holds and what does not.",
        obstacle: "Rigidity is the shadow here. A rule that once created safety can become a cage if pride or fear makes it impossible to adjust when the facts change.",
        direction: "Set the boundary, make the expectation plain, and follow through consistently. Keep enough flexibility to correct the structure when reality shows you that it needs correction.",
        synthesis: {
          situation: "This situation is asking for structure, responsibility, and boundaries that people can actually rely on",
          obstacle: "the same structure becomes a problem if fear or pride turns steadiness into rigidity",
          direction: "make the rules clear, follow through consistently, and keep enough flexibility to correct what no longer serves the purpose"
        }
      }
    ),
    card(
      "hierophant", "V", "✢", "The Hierophant",
      "The Hierophant appears as a formal spiritual teacher before followers, emphasizing transmitted knowledge and established forms. The symbolic core is tradition, institutions, teaching, shared values, and guidance through an accepted framework.",
      {
        single: "You do not need to invent your way through this alone. There is value in a method, teacher, tradition, or body of experience that has already been tested by others. Learn the form before you reject it. Once you understand why the rule exists, you can decide which part deserves your respect and which part has become habit without meaning.",
        situation: "An established path, institution, mentor, or shared set of values has something useful to offer here. The answer may be less about originality and more about learning the framework properly.",
        obstacle: "The problem begins when respect turns into obedience without thought, or when rebellion becomes automatic simply because something is traditional. Either reaction can keep you from learning what is actually useful.",
        direction: "Find the reliable source, ask how the practice works and why, then make a conscious choice about what to follow. Keep the wisdom; do not surrender your judgment.",
        synthesis: {
          situation: "There is tested knowledge available to you, and you may not need to solve this from first principles",
          obstacle: "blind obedience and automatic rebellion are equally capable of hiding what is genuinely useful",
          direction: "learn the established method well enough to understand it, then choose consciously what deserves to remain"
        }
      }
    ),
    card(
      "lovers", "VI", "♡", "The Lovers",
      "The Lovers shows a pair beneath an angelic presence, linking attraction with conscious union and moral choice. The symbolic core is relationship, alignment, values, intimacy, and choices that reveal what matters most.",
      {
        single: "This card is asking about alignment more than romance. A bond, choice, or commitment is showing you what you truly value by asking you to live it, not merely name it. Attraction can be powerful, but the clearer question is whether honesty, reciprocity, and responsibility can survive after the first emotion settles. Choose the path you can still respect when the moment is less intense.",
        situation: "A relationship or meaningful choice is bringing your values into the open. What matters now is not only what you want, but whether the connection or decision fits the person you intend to be.",
        obstacle: "Desire can make incompatibility easy to excuse, while fear of losing something can keep you from stating what you need. The obstacle is any gap between what you say matters and what you are accepting in practice.",
        direction: "Be honest about the value at stake. Speak plainly, look for reciprocity rather than fantasy, and choose the commitment that does not require you to betray your own standards.",
        synthesis: {
          situation: "A relationship or choice is asking whether your actions truly match the values you claim as your own",
          obstacle: "strong emotion can blur incompatibility or make you tolerate what you would normally know is not right for you",
          direction: "choose with honesty, look for reciprocity, and commit only where your values can remain intact"
        }
      }
    ),
    card(
      "chariot", "VII", "➶", "The Chariot",
      "The Charioteer holds opposing forces under one direction rather than by visible reins. The symbolic core is will, discipline, purposeful movement, control of competing impulses, and victory through direction.",
      {
        single: "You have enough force to move; what you need is a direction strong enough to gather it. Competing goals, emotions, or demands will keep pulling against one another until you decide what matters most. Choose the destination, set the pace, and refuse distractions that ask you to prove yourself by moving faster. Momentum becomes power only when you are still steering it.",
        situation: "There is movement, ambition, and enough energy to make real progress. The situation can advance quickly once the competing parts are pointed toward the same destination.",
        obstacle: "Your effort is fighting itself. Too many priorities, reactive decisions, or a need to win every small battle can drain the very momentum you are trying to build.",
        direction: "Decide what victory actually means in this matter. Align your time and effort behind it, keep the pace under control, and stop feeding conflicts that do not move you closer.",
        synthesis: {
          situation: "There is enough energy and momentum here to move the situation forward in a meaningful way",
          obstacle: "the real drag comes from competing priorities or from spending strength on battles that do not serve the destination",
          direction: "choose what winning means, align your effort behind it, and keep control of the pace"
        }
      }
    ),
    card(
      "strength", "VIII", "♌", "Strength",
      "A calm figure gently handles a lion beneath an infinity symbol. The symbolic core is courage, compassion, patience, self-command, and strength expressed through steadiness rather than domination.",
      {
        single: "You do not need to become harder to handle this. The stronger position is the one from which fear, anger, or pride no longer gets to choose your next move. Stay present, speak firmly, and use only as much force as the moment truly requires. Patience is not weakness here; it is proof that you can hold your ground without losing command of yourself.",
        situation: "This situation is testing your composure more than your power. You already have enough strength; what matters is whether you can use it without letting emotion take the reins.",
        obstacle: "A reaction may feel satisfying before it is useful. Anger, defensiveness, or the need to dominate can turn a manageable difficulty into a struggle over pride.",
        direction: "Slow your response enough to remain in charge of it. Be clear about the boundary, stay compassionate where you can, and use firmness without turning it into punishment.",
        synthesis: {
          situation: "You have enough strength for this, but the moment is asking for self-command rather than a louder show of force",
          obstacle: "the real risk is letting anger, fear, or pride turn your power into a reaction",
          direction: "stay steady, hold the boundary, and use only the force that the situation genuinely needs"
        }
      }
    ),
    card(
      "hermit", "IX", "✦", "The Hermit",
      "The Hermit stands apart holding a lantern, emphasizing solitary discernment and a light that illuminates only the next portion of the path. The symbolic core is introspection, prudence, wisdom, distance, and inner guidance.",
      {
        single: "There are too many voices around this question, and yours has become difficult to hear among them. Step away from the pressure long enough to notice what remains true when nobody is asking you to perform, explain, or decide on their schedule. You do not need total isolation; you need enough quiet to recover your own judgment. When the answer becomes simple again, return and act on it.",
        situation: "You are entering a period where distance and reflection can clarify more than additional discussion. The next useful insight is likely to come from fewer inputs, not more.",
        obstacle: "Withdrawal can become its own hiding place. If you already know the answer but keep thinking because action feels uncomfortable, solitude is no longer serving clarity.",
        direction: "Create deliberate quiet, review what you actually know, and separate your conclusion from other people's expectations. Once the same answer remains after the noise settles, trust yourself enough to move.",
        synthesis: {
          situation: "You need enough distance from other people's noise to hear your own judgment clearly again",
          obstacle: "reflection stops helping when it becomes a way to postpone a decision you already understand",
          direction: "step away, simplify what you know, and return to action once the answer remains steady in the quiet"
        }
      }
    ),
    card(
      "wheel-of-fortune", "X", "◉", "Wheel of Fortune",
      "The wheel is surrounded by figures of movement, ascent, and descent. The symbolic core is cycles, changing conditions, timing, fortune, and forces larger than individual control.",
      {
        single: "The conditions around you are moving. Some of that change is outside your control, which means holding tighter to the old arrangement will not necessarily make it safer. Notice what is turning in your favor, what is slipping away, and where timing matters more than force. You cannot command the whole wheel, but you can choose how prepared you are when your position on it changes.",
        situation: "The circumstances are shifting, and the old pattern cannot be assumed to continue unchanged. Timing, chance, or outside forces are becoming more important than they were before.",
        obstacle: "The obstacle is treating a temporary condition as permanent—whether it is good or bad. Complacency during an upswing and despair during a downturn can both make you miss the next opening.",
        direction: "Stay responsive. Protect what matters, keep enough flexibility to move with changing conditions, and take the opening when it becomes real instead of demanding that it arrive on your preferred schedule.",
        synthesis: {
          situation: "The conditions around you are turning, and the pattern you have relied on is not fixed",
          obstacle: "what makes this harder is the temptation to treat today's position as though it will last forever",
          direction: "stay flexible, protect what matters, and be ready to use the opening when the timing genuinely changes"
        }
      }
    ),
    card(
      "justice", "XI", "⚖", "Justice",
      "Justice holds scales and a sword, presenting balance alongside decisive judgment. The symbolic core is fairness, truth, accountability, cause and effect, and decisions made from evidence and principle.",
      {
        single: "This card brings the question back to what is true, fair, and proportionate. Set aside the version that flatters you and the version that condemns you; look at the evidence, the agreement, and the consequence that actually belongs to each choice. Be willing to own your part without carrying what belongs to someone else. A clean decision comes from applying the same standard even when the answer is inconvenient.",
        situation: "Facts, consequences, agreements, or accountability are central now. The situation becomes clearer when it is examined by a consistent standard rather than by mood or loyalty.",
        obstacle: "Bias is the difficult part—especially the kind that feels like certainty because it protects what you already want. Selective facts or uneven standards will make the decision harder to defend later.",
        direction: "Gather the relevant facts, state the standard you intend to use, and apply it evenly. Correct what is yours to correct, document what matters, and leave the rest where it belongs.",
        synthesis: {
          situation: "This situation wants a clear look at facts, consequences, and what each person is actually responsible for",
          obstacle: "the judgment becomes unreliable when preference, guilt, or loyalty changes the standard from one side to the other",
          direction: "use one fair standard, own your part, and make the decision you can still defend when the emotion has passed"
        }
      }
    ),
    card(
      "hanged-man", "XII", "⟡", "The Hanged Man",
      "The Hanged Man is suspended voluntarily in an inverted posture with a calm expression and halo. The symbolic core is pause, surrender of control, changed perspective, sacrifice, and insight gained by stopping ordinary movement.",
      {
        single: "For now, pushing harder is unlikely to give you a better answer. The useful movement is a pause long enough to see what your usual angle has been hiding. Let go of the need to control the timing, turn one important assumption around, and notice what becomes visible from there. This pause is not surrendering your life to chance; it is choosing not to waste force on a view that is no longer helping you.",
        situation: "Progress has slowed for a reason. You are being given—or forced into—a different vantage point, and the value of this period lies in what you can see once ordinary momentum stops.",
        obstacle: "The difficulty is resisting the pause so fiercely that you remain trapped inside the same perspective. Sacrifice without insight becomes needless suffering; waiting without reflection becomes stagnation.",
        direction: "Stop trying to make the old approach move. Ask what assumption needs to be reversed, what control can be released for now, and what you can learn before you resume action.",
        synthesis: {
          situation: "The pause around this situation is creating a chance to see it from an angle that ordinary momentum kept hidden",
          obstacle: "fighting the pause or suffering through it without changing perspective only keeps the same problem in place",
          direction: "release the old angle for a moment, question one central assumption, and let the next move come from what you can finally see"
        }
      }
    ),
    card(
      "death", "XIII", "✦", "Death",
      "Death advances while figures of different ranks face an unavoidable transition; a distant sun rises beyond the scene. The symbolic core is ending, transition, release, transformation, and clearing space for what follows. It is not treated as a literal prediction of death.",
      {
        single: "Something has reached its ending, even if part of you still wants to preserve its old shape. The work now is not to make the ending prettier; it is to recognize it clearly, close what needs closing, and stop feeding what has already run its course. Grief, relief, and uncertainty can all exist in the same transition. This card speaks of endings and transformation—it is not a literal prediction of physical death.",
        situation: "A chapter, identity, arrangement, or way of doing things is reaching the point where it cannot honestly continue in the same form. The transition may be uncomfortable, but it also clears space.",
        obstacle: "The strongest resistance comes from trying to keep the appearance of continuity after the substance has already changed. Holding on can prolong the difficulty without restoring what was there before.",
        direction: "Name what is truly over. Finish the necessary goodbye, obligation, or cleanup, then direct your energy toward what can live beyond this ending instead of rebuilding the old form out of fear.",
        synthesis: {
          situation: "A real ending is present here, and the old form no longer has enough life to justify being carried forward unchanged",
          obstacle: "what makes the transition heavier is trying to preserve the appearance of something whose substance has already changed",
          direction: "acknowledge the ending, close it properly, and make room for what can begin once you stop feeding what is over"
        }
      }
    ),
    card(
      "temperance", "XIV", "⚗", "Temperance",
      "Temperance pours between vessels while standing between land and water, suggesting measured combination and a path toward balance. The symbolic core is moderation, integration, patience, accommodation, and blending parts into a workable whole.",
      {
        single: "The answer here is unlikely to live at either extreme. What works will come from adjusting the mixture—less of what overwhelms you, more of what is missing, and enough patience for the new balance to settle. Do not confuse moderation with indecision. You are not being asked to stand in the middle forever; you are being asked to combine the right parts until the whole becomes workable.",
        situation: "Different needs, people, or priorities can be brought into a more sustainable arrangement. The situation improves through measured adjustment rather than a dramatic swing to one side.",
        obstacle: "Extremes are making the problem louder. Overcorrecting, rushing the process, or expecting one ingredient to solve everything can keep destabilizing the balance you are trying to build.",
        direction: "Change the proportion, not the whole world at once. Reduce what is excessive, strengthen what is missing, and give the new arrangement enough time to show whether it can hold.",
        synthesis: {
          situation: "There is a workable balance available, but it will come through careful adjustment rather than an all-or-nothing move",
          obstacle: "the problem grows whenever you overcorrect, rush the process, or expect one solution to carry everything",
          direction: "change the proportions gradually, strengthen what is missing, and give the new balance time to prove itself"
        }
      }
    ),
    card(
      "devil", "XV", "⛓", "The Devil",
      "The Devil shows human figures loosely chained beneath an imposing figure, emphasizing bondage that is powerful but not necessarily absolute. The symbolic core is attachment, compulsion, material fixation, shame, temptation, and patterns that surrender agency.",
      {
        single: "Look closely at the part of this situation that keeps pulling you back even when you know the cost. The hold may come from habit, desire, fear, status, shame, or a dependency that gives quick relief while taking more from you over time. Do not call the pattern inevitable. Once you can name what it gives you and what it takes, you can begin choosing differently; if the pattern involves addiction, coercion, or danger, real-world support matters more than symbolism.",
        situation: "A repeating attachment has more influence over your choices than you are comfortable admitting. The pattern may feel familiar or rewarding in the short term, which is exactly why it has been difficult to leave.",
        obstacle: "Shame and denial both strengthen the chain. If you treat the pattern as proof that you are powerless, or refuse to name the reward that keeps you returning to it, the cycle stays difficult to interrupt.",
        direction: "Name the exchange honestly: what do you get from this pattern, and what does it cost you? Reclaim one concrete choice that weakens its hold, and seek real-world support when the issue involves addiction, coercion, abuse, or immediate risk.",
        synthesis: {
          situation: "A repeating attachment or dependency is shaping your choices more than you want it to",
          obstacle: "shame, denial, or the short-term reward of the pattern can make the chain feel more permanent than it is",
          direction: "name the exchange honestly, reclaim one real choice, and use practical support where the situation is bigger than reflection alone"
        }
      }
    ),
    card(
      "tower", "XVI", "ϟ", "The Tower",
      "A struck tower loses its crown as figures fall from a structure disrupted from above. The symbolic core is sudden disruption, revelation, collapse of unstable structures, shock, and truth that can no longer be contained.",
      {
        single: "Something that looked stable is showing you where it was never truly secure. The first instinct may be to save the whole structure, but that can waste precious energy if the foundation itself has failed. Protect what is genuinely valuable, let the false part fall, and deal with the facts that are now impossible to ignore. The disruption may be sharp; your power lies in what you refuse to rebuild on the same weakness.",
        situation: "A disruption, revelation, or sudden change is exposing a weakness that could no longer remain hidden. The old arrangement may not survive intact, but the truth gives you better material to work with.",
        obstacle: "The obstacle is spending all your strength defending appearances or trying to restore the exact structure that created the instability. Shock can also push you into rebuilding too quickly before you understand what failed.",
        direction: "Stabilize what matters first. Accept the fact that has been revealed, remove what is no longer sound, and rebuild only after you understand the weakness that brought the structure down.",
        synthesis: {
          situation: "A weakness that could no longer stay hidden is being exposed, and the old arrangement may not remain intact",
          obstacle: "the greatest waste would be using all your strength to defend the appearance of stability or to rebuild the same flaw immediately",
          direction: "protect what truly matters, face the revealed fact, and rebuild from a foundation that can actually hold"
        }
      }
    ),
    card(
      "star", "XVII", "✷", "The Star",
      "A figure pours water beneath a large star and smaller stars in an open landscape. The symbolic core is hope, renewal, openness, guidance, restoration, and trust rebuilt after difficulty.",
      {
        single: "You do not need to force hope into something grand. This card is quieter than that. It asks you to notice that recovery is still possible, then to support it with small acts you can repeat. After disappointment or strain, return to what makes you feel honest, clear, and connected to a longer horizon. Hope becomes trustworthy when your daily choices give it somewhere to live.",
        situation: "The atmosphere is beginning to clear after difficulty. There is room for healing, renewed confidence, or a more hopeful direction, even if the full result is not here yet.",
        obstacle: "The challenge is either refusing hope because you were hurt before, or expecting hope alone to repair what still needs practical care. Recovery becomes fragile when it has no routine beneath it.",
        direction: "Choose one thing that restores you and make it repeatable. Be open about what you need, protect the progress already made, and let confidence return through evidence rather than pressure.",
        synthesis: {
          situation: "The difficult weather is beginning to clear, and there is genuine room for renewal even if the whole answer has not arrived",
          obstacle: "hope becomes fragile when disappointment makes you reject it entirely or when you expect it to do the work that steady care still requires",
          direction: "give renewal a practical form through small repeatable choices and let confidence return from what you can actually sustain"
        }
      }
    ),
    card(
      "moon", "XVIII", "☽", "The Moon",
      "A moonlit path runs between towers while a dog, wolf, and emerging creature suggest instinct, uncertainty, and distorted perception. The symbolic core is ambiguity, fear, illusion, intuition, hidden factors, and navigation with incomplete information.",
      {
        single: "The feeling around this question is louder than the evidence. Some of what you sense may matter, but fear and imagination can also fill empty space very convincingly. Slow the story down. Separate what you know, what you suspect, and what you are afraid might be true; then investigate before you make a choice that is hard to undo. Intuition can point toward a question, but it should not be asked to serve as proof by itself.",
        situation: "The picture is incomplete, and uncertainty is amplifying emotion. Important details may still be hidden, misunderstood, or simply unavailable for now.",
        obstacle: "Fear, projection, rumor, or wishful thinking is trying to complete the picture before the facts can. Once a story takes hold, every new detail can start looking like confirmation.",
        direction: "Return to what is verified. Ask directly where you can, wait for missing information when you must, and postpone irreversible choices if they still depend mainly on assumptions.",
        synthesis: {
          situation: "The picture is incomplete, and uncertainty is making emotion feel more certain than the evidence allows",
          obstacle: "fear, projection, rumor, or wishful thinking can fill the missing pieces so neatly that the story begins to look like fact",
          direction: "separate what is verified from what is imagined, investigate what you can, and delay irreversible choices that still rest on assumptions"
        }
      }
    ),
    card(
      "sun", "XIX", "☉", "The Sun",
      "A radiant sun shines over a joyful child and sunflowers, emphasizing openness and vitality. The symbolic core is clarity, joy, success, confidence, warmth, visibility, and life-giving energy.",
      {
        single: "There is less reason to hide, complicate, or second-guess what is already working. This card favors openness: let the truth be visible, let progress be acknowledged, and allow yourself to enjoy what has genuinely gone well. Confidence is deserved when it stays connected to reality. Keep the next step simple, share the light where it helps, and do not create a problem merely because calm feels unfamiliar.",
        situation: "Conditions are becoming clearer, warmer, and more supportive. Progress or recognition is easier to see because less is hidden and the direction is more straightforward.",
        obstacle: "The shadow is overconfidence or the pressure to keep everything positive. Good conditions can create blind spots when you stop checking the details simply because the overall picture feels bright.",
        direction: "Use the favorable conditions openly. Celebrate what is real, make the next move without unnecessary complexity, and keep enough attention on the facts that confidence stays well grounded.",
        synthesis: {
          situation: "The situation is becoming clearer and more supportive, and there is something real here that deserves to be enjoyed or acknowledged",
          obstacle: "the bright mood can still create blind spots if confidence turns into carelessness or if difficulty is pushed out of sight just to keep things positive",
          direction: "use the good conditions, keep the next step simple, and let confidence remain anchored to what is actually true"
        }
      }
    ),
    card(
      "judgement", "XX", "♩", "Judgement",
      "Figures rise in response to a trumpet call, representing awakening and response to a larger summons. The symbolic core is reckoning, renewal, evaluation, calling, accountability, and a decisive response after review.",
      {
        single: "You have looked back long enough to know what the lesson is. Now the question is whether you will answer it. Review the past honestly, own what belongs to you, make the correction that still matters, and stop reopening the same case once the truth is clear. This is not a call to punish yourself. It is a call to live by a better standard because you finally understand why the old one was not enough.",
        situation: "Past choices, results, or unfinished matters are returning for review. The point is not to drag you backward, but to make the next stage impossible to enter unconsciously.",
        obstacle: "Guilt, defensiveness, or endless self-analysis can keep review from becoming change. Once the lesson is already visible, more judgment may simply become another way to avoid acting on it.",
        direction: "State the lesson plainly. Repair what can still be repaired, accept what cannot be changed, and choose the standard you will follow from here without putting yourself on trial every day.",
        synthesis: {
          situation: "The past is returning for an honest review because the next stage needs you to understand what the previous one actually taught you",
          obstacle: "guilt, defensiveness, or endless self-judgment can keep the lesson trapped in reflection instead of letting it change your behavior",
          direction: "name the lesson, make the correction that still matters, and move forward under a standard you are prepared to live by"
        }
      }
    ),
    card(
      "world", "XXI", "◎", "The World",
      "A central figure moves within a wreath surrounded by the four living creatures, representing completion and integration of a cycle. The symbolic core is fulfillment, completion, wholeness, achievement, integration, and transition after closure.",
      {
        single: "You are allowed to call this complete. A long cycle has given you enough work, experience, or understanding to be closed with intention instead of left permanently almost finished. Gather the loose ends, acknowledge what you have actually accomplished, and let the ending be real. Completion is not the end of movement; it is what allows the next beginning to arrive without carrying unfinished weight from the last one.",
        situation: "A long process is coming together. Separate efforts are beginning to make sense as one whole, and you are close to a genuine point of completion or integration.",
        obstacle: "Perfectionism, reluctance to let go, or immediately chasing the next goal can keep this cycle from closing properly. An ending that is never acknowledged continues to demand attention.",
        direction: "Finish the remaining detail that truly matters, recognize the distance already traveled, and close the cycle deliberately. Carry the lesson forward, not the unfinished burden.",
        synthesis: {
          situation: "A long cycle is coming together and is ready to be recognized as a whole rather than treated as permanently unfinished",
          obstacle: "perfectionism or reluctance to let the ending be real can keep your attention tied to a chapter that has already given what it came to give",
          direction: "finish what genuinely remains, acknowledge the achievement, and carry the lesson—not the unfinished weight—into what comes next"
        }
      }
    )
  ];

  return Object.freeze(cards.map((item, index) => Object.freeze({
    ...item,
    image: `assets/cards/${String(index).padStart(2, "0")}.webp`
  })));
});
