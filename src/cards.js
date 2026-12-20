(function (root, factory) {
  const cards = factory();

  if (typeof module === "object" && module.exports) {
    module.exports = cards;
  } else {
    root.ARCANA_CARDS = cards;
  }
})(globalThis, function () {
  "use strict";

  const cards = [];

  function interpretation([description, summary, caution, suggestion, situation, obstacle, direction]) {
    return Object.freeze({ description, summary, caution, suggestion, situation, obstacle, direction });
  }

  function addCard(id, number, name, image, scene, upright, reversed) {
    cards.push(Object.freeze({
      id,
      number,
      name,
      image: image + ".webp",
      scene,
      upright: interpretation(upright),
      reversed: interpretation(reversed)
    }));
  }

  addCard("fool", "0", "The Fool", "00",
    "On the edge of a cliff, a traveler looks up. A little white dog springs at his heels.",
    [
      "You may be more ready to begin than you think. It’s hard to admit how much you want something when you have no idea whether you’ll be good at it. Give yourself a chance to be a beginner and see how you feel once you’ve actually tried.",
      "Judge your first attempt by how much you want a second one.",
      "It’s easy to get discouraged when you compare your first attempt with someone else’s best work. Give yourself time to learn what they’ve had years to practice.",
      "Accept the invitation that interests you, or make one of your own. Leave the question of a longer commitment until you know what you enjoy about the experience.",
      "As you consider a new beginning",
      "you risk waiting for a certainty that only experience brings",
      "Try something small enough to undo if you change your mind."
    ],
    [
      "The prospect of starting over can be especially tempting when you’re tired of your present circumstances. What appeals to you about the new choice itself? Before you give up something you still need, find out what an ordinary day would be like once the excitement wears off.",
      "Check what it would take to change your mind once you’ve said yes.",
      "Someone else may be counting on a promise you’re about to make in the excitement of the moment. Consider what it would cost both of you to change your mind.",
      "Talk to someone who’s already made a similar change. Ask what they wish they’d known at the beginning and how they managed the part you’re most concerned about.",
      "If a fresh start sounds like a relief",
      "it’s worth asking how easily you could change your mind",
      "Find out what you’d have to give up before you commit."
    ]);

  addCard("magician", "I", "The Magician", "01",
    "One hand lifts a wand toward the sky. The other points to the earth.",
    [
      "You know how to do more of this than you realize. Think about the things people come to you for because they trust your judgment or admire your skill. Put that ability to work on something you’ve been wanting for yourself. You could get quite a bit done now.",
      "Set some time aside for your own idea before offering your skills elsewhere.",
      "You may be so good at several things that everyone wants a little of your time. Watch how little attention that leaves for the work you most want to do.",
      "Decide what you’d like to have ready by the end of the week. Use a skill you know well to make a first version you can show someone.",
      "As an idea comes within reach",
      "dividing your attention leaves less room for what you do best",
      "Choose one result you want and use a skill you trust."
    ],
    [
      "There’s a difference between knowing how to get someone interested and being able to deliver what you’ve promised. Look closely at who’s expected to do the work. If you’re the one making the offer, be honest about how much help you’ll need to make good on it.",
      "Notice which details get less convincing the more closely you examine them.",
      "You may hear exactly what you’ve been hoping to hear and feel embarrassed to ask for particulars. Pay attention if reasonable questions keep getting charming, evasive answers.",
      "Ask how the offer would work in practice, including who would be responsible if things went wrong. Give yourself time to consider the answer in private.",
      "When something sounds almost too good to pass up",
      "an appealing promise can distract you from the work it requires",
      "Check what’s actually possible with the time and help available."
    ]);

  addCard("high-priestess", "II", "The High Priestess", "02",
    "The High Priestess sits between black and white pillars, her cloak partly covering a scroll.",
    [
      "Something about this situation may be clearer to you than you can explain to anyone else. Give that feeling some attention before you ask for opinions. You can take your time about committing while you find out what first made you hesitate.",
      "Notice which reservation returns each time you think you’ve settled the matter.",
      "A person you respect may have a strong opinion about what’s right for you. In your eagerness to understand their view, you could lose sight of your own reservations.",
      "Keep the decision private for a little while. Notice which part of it still feels settled when you’re away from the people who have an interest in your answer.",
      "When you sense more than you can explain",
      "your own judgment may be clearest before you ask for advice",
      "Notice what you feel sure of before you ask for opinions."
    ],
    [
      "Is there a question you’ve been reluctant to ask for fear of sounding suspicious? By now, every small change in someone’s manner may have begun to feel significant. If the answer affects a choice you have to make, you have good reason to ask them directly.",
      "You can ask for clarity without first having to prove something is wrong.",
      "You may be dismissing a concern in order to seem easy to get along with. See whether it keeps coming back each time you have to make a decision.",
      "Start by saying what’s been puzzling you in plain language. Ask for the information you need without making a claim about what the other person intended.",
      "If you’re unsure whether to trust your instincts",
      "keeping your doubts to yourself may leave you guessing unnecessarily",
      "Put your concern into words and check the facts behind it."
    ]);

  addCard("empress", "III", "The Empress", "03",
    "Wheat ripens at the feet of the Empress. A stream winds through the trees behind her.",
    [
      "Something you’ve given a great deal of care to is beginning to give you pleasure in return. Let yourself enjoy it. A relationship needs time together when there’s nothing to sort out, just as creative work needs time when you’re free to play with an idea.",
      "Make time for the pleasure that keeps you interested when progress is slow.",
      "The wish to see something flourish can make you impatient for signs of progress. Too much attention to results could spoil the pleasure that made you want to begin.",
      "Make time for the part of this you find genuinely satisfying. Let someone else take care of a practical detail if it would help you enjoy yourself.",
      "As something you care about begins to flourish",
      "focusing on results alone may rob you of small daily pleasures",
      "Give something you care about your undivided attention for an hour."
    ],
    [
      "It hurts to be the person who remembers what everyone likes and have so few people think to ask what you’d enjoy. You may be feeling that hurt as resentment. Before you offer to do even more, tell someone close to you what you’ve been missing.",
      "Ask for the kind of care you wish someone would think to offer.",
      "If you keep stepping in before anyone has a chance to help, even people who care about you may come to assume you prefer doing everything yourself.",
      "Consider asking someone whose company you miss to spend an evening with you. You might find that what you’ve wanted most is their undivided attention.",
      "If you’ve had little time for yourself",
      "notice where generosity has begun to turn into resentment",
      "Make room for a need you’ve been treating as a luxury."
    ]);

  addCard("emperor", "IV", "The Emperor", "04",
    "Ram heads mark the Emperor’s stone throne. A glint of armor shows beneath his robe.",
    [
      "You may need to make a decision that won’t please everyone. If others are relying on you, they deserve to know what you’ve decided and what they can expect from you afterward. Set a limit you can keep even when someone you love asks for an exception.",
      "Before agreeing to an exception, decide whether you could keep making it.",
      "Taking responsibility for the outcome can tempt you to decide every detail yourself. People may stop using their own judgment if they know you’ll overrule them.",
      "Clear up who has the final say and who will do the work. If the decision falls to you, give people an answer they can act on.",
      "When it falls to you to decide",
      "people may assume you’ll take on more than you intended",
      "Decide how much responsibility you can reliably take on this week."
    ],
    [
      "It can be hard to admit you were wrong when people depend on you to know what to do. You may find yourself defending a rule long after you’ve seen the trouble it causes. Reconsidering it openly could do a great deal to restore people’s trust in your judgment.",
      "Admitting where a rule failed makes your next decision easier to trust.",
      "Be wary of an arrangement where one person makes all the decisions and someone else takes the blame for how they turn out. You may need more authority or less responsibility.",
      "Ask the people most affected by the decision what it has meant for them in practice. Give serious thought to changing the part they find hardest to live with.",
      "If you feel responsible for everything",
      "you may be defending a decision you’d now prefer to change",
      "Examine one rule you’ve set yourself and decide whether it still helps."
    ]);

  addCard("hierophant", "V", "The Hierophant", "05",
    "Two acolytes kneel before the Hierophant. A pair of crossed keys lies between them.",
    [
      "Someone with more experience could spare you a good deal of unnecessary struggle. Look for a person whose way of living gives you some confidence in what they teach. You’ll learn as much from how they handle your doubts as you will from the advice they give you.",
      "Seek out someone willing to explain when their usual advice doesn’t apply.",
      "The reassurance of belonging can make it hard to question a respected teacher. Pay attention to what happens when someone in the group openly disagrees.",
      "Find someone you respect who has faced a similar choice. Ask what principles guided them and where they had to make allowances for their particular circumstances.",
      "When you’re looking for guidance beyond your own experience",
      "respect for authority can make useful questions feel out of place",
      "Ask someone with experience what they learned the hard way."
    ],
    [
      "You can love the people who raised you and still disagree with them about what makes a good life. It may take time to separate what you believe from what you were taught. Start with the choice you’d make if nobody needed an explanation.",
      "Notice which traditions you’d miss if nobody expected you to keep them.",
      "The wish to prove your independence can give other people’s expectations a surprising amount of influence. Would you still want this if they approved of it?",
      "Choose a custom that matters to you and consider what you’d like to keep about it. There may be a way to honor it on your own terms.",
      "As you reconsider what’s expected of you",
      "fear of disapproval can make a personal choice feel like an obligation",
      "Consider what you’d choose if nobody expected an explanation."
    ]);

  addCard("lovers", "VI", "The Lovers", "06",
    "Two people stand beneath an angel in a garden. A mountain rises in the distance between them.",
    [
      "You may be facing a choice that will tell someone a great deal about what you value. Think about the kind of partner or friend you want to be. Which decision would let you be that person, even if it’s difficult to explain?",
      "Choose a promise you can keep even when the two of you disagree.",
      "Wanting to please someone can make a decision feel simple at first. Consider whether you’ll still feel good about your choice once the excitement has passed.",
      "Talk about the part of this choice that matters most to you. It’s worth finding out which values you share before you make a promise.",
      "When a choice puts your values to the test",
      "a promise made to please someone may be hard to keep",
      "Consider what your choice would ask of you on a difficult day."
    ],
    [
      "You’ve been saying you can live with either choice, but one of them matters deeply to you. Perhaps you’re hoping the other person will eventually want what you want. Would you still choose this relationship if their answer stayed the same?",
      "Decide what you can compromise on before you offer to meet halfway.",
      "A compromise can seem fair while you’re both talking about it. Look at who would actually have to give up something important to make it work.",
      "Go back to the point where you said you’d be fine either way. Tell the other person what you were afraid might happen if you spoke honestly.",
      "If what you want feels difficult to admit",
      "saying you don’t mind may close off a choice you care about",
      "Be honest about which outcome you’d find hardest to live with."
    ]);

  addCard("chariot", "VII", "The Chariot", "07",
    "A black sphinx and a white one sit before a chariot. No reins connect them to the driver.",
    [
      "Two things you want badly may each demand your full attention. Which would you most regret putting off for another year? Give that ambition the time it deserves, even on days when you feel the pull of everything you’ve had to postpone.",
      "Give the ambition you chose the best hours of your day.",
      "Once you start making progress, you may be tempted to take on the very things you set aside to get here. Remember how much concentration the next part will take.",
      "Choose a point you want to reach before you take on anything else. Let the people who rely on you know what will have to wait until then.",
      "When two priorities compete for your attention",
      "it’s easy to confuse being busy with making progress",
      "Choose what deserves your full attention and decide what can wait."
    ],
    [
      "You’ve put so much effort into getting somewhere that you may feel you have to keep going just to justify the time you’ve spent. Would you still choose this if you were deciding today? Give yourself an honest answer before you commit to another round of effort.",
      "Past effort tells you very little about the value of continuing.",
      "The harder you push for a quick decision, the more resistance you may meet. Someone whose cooperation matters may still have serious doubts about the plan.",
      "Find out where you and the people involved began working toward different results. Agree on what you’re trying to accomplish together before you decide how fast to proceed.",
      "If your efforts seem to be getting you nowhere",
      "consider whether the goal still matters as much as proving yourself",
      "Reconsider what you want before you put any more effort into getting it."
    ]);

  addCard("strength", "VIII", "Strength", "08",
    "A woman bends over a lion. Flowers form a chain between them, and an infinity sign floats overhead.",
    [
      "You have every reason to feel strongly about this. The question is how to say what hurt you clearly enough for the other person to understand. Take the time you need to settle yourself. You can be kind to them and still insist that something change.",
      "Decide what you need to change before you explain how much it hurt.",
      "Patience can be mistaken for agreement, especially when you’re careful with other people’s feelings. Make sure the person involved understands how seriously you take what happened.",
      "When you feel ready to talk, describe what happened and what you need from now on. Give the other person time to answer before you say more.",
      "When it takes real effort to stay patient",
      "others may have no idea how close you are to your limit",
      "Give yourself time to settle before you decide how firmly to respond."
    ],
    [
      "Perhaps you’re afraid that if you start talking about what’s wrong, you’ll cry or lose your temper. It takes a lot of effort to keep that much feeling to yourself. Let someone you trust hear the part you’re struggling to say, even if it comes out awkwardly.",
      "You can ask for a break and still come back to the difficult part.",
      "You may be expecting yourself to stay calm through repeated provocations. Notice when the effort of keeping the peace begins to affect how you feel about yourself.",
      "Give yourself permission to interrupt a difficult exchange. Say when you’d be willing to come back to it and what would make it easier for you to speak.",
      "If you’re afraid of how strongly you might react",
      "holding everything in may leave you too tired to speak honestly",
      "Say what you feel in words you’d be comfortable repeating tomorrow."
    ]);

  addCard("hermit", "IX", "The Hermit", "09",
    "A hooded figure stands on a snowy height with a staff and a lantern.",
    [
      "You’ve heard enough advice for the time being. Spend a little time on your own and see which answer still makes sense when there’s nobody there to persuade or disappoint. Your experience with a similar decision may have taught you more than you’ve given yourself credit for.",
      "You can appreciate good advice and still choose differently from the person giving it.",
      "You may have asked so many people for advice that you now feel obliged to please them. It’s still your decision, even if someone else has spent hours helping you think it through.",
      "Think back to a choice you’re still glad you made, especially one that others questioned. What did you understand about yourself then that applies here too?",
      "When you need time to think for yourself",
      "more advice may only make it harder to hear yourself think",
      "Recall a similar choice you still feel good about and consider why."
    ],
    [
      "Time alone may have helped at first. Lately, you seem to be coming back to the same painful conclusion every time you think things over. Try telling someone how you arrived at it. They may notice an assumption you’ve lived with so long you hardly question it anymore.",
      "You can reach out for company before you’re ready to explain everything.",
      "The longer you’ve been out of touch, the more you may feel you owe people an explanation before you can reach out. That feeling can keep you isolated.",
      "Get in touch with someone whose company you miss. You can start by asking how they’ve been and share as much of your own experience as feels comfortable.",
      "When time alone has stopped helping you think",
      "too much time alone may leave your doubts unchallenged",
      "Talk it through with someone who listens before offering an opinion."
    ]);

  addCard("wheel-of-fortune", "X", "Wheel of Fortune", "10",
    "Figures rise and descend around a wheel. In the corners, four winged creatures read open books.",
    [
      "The answer you got last time may have had more to do with timing than with anything you did. If circumstances have changed, an opportunity you’d written off may be worth considering again. What’s possible now that was out of your hands then?",
      "Check whether the reason you had to wait still applies.",
      "Good luck can make a temporary advantage seem permanent. Be careful about taking on obligations you could only meet if things keep going unusually well.",
      "Think of a plan you put aside because the timing was wrong. If the obstacle has passed, see whether the opportunity still interests you.",
      "When circumstances change in your favor",
      "relying on good luck can leave you unprepared for a change",
      "Check whether the timing favors a choice you once had to postpone."
    ],
    [
      "It’s discouraging to find yourself back in a situation you worked so hard to leave behind. Some of what happened was beyond your control. Look back to the point where you did have a choice. Knowing what came next gives you a chance to respond differently this time.",
      "A familiar setback gives you an early warning about what to do differently.",
      "A run of disappointments can make you expect another one before you’ve even heard the details. Be careful about declining something you’d welcome under better conditions.",
      "Consider what you usually agree to when this situation comes up. Ask for a change in the terms that have caused you trouble in the past.",
      "If you keep encountering the same difficulty",
      "expecting another setback can keep you from noticing a new opportunity",
      "Change one response you’ve had reason to regret in the past."
    ]);

  addCard("justice", "XI", "Justice", "11",
    "Justice holds a sword upright in one hand and a pair of scales in the other.",
    [
      "What would you think was fair if you were the other person in this dispute? Go back to what each of you agreed to and what actually happened afterward. If you fell short, say so plainly and offer to put right the part you’re responsible for.",
      "Offer a remedy that addresses what the other person actually lost.",
      "You may be giving yourself credit for what you meant to do while judging someone else entirely by the outcome. Apply the same standard to both of you.",
      "Look over the original agreement together. Identify what each person has already done and decide what would be a reasonable way to make up any difference.",
      "As you weigh what would be fair",
      "even good intentions sometimes have consequences you didn’t expect",
      "Apply the same standard you’d use if the decision belonged to someone else."
    ],
    [
      "You may have accepted more than your share of the blame because you wanted the argument to end. Now you’re expected to put everything right on your own. You can stand by the apology you meant and still question what’s being asked of you.",
      "Before accepting blame, consider how much say you had in the decision.",
      "If only one person’s account has been heard, everyone may be drawing conclusions too soon. Notice who has yet to be asked what happened.",
      "Correct any misunderstanding about what you agreed to take responsibility for. Be specific about what you can put right and where someone else needs to be involved.",
      "When you’re unsure how much responsibility is yours",
      "a habit of blaming yourself can distort your sense of responsibility",
      "Separate what you can influence from what’s beyond your control."
    ]);

  addCard("hanged-man", "XII", "The Hanged Man", "12",
    "A man hangs by one foot from a living tree. A halo of light surrounds his head.",
    [
      "For now, you may have to live with a question you’d very much like to settle. See what happens when you stop trying to bring someone around to your point of view. You may finally understand their reluctance, or discover you’re less certain of your own answer than you thought.",
      "Notice what you’re willing to reconsider once you stop defending your position.",
      "The urge to end an uncomfortable wait may tempt you to accept terms you’ve already decided against. Consider whether the relief would last beyond the moment of agreement.",
      "Give the other person’s view a fair hearing. See if you can explain their position in words they’d recognize before you try to persuade them again.",
      "When you have to live with an unanswered question",
      "the desire for certainty can make a poor compromise seem attractive",
      "Consider what would make you change your mind about the situation."
    ],
    [
      "You agreed to put your plans aside for a while because someone needed you. How long ago was that? If everyone has grown comfortable with an arrangement that costs you dearly, it may be up to you to say when you need it to change.",
      "Agree on when you’ll revisit a commitment that was meant to be temporary.",
      "You may be counting on someone to notice what you’ve given up and release you from a promise. They may have no idea you’re waiting for that conversation.",
      "Revisit the circumstances that led you to offer your help. If the need is ongoing, talk about who else can share it and when you can resume your own plans.",
      "When your own plans have been waiting a while",
      "one more delay can turn a temporary sacrifice into a lasting obligation",
      "Set a limit on what you’re willing to put off for now."
    ]);

  addCard("death", "XIII", "Death", "13",
    "An armored rider carries a white rose on a black banner. The sun appears between two towers.",
    [
      "Something you once wanted very much may have come to a natural end. You can feel relieved that it’s over and still miss the future you imagined when it began. Give yourself time to grieve that loss as you start making plans that reflect what’s changed.",
      "Missing what you loved about it doesn’t mean you made the wrong decision.",
      "People may expect you to feel better as soon as the decision is made. Take care with promises about how quickly you’ll be ready to begin again.",
      "Think about which everyday obligation belonged to the part of your life that’s over. Let the people involved know what they can expect from you now.",
      "As you come to terms with an ending",
      "you may need time to grieve before making another commitment",
      "Let go of one obligation that no longer serves its original purpose."
    ],
    [
      "It can feel disloyal to move on from something that mattered so much to you. Perhaps you’re keeping an old commitment alive because you’re afraid an ending would make those years seem wasted. What you learned and who you became during that time are yours to keep.",
      "You can keep a cherished friendship without keeping the arrangement that brought you together.",
      "Each temporary extension may feel easier than saying goodbye. Notice what you’ve stopped planning for yourself because you’re still hoping the old arrangement will come back.",
      "Consider what you most want to keep from that time in your life. A friendship or a skill may still have a place in whatever comes next.",
      "If moving on feels like a betrayal",
      "loyalty to the past can keep you committed to something you’ve outgrown",
      "Decide what you want to keep even if your plans change."
    ]);

  addCard("temperance", "XIV", "Temperance", "14",
    "An angel stands with one foot in a pool and the other on land, pouring liquid between two cups.",
    [
      "Perhaps one of you longs for more time together just when the other needs more time alone. There’s room for both needs here. Try a small change in how you spend the week together and see how it feels before you settle on anything permanent.",
      "Let each person say what would make the new arrangement worth keeping.",
      "You may be in such a hurry to find common ground that you settle on something neither person really wants. Give each of you time to explain what would help.",
      "Ask which part of the present arrangement each of you likes best. Try keeping those parts as you work out a change you can both live with.",
      "When two different needs both deserve your attention",
      "a quick compromise might give neither side what it needs",
      "Try a small adjustment and give yourself time to judge its effect."
    ],
    [
      "Do you work flat out until you’re exhausted, then spend your time off worrying about how far behind you are? It’s hard to judge what you can reasonably manage on either kind of day. Make your next commitment with an ordinary week in mind.",
      "Plan for the day after a big effort while deciding how much to promise.",
      "After a little rest, you may be tempted to make up for lost time all at once. That could leave you needing another break almost immediately.",
      "Scale back a recurring demand while you still have some energy to spare. See how much you can comfortably do again tomorrow before you take on more.",
      "If your usual pace is wearing you out",
      "you risk exhausting yourself in an effort to catch up",
      "Choose a pace you could sustain even on an ordinary day."
    ]);

  addCard("devil", "XV", "The Devil", "15",
    "A horned figure towers over two people chained to a pedestal. The loops hang loosely around their necks.",
    [
      "There’s a reason you keep going back to something you’ve promised yourself you’d give up. It may be the one reliable comfort in a difficult day. Be honest about how much you depend on it and what it’s costing you. You deserve some help with both.",
      "Changing a habit gets easier when you have another way to meet the need.",
      "Shame can make you hide the very part of your experience that someone else could help you with. Secrecy may be making the habit harder to question.",
      "Tell someone you trust when you find it hardest to resist the familiar comfort. Ask for company or practical help at the times you usually struggle alone.",
      "When you’re drawn to something despite the cost",
      "the quickest relief may also be the costliest tomorrow",
      "Look for another way to get the comfort you need most."
    ],
    [
      "You may be getting some freedom back from a habit or attachment that once occupied most of your thoughts. It can come as a surprise to miss it. Give some care to the hours you used to spend on it, especially when you’re tired or lonely.",
      "Remember why you wanted your freedom on days when you miss the familiar routine.",
      "As the pressure eases, you might wonder whether things were ever really that bad. Remember what an ordinary day used to cost you before you renew an old arrangement.",
      "Make a plan with someone whose company you enjoy for a time you’d usually find difficult. It can help to have something of your own to look forward to.",
      "As you get used to a new freedom",
      "the appeal of a familiar routine can make old restrictions seem reasonable",
      "Make one choice today that gives you more freedom tomorrow."
    ]);

  addCard("tower", "XVI", "The Tower", "16",
    "Lightning knocks the crown from a tower. Two figures fall through the dark.",
    [
      "A sudden discovery can leave you questioning your judgment as much as the person or situation that disappointed you. Go easy on yourself about what you should have seen coming. Take care of whatever needs immediate attention and give yourself time to understand the full extent of what’s changed.",
      "Check which plans still make sense before you cancel everything at once.",
      "In the first shock of a discovery, you may doubt everything connected with it. Check which parts of your plans are actually affected before you cancel them all.",
      "Find out what has definitely changed and who needs to know right away. Ask someone dependable to help you deal with the most urgent consequence.",
      "When a discovery changes what you thought you knew",
      "resist the urge to question everything you once trusted",
      "Identify what needs attention today and what can safely wait."
    ],
    [
      "How long have you suspected the present arrangement can’t last? Perhaps you’ve been quietly fixing things so nobody else has to worry. Consider how much longer you can do that and what help might become available if people knew how serious the trouble was.",
      "Explain what would happen if you stopped quietly fixing the same problem.",
      "A temporary improvement may be enough to persuade everyone to carry on as before. Check whether anything has changed about the problem that caused the trouble in the first place.",
      "Speak privately with someone who can help change the situation. Explain what’s been happening, what you’ve already tried and what you’re worried could happen if it continues.",
      "If you doubt the present arrangement will last",
      "a brief improvement may tempt you to postpone a necessary change",
      "Identify the problem most likely to recur and ask for help with it."
    ]);

  addCard("star", "XVII", "The Star", "17",
    "Beneath one large star and seven smaller ones, a woman pours water into a pool and across the earth.",
    [
      "For the first time in a while, you may be looking forward to something. After a long disappointment, even admitting that you still want something can feel risky. Give that wish some room. Try making a modest plan that gives you a reason to believe it could happen.",
      "Make a plan you’d enjoy following through on even if progress is slow.",
      "The first good stretch after a difficult time can bring pressure to resume all your old commitments. Leave some time for the things that helped you feel better.",
      "Go back to something you used to enjoy before life became so demanding. Give it a regular place in your week if you find you’ve missed it.",
      "As you begin to hope again",
      "expecting quick results may discourage you from continuing",
      "Make time this week for something that helps you feel like yourself again."
    ],
    [
      "When you’ve been disappointed often enough, it can hurt to hear someone say everything will work out. You may need them to understand how tired you are of hoping. Tell them what would make today a little easier, even if neither of you knows what comes next.",
      "You’re allowed to ask for company when words of encouragement fall short.",
      "Protecting yourself from another disappointment may mean turning down kindness you’d actually welcome. Notice whether you’re afraid to accept help in case it changes what people expect of you.",
      "Tell someone you feel at ease with what kind of support feels good right now. You might simply want them to listen without offering a brighter interpretation.",
      "When you’re tired of hoping for better news",
      "protecting yourself from disappointment can mean turning down help you’d welcome",
      "Ask for one specific thing that would make today easier."
    ]);

  addCard("moon", "XVIII", "The Moon", "18",
    "A dog and a wolf call toward the moon. A crayfish climbs from the water near a path between towers.",
    [
      "A change in someone’s tone or a delay in hearing from them may have stirred up a fear you know well. The feeling is real, and much of what happened is still unclear. Before you act on the most painful explanation, find out what else could account for it.",
      "Look for a detail that doesn’t fit the explanation you fear most.",
      "Once you’ve imagined what might be wrong, every detail can seem to confirm it. Take particular care with decisions that would be difficult to undo.",
      "Go back to the moment you first felt uneasy. What did you actually see or hear, and which part of the story did you supply afterward?",
      "If you’re unsure what to make of a feeling",
      "an old fear may seem more convincing than the evidence",
      "Separate what you observed from what you imagined might explain it."
    ],
    [
      "You’re beginning to understand something that’s been troubling you for a while. Even if the news is better than you feared, you may still feel uneasy. Give yourself time to take in what you’ve learned and ask about the one detail that still doesn’t make sense.",
      "Let your plans reflect the facts even if your feelings take longer to settle.",
      "Relief at finally having an answer can make it tempting to overlook a contradiction. Check whether the explanation accounts for the part that worried you most.",
      "Let the new information change your plans where it clearly applies. Where you still have doubts, see what another conversation or a little more time reveals.",
      "As a confusing situation starts to make sense",
      "be wary of accepting an explanation that leaves important details out",
      "Check one assumption you’ve begun to doubt before acting on it."
    ]);

  addCard("sun", "XIX", "The Sun", "19",
    "A child rides a white horse under a great sun. Sunflowers lean above the garden wall.",
    [
      "Something has gone well, and you have a right to be pleased with your part in it. Notice how often you find yourself playing it down so nobody thinks you’re boasting. Try telling someone who’ll be glad for you exactly how much this means to you.",
      "Next time someone praises your work, try telling them which part makes you proud.",
      "In the pleasure of being recognized, it’s easy to forget someone whose contribution was less visible. A little public appreciation from you could mean a great deal to them.",
      "Share the good news with someone who remembers how much you wanted this. Let them celebrate with you before you start talking about what’s left to do.",
      "When something goes better than you expected",
      "you may give yourself too little credit for the part you played",
      "Give yourself credit for one thing you know you did well."
    ],
    [
      "Sometimes you get what you wanted and feel much less joy than you expected. Perhaps getting here took more out of you than anyone realizes. Let yourself recover from the effort before you draw conclusions about how much the achievement means to you.",
      "Let yourself enjoy the good news privately before deciding how to celebrate.",
      "When everyone keeps telling you how lucky you are, you may feel guilty admitting what’s still difficult. That can leave you without the support you need.",
      "Tell someone close to you which part you’re pleased about and which part has been hard. Give yourself a say in how you’d like to celebrate.",
      "If you expected to feel happier than you do",
      "pressure to feel grateful can make genuine disappointment hard to admit",
      "Admit what still feels difficult even if other things are going well."
    ]);

  addCard("judgement", "XX", "Judgement", "20",
    "A trumpet sounds above the water. People rise from open coffins with their arms lifted.",
    [
      "An old regret may be on your mind because you recognize a chance to do things differently. You understand now what you couldn’t see then. If there’s still something you can put right, do it. Let the change in how you live speak for what you’ve learned.",
      "Offer to repair the harm in a way the other person would actually welcome.",
      "The relief of finally understanding what happened can make you eager for forgiveness. Someone affected by your choice may need time to see what has changed.",
      "Think of the point in the old situation where you wish you’d spoken up or taken responsibility. Look for the first opportunity to do that now.",
      "When you have a chance to choose differently",
      "regret over the past may delay a change that’s possible today",
      "Act on one lesson you wish you’d understood sooner."
    ],
    [
      "How many times have you gone over what you should have done differently? If you’ve acknowledged the hurt and made what amends you can, it may be time to consider another question. What would you let yourself do now if you trusted what you’ve learned?",
      "Give yourself credit for the times you’ve already handled things differently.",
      "You may be waiting for everyone involved to agree that you’ve changed before you let yourself try again. Some people may never be in a position to know.",
      "Look at how you’ve handled a similar situation since then. Give the choices you actually made as much attention as the ones you wish you could take back.",
      "If you keep returning to an old regret",
      "a single mistake may overshadow all you’ve learned since",
      "Give recent choices as much weight as the ones you regret."
    ]);

  addCard("world", "XXI", "The World", "21",
    "A dancer holds two wands inside a wreath. Four creatures watch from the corners.",
    [
      "You can call this finished. It may have taken so long that you’ve grown used to measuring your progress by how much you still have to do. Take a good look at what you can do now that seemed beyond you when you started.",
      "Leave a little time between finishing this and taking on the next big commitment.",
      "You may be so used to having this goal that you feel uneasy without it. Be careful about taking on another large commitment just to fill the time.",
      "Share the finished work with the people who helped you get here. Tell them what their part meant to you and give yourself time to hear what they noticed too.",
      "As a long effort begins to pay off",
      "your next goal may distract you from how far you’ve come",
      "Notice one thing you can do now that used to take real effort."
    ],
    [
      "As you get closer to finishing, you may be wondering what people will expect of you afterward. It’s tempting to keep finding things to improve when the next step is uncertain. Decide what’s genuinely outstanding and let yourself finish it without a plan for everything that follows.",
      "Set a limit on revisions before you look for anything else to improve.",
      "One unfinished conversation can leave two people with very different ideas about whether a commitment is over. Check what the other person still expects from you.",
      "Go back to what you originally set out to do. If you’ve done it, send the final version or let the people involved know you’re ready to wrap things up.",
      "When you’re close to finishing something important",
      "there’s a risk of revising a decision that’s already sound",
      "Decide what would count as finished before you take on anything else."
    ]);

  const ranks = ["Ace", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Page", "Knight", "Queen", "King"];

  function addSuit(suit, entries) {
    entries.forEach(([scene, upright, reversed], index) => {
      const rank = ranks[index];
      const id = suit.toLowerCase() + "-" + String(index + 1).padStart(2, "0");
      addCard(id, null, rank + " of " + suit, id, scene, upright, reversed);
    });
  }

  addSuit("Wands", [
    ["Fresh leaves sprout from a wand held out over a river valley.",
      [
        "Something has caught your interest strongly enough that you’re already thinking about how to make it happen. Take that desire seriously, especially if it’s been a long time since you wanted anything for yourself. What could you begin while the idea still excites you?",
        "Try the part you’d still want to do if nobody ever saw the result.",
        "In the excitement of starting, you could promise more than you know you can give. Leave yourself some freedom to discover what you enjoy about this.",
        "Follow the part of the idea that made you eager to begin. If you want to write, for instance, give yourself an evening to work on the story.",
        "When you feel eager to begin",
        "taking on too much at once can spoil your enthusiasm",
        "Give the part that interests you most an hour of your time."
      ],
      [
        "You keep telling yourself that you’ll feel excited once you get started, yet even the thought of beginning feels like work. Are you tired, or have you lost interest in this particular plan? The answer matters before you ask more of yourself.",
        "See how the idea appeals to you on a day when you’re rested.",
        "It’s easy to dismiss a promising idea when every hour of your day already belongs to someone else. Exhaustion can make even a welcome opportunity feel like a demand.",
        "Think back to what appealed to you when this first came up. Is there a way to try that part without taking on the whole commitment?",
        "When you’re struggling to find the energy",
        "you risk wearing yourself out trying to feel enthusiastic",
        "Leave some time free before deciding how much more you can manage."
      ]],
    ["A figure on a battlement holds a globe. One wand is fixed to the wall.",
      [
        "You’ve done well enough where you are to have a real choice about what comes next. Part of you wants to see how much further you could go. Give as much thought to the life you want to lead as you do to what you could achieve.",
        "Compare the freedom each choice leaves you on an ordinary working day.",
        "You know exactly what staying would cost you. Leaving may look especially attractive while you’re still free to imagine how everything would work out.",
        "Talk to someone who’s made the change you’re considering. Ask what they miss about their old life and what they particularly enjoy about the new one.",
        "As you consider a more ambitious plan",
        "you can underestimate how much freedom you’d be giving up",
        "Decide which parts of your daily life you want to keep."
      ],
      [
        "Each time you get close to a decision, you find another reason to wait. There may be very little left to learn about your options. What would you choose if you could trust yourself to cope with some regret either way?",
        "A decision gets easier once you know which loss you could live with.",
        "Familiarity can feel reassuring even when you’ve been unhappy for some time. Be careful how much weight you give the discomfort of being new somewhere.",
        "Find out how long the opportunity will stay open. Knowing when you actually need to decide can help you use the time you have left.",
        "When you keep putting off a choice",
        "trying to avoid regret can leave you with fewer options",
        "Decide how long you can afford to keep your options open."
      ]],
    ["Three wands stand on a high bank as ships cross the water below.",
      [
        "You’ve taken a chance on something, and the response so far may give you reason to aim higher. Someone outside your usual circle could see a use for your work you hadn’t considered. Follow up where people are already showing an interest.",
        "Follow up on an unexpected inquiry as carefully as the one you hoped for.",
        "A little early success can tempt you to expand in every direction. Consider how much more you could handle if several people took you up on your offer.",
        "Reach out to the person who showed interest from further afield. Find out what they had in mind and where your plans might fit together.",
        "As you see how far this could go",
        "expecting quick results may tempt you to give up too soon",
        "Find out where your efforts have made the most difference so far."
      ],
      [
        "You had good reason to expect more progress by now. If someone else’s timing has left you unsure what you can promise, get an update before making further commitments. You may still be able to do what you intended on a different schedule.",
        "Keep a delay from spreading by deciding what can go ahead independently.",
        "You may be relying on an estimate that was hopeful even when you first heard it. Further delays could affect people who are counting on you.",
        "Check which arrangements still hold and tell anyone affected where things stand. You’ll have more choices if you allow for a longer wait now.",
        "When things take longer than you expected",
        "you may be counting on time you no longer have",
        "Check how much time you still have before making further plans."
      ]],
    ["Beyond a garland strung between four wands, two people lift bouquets.",
      [
        "For a while, so much of your energy went into getting settled that you hardly had time to enjoy the company of the people who helped you. You’ve reached a point worth celebrating together. Let them know how glad you are they’re here.",
        "Celebrate with someone who remembers how uncertain you felt when you started.",
        "You could get so involved in making an occasion special for everyone else that you miss the chance to enjoy being together yourself.",
        "Bring together the people who’ve been part of this from the beginning. Even a simple invitation can tell someone how much you value their place in your life.",
        "When you’re finally feeling more settled",
        "waiting for everything to be perfect leaves little time for pleasure",
        "Make time to enjoy something you’ve worked hard to secure."
      ],
      [
        "Everyone seems to think you should be happy now that the change is official. You may be glad it happened and still feel like a guest in your own home. What would give you more of a say in how you live together?",
        "Start by changing one daily arrangement that leaves you feeling like a guest.",
        "You may be trying so hard to be easy to live with that the people around you have little idea how unsettled you feel.",
        "Talk over an everyday arrangement that’s been bothering you, such as when people can visit. Give everyone who lives there a say in what would feel comfortable.",
        "While you’re finding your place after a change",
        "you may sacrifice your own comfort to avoid making a fuss",
        "Bring back a simple routine that helps you feel at home."
      ]],
    ["Five young people raise their wands at different angles in a lively tangle.",
      [
        "There’s something worth hearing in the disagreement you’re having, even if you’re tired of competing for a chance to speak. Someone may have noticed a problem you missed. Give their idea a fair hearing and be ready to explain why yours matters too.",
        "Ask what would change someone’s mind, then offer them the same courtesy.",
        "Once you feel you have to prove yourself, you may find it hard to admit when someone you’re competing with has a good point.",
        "Ask what each person thinks will go wrong if you take a different approach. The answers may give you a useful way to compare ideas.",
        "When you’re sorting through competing opinions",
        "the urge to prove yourself can make good advice hard to hear",
        "Consider the strongest argument against your first choice."
      ],
      [
        "It’s a relief to get along again after so much friction. Before you assume the argument is settled, consider what made it stop. Did you come to understand each other, or did one of you decide it was easier to give in?",
        "Raise a small concern and notice how much freedom you have to disagree.",
        "Someone who’s been interrupted often enough may have stopped trying to explain. It would be easy to mistake their silence for agreement at this point.",
        "Speak privately with the person you’ve been at odds with. Ask how they feel about the arrangement now that you’ve both had time to consider it.",
        "As the tension begins to ease",
        "avoiding discomfort can leave the real difficulty unresolved",
        "Identify what still bothers you and what would settle it."
      ]],
    ["A rider wears a laurel wreath and carries another on a wand above the crowd.",
      [
        "It matters to hear someone say you did well, especially after a long stretch of wondering whether anyone noticed. Let yourself take some pride in the recognition. The confidence others have in you now could help you ask for an opportunity you’ve wanted for some time.",
        "Ask what impressed people most so you know which strength to develop further.",
        "A public success can change what others expect of you. You may feel obliged to take on a more visible role before you’ve decided whether you’d enjoy it.",
        "When someone praises your work, ask what stood out to them. Their answer could help you recognize a strength you’ve been taking for granted.",
        "When your efforts are getting noticed",
        "the need to prove yourself can make even success exhausting",
        "Name a skill you can rely on even when you feel uncertain."
      ],
      [
        "You may feel embarrassed by how much it hurt to see someone else get the credit. Wanting your part acknowledged is reasonable, particularly if this has happened before. Make sure the people who decide what comes next know what you contributed.",
        "Describe what you contributed without comparing it to anyone else’s work.",
        "Disappointment can make you question work you felt proud of a few days ago. Look closely at who had a chance to see what you did.",
        "Tell the person responsible for sharing the results which contribution went unmentioned. Ask them to include your name the next time they discuss the work.",
        "When you feel your efforts have gone unnoticed",
        "disappointment can make you discount the progress you’ve made",
        "Judge your efforts by what changed because of them."
      ]],
    ["A figure holds the high ground against six wands rising from below.",
      [
        "People may be questioning a decision you worked hard to reach. Give their concerns a hearing, then come back to your reasons. If those reasons still hold, you can stand by your choice even when someone whose approval matters to you is disappointed.",
        "Decide what evidence would change your mind before you hear another objection.",
        "Repeated challenges can wear down your resolve, especially if several people agree with each other. Consider whether anyone has actually given you new information.",
        "Explain the reason that matters most to you. If the same objection keeps coming up, say what it would take for you to reconsider.",
        "When you feel pressure to change your mind",
        "repeated criticism may undermine your confidence in a sound decision",
        "Review your original reasons and keep the ones that still hold."
      ],
      [
        "You’re tired of having to defend something other people seem free to decide for themselves. By now even an innocent question may sound like criticism. Consider who actually needs an explanation and who could help you deal with the pressure you’re under.",
        "Save your explanation for someone who’s genuinely willing to reconsider their view.",
        "When you’ve had to argue your case alone, an offer to help can sound like doubt in your ability. Hear the person out before you decline.",
        "Ask someone who agrees with you to speak up the next time this comes up. It could make a difference to hear them say in public what they’ve told you privately.",
        "When you’re tired of defending your position",
        "you may dismiss useful advice because it sounds like criticism",
        "Decide which concerns deserve an answer and which can wait."
      ]],
    ["Eight wands fly in the same direction over an open stretch of country.",
      [
        "After a long wait, you may find yourself answering several messages about the very thing you thought had stalled. Much can happen quickly now that people are ready to act. Give a clear answer where you can, especially if someone is waiting on you.",
        "Answer the part you’re sure of while you wait for the remaining details.",
        "With news coming in so quickly, you could easily act on an earlier message and miss a change that affects what you’ve agreed to do.",
        "Get in touch directly with the person who can settle the remaining question. Have the details ready so you can make arrangements while you’re both available.",
        "As things start moving quickly",
        "a hasty decision may commit you to more than you intended",
        "Act on what’s settled and check the details that could still change."
      ],
      [
        "You thought you’d settled this, yet everyone seems to be acting on a different understanding of what was agreed. Before you try to make up for lost time, find out where the confusion began. A brief conversation now could save you considerable trouble later.",
        "Confirm who’s expected to act next before you spend more time waiting.",
        "Impatience could lead you to send a sharper reply than you intend. There’s a chance the person you’re waiting for is still expecting something from you.",
        "Go back to the last point you both agreed on. Confirm who’s doing what and when each of you can expect to hear from the other.",
        "When you’re unsure what’s supposed to happen next",
        "trying to save time can leave you correcting avoidable mistakes",
        "Go back to the last detail you know for certain."
      ]],
    ["A bandaged watchman leans on a wand beside a row of eight more.",
      [
        "You’ve come through enough setbacks to know which part of this is likely to be difficult. That experience can help you finish, even if you feel less confident than you did at the beginning. What helped you get through the hardest part last time?",
        "Arrange support before you reach the part that wore you out last time.",
        "Being so close to the end may tempt you to ignore the first signs of a familiar problem. You’ve seen how quickly it can grow.",
        "Arrange some help for the part that took the most out of you last time. You can give yourself a better chance of seeing this through.",
        "When you’ve already come through a difficult stretch",
        "expecting another setback can wear you out before anything goes wrong",
        "Recall what helped you through a similar difficulty and try it again."
      ],
      [
        "It may have been a long time since anything went wrong, yet you still feel you have to check everything yourself. That kind of vigilance takes a toll. Has enough changed for you to let someone else take a turn at being responsible?",
        "Notice which checks actually catch problems and which only briefly ease your worry.",
        "If every break is spent checking that things are going well without you, you may feel just as tired when you return to the work.",
        "Agree on what would warrant interrupting your time off. Let someone you trust handle the ordinary difficulties and decide when they really need your help.",
        "When you’re finding it hard to relax",
        "checking everything repeatedly can leave you too tired to think clearly",
        "Decide what can safely wait until you’ve had a proper rest."
      ]],
    ["Bent under a bundle of ten wands, a figure makes for a nearby town.",
      [
        "Each responsibility seemed manageable when you took it on. Together they’re leaving you very little time for the people and interests that made the effort worthwhile. As you finish what you’ve promised, think carefully about which commitments you’re willing to make again.",
        "Count the time each commitment takes away from something you want to keep doing.",
        "People may keep asking because you’ve always found a way to deliver. They might have little idea what you’ve had to give up to do it.",
        "Tell someone who depends on you what else you’re responsible for this week. Ask which commitment can wait or who could take it on.",
        "When you’re managing several responsibilities at once",
        "you may have less time to spare than you think",
        "Choose a responsibility to postpone or share before accepting another."
      ],
      [
        "You may be surprised by how guilty you feel now that someone else is doing their share. For a long time, being needed gave you a clear sense of your place. Give yourself a chance to find out what else you enjoy about being involved.",
        "Give someone room to do their share differently from the way you would.",
        "You could end up doing the planning, reminding and checking for a task you thought you’d handed over. That still leaves much of the responsibility with you.",
        "Agree on the result you need and let the other person decide how to get there. Give them time to find a way that works for them.",
        "As you let go of a responsibility",
        "guilt can draw you back into doing more than you can sustain",
        "Keep some of your time free for something you do by choice."
      ]],
    ["A young traveler studies the shoots on a tall wand against a dry landscape.",
      [
        "You’ve come across something you’d love to learn, and you may feel a little foolish about how excited you are. Let yourself be new at it. The pleasure you take in finding out how it works is reason enough to give it a try.",
        "Try a lesson before spending much on an interest you’re still exploring.",
        "The first person you tell may have plenty of questions about where this will lead. Their doubts could dampen your enthusiasm while you’re still exploring.",
        "Ask someone whose work excites you how they got started. You may find there’s a way to try it with what you already have.",
        "When you’re curious enough to try",
        "worrying about the outcome leaves little room for curiosity",
        "Try the simplest version you can manage with what you have."
      ],
      [
        "You love the idea of doing this, so why do you keep losing interest after the first few attempts? Perhaps you expected to be good at it right away. Give yourself a little more time to get past the embarrassment of being a beginner.",
        "Compare your latest attempt with your first before you judge your ability.",
        "A fresh idea can be especially tempting the moment your current effort gets difficult. You may be giving up just before you start to improve.",
        "Show an early attempt to someone who remembers how it felt to start. Ask for advice on the particular part that keeps frustrating you.",
        "When your early enthusiasm starts to fade",
        "embarrassment about mistakes can keep you from improving",
        "Work on the part you find awkward while you have some privacy."
      ]],
    ["A horse rears under an armored rider carrying a leafy wand across the desert.",
      [
        "You’ve been wanting more freedom to make your own decisions. Now that you have a chance to go somewhere new or take on a challenge of your own choosing, what’s stopping you? If you understand what’s involved, trust yourself to learn the rest as you go.",
        "Check how soon you could start before you assume the chance has passed.",
        "Once you’ve decided you’re ready, it can be easy to assume everyone else is too. Someone affected by your plans may need more time.",
        "Make the call or put yourself forward for the opening you want. Find out how soon you could start and what you’d need to arrange first.",
        "When you’re ready to act on your own judgment",
        "haste can leave you with obligations you barely considered",
        "Choose something you can do without waiting for permission."
      ],
      [
        "You’ve had enough, and the thought of making a sudden change feels wonderful. Some of that relief may come from imagining the argument finally over. Before you commit yourself, consider whether you’d still want the same change if the conflict were resolved tomorrow.",
        "Give your anger time to pass before making a change you can’t easily undo.",
        "You could make a promise in the excitement of the moment and resent it once someone starts counting on you to keep it.",
        "Give yourself time to cool down before you answer. Then tell the person involved what you want to change and what you’re prepared to do about it.",
        "When you feel an urge to act immediately",
        "a quick way to feel better may cost you something you value",
        "Wait until the strongest feeling passes and reconsider what you want."
      ]],
    ["A queen holds a sunflower upright while a black cat sits at her feet.",
      [
        "People respond to the pleasure you take in what you do. You may be holding back for fear of drawing too much attention, especially around someone less sure of themselves. Let them see your enthusiasm. Your confidence could make it easier for them to join in.",
        "Invite someone curious to join you by showing them what you love doing.",
        "When people enjoy your company, it can be tempting to agree to every invitation. Leave time for the interests that give you so much to talk about.",
        "Share something you’re proud of with people who might enjoy it. Let yourself accept their interest without making a joke at your own expense.",
        "When you’re feeling more confident in yourself",
        "concern about seeming selfish can keep you from asking for enough",
        "Name what you’re proud of without playing down your effort."
      ],
      [
        "It can be hard to admit you’re jealous of someone you like. Perhaps they’re enjoying the kind of attention you used to feel comfortable asking for. What would you want to do again if you felt a little more sure of your welcome?",
        "You can ask for the attention you want without competing for it.",
        "You may feel tempted to withdraw from people whose company you enjoy because you’re unsure how you measure up beside someone new in the group.",
        "Think about what you admire in someone whose success stings a little. Give yourself permission to pursue the part of it you genuinely want.",
        "When you start comparing yourself with others",
        "comparison can turn something you love into a test of your worth",
        "Name the wish you’d admit to if you felt more confident."
      ]],
    ["A king leans forward on a throne decorated with lions and salamanders.",
      [
        "You can see what this could become, and you have enough experience to know where to begin. Others may be waiting to hear whether you’re willing to take the lead. Tell them why the effort matters to you and where you’d welcome their judgment.",
        "Give someone you trust a real decision to make about the work ahead.",
        "Being able to see the whole plan can make it easy to overlook how little of it you’ve actually explained to the people involved.",
        "Bring in someone whose judgment you respect and give them a real decision to make. Agree on the outcome and where they’ll have freedom to act.",
        "When you’re ready to take the lead",
        "confidence in the outcome can make you overlook practical difficulties",
        "Decide what you’ll take responsibility for and where you’ll need help."
      ],
      [
        "Why are people who welcomed your idea now so reluctant to act on it? Think about how much say they had in what they’d be expected to do. If you set the pace, you’re in a position to change it.",
        "Ask which part of the plan people would change if they had more say.",
        "When you’re quick to dismiss objections, people learn to keep problems to themselves. You could be hearing encouraging reports long after things have begun to go wrong.",
        "Ask the people doing the work what they’d change about the plan. Give particular attention to any difficulty they’ve tried to raise with you before.",
        "When progress feels too slow for you",
        "impatience can make a sensible adjustment feel like a defeat",
        "Allow enough time for the hardest part to be done well."
      ]]
  ]);

  addSuit("Cups", [
    ["A dove descends toward a cup spilling five streams of water into a lily pond.",
      [
        "A little kindness can mean a great deal when you’re beginning to let yourself feel close to someone again. Perhaps you’d almost forgotten how much pleasure you take in being affectionate. Let the person who moved you know what you appreciated about the way they treated you.",
        "Tell someone which small kindness made it easier for you to trust them.",
        "When you’ve been lonely, a warm exchange can mean a great deal. Give yourself time to learn what it means to the other person too.",
        "Respond to a gesture of affection in a way that feels natural to you. A few sincere words may be all you want to offer for now.",
        "As you let yourself care again",
        "the wish to feel close can make you trust too quickly",
        "Notice where you feel safe enough to be a little more open."
      ],
      [
        "Even with someone you care for deeply, you might feel strangely distant lately. How long has it been since you had room to feel sad, angry or simply tired without having to reassure anyone that you’re all right? Give yourself some of that consideration now.",
        "Let someone know when you’d welcome company but have little energy for conversation.",
        "You may feel obliged to return affection with more warmth than you have to give. Keeping that up could make you dread the next approach.",
        "Let someone close to you know what kind of company you’d welcome. You might want them nearby even if you have little to say.",
        "When you’re finding it difficult to feel much",
        "pretending to feel fine can keep you from getting the care you need",
        "Give yourself a private moment to admit what hurts."
      ]],
    ["Two people face each other with raised cups. Above them, a winged lion’s head crowns a staff entwined with snakes.",
      [
        "Notice how it feels to be with someone who takes as much interest in you as you do in them. Perhaps they remember a detail you mentioned in passing or ask how things turned out. What would you like them to know about you next?",
        "Share something personal and notice how carefully they treat your confidence.",
        "A strong attraction can make agreement feel especially important. You might be tempted to go along with something before you’ve told the other person what you want.",
        "Speak plainly about what you’ve enjoyed together and ask how it’s felt for them. Give each other a chance to say where you hope this is going.",
        "When you’re beginning to trust someone",
        "you may settle for less than you want to avoid disagreement",
        "Give your own wishes as much consideration as anyone else’s."
      ],
      [
        "You may miss how easy it once felt to reach out to someone. If a recent exchange left you feeling slighted, they may have come away with an entirely different impression. See whether you can talk about that moment while you both still remember it.",
        "Describe the moment that hurt before you tell someone what you think they meant.",
        "If you’re the one making all the adjustments, consider what you fear would happen if you stopped. How willing is the other person to meet you halfway?",
        "Ask what each of you thought you’d agreed to. Start with the moment that left you hurt and give them a chance to explain what they understood.",
        "When a misunderstanding has left you hurt",
        "assuming the worst makes it harder to recognize an honest mistake",
        "Check which details you know firsthand and which you’ve guessed."
      ]],
    ["Three friends lift their cups in a circle among flowers and ripe fruit.",
      [
        "There are people who’ll understand exactly why this bit of good news means so much to you. They were there when you wondered whether anything would come of your efforts. Share the pleasure with them while it’s fresh, even if you’ve been out of touch lately.",
        "Good news gives you an easy reason to call a friend you miss.",
        "You may have grown used to calling friends only when something goes wrong. They could be missing the ordinary pleasure of having a good time with you.",
        "Get in touch with the friends you’ve been meaning to see. Suggest something you know you’ll all enjoy, even if only a few of you can make it.",
        "When you have something worth sharing",
        "keeping everything to yourself may leave you feeling unnecessarily alone",
        "Talk it over with someone who knows you well."
      ],
      [
        "It’s lonely to feel left out among people you used to feel so close to. You may be trying to work out where you stand from invitations you didn’t get. Before you pull away altogether, talk to the friend whose company you miss most.",
        "Find out how the friendship feels when it’s just the two of you.",
        "It can be tempting to confide in a mutual friend when you feel excluded. Consider how you’d feel if your words made their way back to the group.",
        "Invite the person you miss to spend some time with you alone. Tell them what you’ve missed about the friendship and see how they respond.",
        "When you’re unsure how welcome you are",
        "fear of being left out can make you withdraw first",
        "Seek out the company you feel most at ease in."
      ]],
    ["A figure sits under a tree with arms folded. A hand offers a fourth cup.",
      [
        "Lately even a thoughtful invitation can feel like one more thing you’re supposed to be pleased about. Give yourself a little time before you answer. Is it this particular offer that leaves you cold, or has it been hard to take an interest in anything?",
        "Notice which part of an invitation you’d miss if it were withdrawn.",
        "Turning things down can become a habit. Someone could be offering exactly the kind of company you’ve wanted, in a form you didn’t expect.",
        "Ask what the invitation would actually involve before you decide. A shorter visit or a quieter way of spending time together might appeal to you.",
        "When little seems to hold your interest",
        "turning things down out of habit can cost you a welcome change",
        "Consider whether a smaller commitment would feel more inviting."
      ],
      [
        "Something you barely considered a while ago has begun to interest you. You may have needed that time to yourself more than you realized. If you’re ready for company again, reach out, even if you were the one who declined the last few invitations.",
        "Someone who’s respecting your need for space may be waiting for you to call.",
        "A welcome return of interest might tempt you to agree to everything you’ve missed. You may still need more time to yourself than you used to.",
        "Let someone who’s been giving you space know you’d like to see them. Suggest a time and place that would make it easy to catch up.",
        "As you begin to take an interest again",
        "trying to make up for lost time can leave you exhausted",
        "Take another look at something you once felt too tired to try."
      ]],
    ["A cloaked mourner faces three spilled cups. Two stand upright behind the figure, with a bridge in the distance.",
      [
        "You may keep going over a loss, trying to find the moment when you could have changed what happened. Be fair to yourself about what you knew then. Someone who still cares about you may be waiting for a sign that you’d welcome their company.",
        "Knowing how things ended makes your choices seem clearer than they were then.",
        "Regret can lead you to take responsibility for choices that belonged to other people. Remember how much of the outcome depended on them too.",
        "Tell someone you trust what you miss most. If you’d like them simply to listen, say so before they start looking for ways to cheer you up.",
        "When you’re trying to understand a loss",
        "regret can leave you blaming yourself for events beyond your control",
        "Be fair about how much of the outcome depends on you."
      ],
      [
        "Perhaps you caught yourself laughing with friends and felt a little guilty when you realized how long it had been since you thought of the loss. There’s room for that pleasure in your life again. What would you like to return to, even on difficult days?",
        "Let someone know you’d welcome invitations even on days you might decline.",
        "People may take your renewed interest in ordinary life as a sign that you’re ready to put everything behind you. You could feel pressure to agree.",
        "Go back to an activity you’ve missed with someone who understands what’s happened. Let them know you might want to leave early if it feels difficult.",
        "As you start enjoying ordinary things again",
        "guilt can make you turn down a pleasure you’ve missed",
        "Return to something familiar that you’ve missed having time for."
      ]],
    ["In a sheltered courtyard, one child offers another a cup filled with white flowers.",
      [
        "A kindness you remember from years ago may be much like the one you could offer someone now. What stayed with you about it? Perhaps someone remembered a detail that mattered to you or made it easy to ask for help a second time.",
        "Tell someone about a kindness they may have forgotten they ever showed you.",
        "An old affection can make you slip into looking after someone the way you used to. They may want a different kind of help these days.",
        "Tell someone about a kindness of theirs that you still remember. They may have had little idea at the time how much it meant to you.",
        "When an old memory brings you comfort",
        "you may overlook how much your needs have changed",
        "Try a kindness you remember appreciating when you needed encouragement."
      ],
      [
        "You may miss who you were with someone as much as you miss the person themselves. Before you try to renew the connection, remember what was difficult between you too. Which part of that earlier life would you want to enjoy again today?",
        "Try returning to an old interest before returning to an old relationship.",
        "People who knew you well years ago may still expect you to play a familiar part. Notice if you’re agreeing to things you’d otherwise decline.",
        "Consider what you’re hoping to find by going back. If it’s the ease you felt around old friends, start with someone who welcomes how you’ve changed.",
        "When you find yourself missing the past",
        "remembering only the good parts makes old difficulties easy to dismiss",
        "Compare what you remember wanting with what you want today."
      ]],
    ["Seven cups float in a cloud, offering visions that range from treasure to a dragon.",
      [
        "You’ve imagined several futures in enough detail to have feelings about each of them. How much do you actually know about what they’d involve? Before you give up something you value for a possibility, find out what the most tempting offer includes.",
        "Find out what the least glamorous part of your favorite option involves.",
        "It’s easy to compare the best possible outcome of a new choice with the daily frustrations of the one you’ve already made. Give both a fair hearing.",
        "Ask someone living the life you’re drawn to what they spend most of their time doing. Consider how much of that you’d enjoy yourself.",
        "When several possibilities compete for your attention",
        "imagining the best outcome can lead you to overlook the cost",
        "Find out what the most appealing possibility would require of you."
      ],
      [
        "Now that you know more about what each choice involves, some of the things you dreamed about have lost their appeal. Trust what you’ve learned about yourself. Which possibility still interests you when you think about how you’d spend an ordinary day?",
        "Keep the choice you’d still want after hearing about its least enjoyable part.",
        "After a long period of indecision, any definite answer can feel like a relief. Take care that you’re choosing something you actually want to live with.",
        "Set aside the options you already know you’d decline. For the one you keep coming back to, find out what you’d need to do to begin.",
        "As you get clearer about your priorities",
        "the desire for a definite answer may outweigh a sensible doubt",
        "Set aside the possibilities you already know you’d turn down."
      ]],
    ["A traveler leaves eight carefully stacked cups and walks into the hills under a changing moon.",
      [
        "You’ve put a great deal into making this work, and much of it still does. That’s part of what makes leaving so difficult. If you’ve asked for what you need and nothing has changed, consider how you’d feel about staying another year on the same terms.",
        "Give your unmet needs as much weight as the years you’ve invested.",
        "You may be waiting for something to go badly wrong so you’ll feel justified in leaving. A persistent sense of something missing deserves your attention too.",
        "Consider what you hope to have more of once you leave. Finding out where you could begin to look for it may help you decide.",
        "When you’re considering leaving something familiar",
        "loyalty to the past can keep you somewhere you feel lonely",
        "Decide what would have to change to make the effort worthwhile."
      ],
      [
        "Every time you start to leave, you remember how good it can be and decide to give it a little longer. What has changed since the last time you felt this way? Look for something you could reasonably count on once the relief of making up wears off.",
        "Look for a change that lasts beyond the first few days of making up.",
        "The loneliness of the first few days apart can make familiar difficulties seem quite manageable. Remember how often those difficulties brought you to this point.",
        "Talk through what would need to be different for you to stay. Ask what each of you is willing to do and when you could expect to see it.",
        "When you’re tempted to give this another chance",
        "familiarity can make an old disappointment seem easier to live with",
        "Look for evidence that a familiar problem is actually getting better."
      ]],
    ["A seated host folds his arms before a curved display of nine cups.",
      [
        "For once, something has turned out very much the way you hoped it would. You know better than anyone how long you’ve wanted this and why. Let yourself enjoy the particular pleasures you imagined before you start thinking about what else you’d like to achieve.",
        "Decide what would feel like enough before you set yourself another goal.",
        "It can be hard to say you’re content around people who keep asking what you’ll do next. Their ambitions for you might be quite different from your own.",
        "Give yourself time to do the very thing you looked forward to when you first wanted this. Enjoy it in whatever company suits you best.",
        "When you finally get something you wanted",
        "the habit of wanting more can cut your enjoyment short",
        "Enjoy something you’ve been putting off until you feel you’ve earned it."
      ],
      [
        "It’s a strange disappointment to get what you wanted and find yourself still longing for something. You may have hoped that success would bring a sense of security or someone’s approval along with it. What were you counting on feeling once you got here?",
        "Consider whose approval you were hoping to win and whether you still want it.",
        "A more impressive version of the same achievement might sound appealing just now. Consider what you expect it to give you that this one didn’t.",
        "Think about a recent occasion when you felt genuinely content. What did you have then that’s been missing from the success you’re trying to enjoy?",
        "When success brings less satisfaction than you expected",
        "you risk pursuing a reward that leaves your real need unmet",
        "Recall when you last felt content and identify what helped."
      ]],
    ["Two adults raise their arms to a rainbow of cups as children dance beside them.",
      [
        "There’s a particular happiness in making plans with people you can trust to be there. Think of the ordinary ways you’ve cared for each other over the years. As your lives change, talk together about what you hope will stay the same.",
        "Ask which everyday tradition each person would most miss if it ended.",
        "It’s easy to take for granted the person who keeps everyone in touch. They may be longing for someone else to make plans that include them.",
        "Ask the people closest to you which parts of your life together they most enjoy. Make room for those things as you decide what comes next.",
        "When you’re thinking about a future together",
        "assuming everyone wants the same thing can lead to disappointment",
        "Protect a familiar routine that helps you feel close to others."
      ],
      [
        "Someone you love may want a future quite different from the one you imagined together. You’re allowed to feel sad about losing that hope. Give each other time to talk about what you still want to share and where you need room to choose separately.",
        "Let each person describe a happy future before you decide what you can share.",
        "If keeping everyone happy has become your responsibility, you may be making promises on someone else’s behalf that they have little desire to keep.",
        "Speak to the person whose wishes have been hardest for you to accept. Ask what they hope will change and what they’d like to keep between you.",
        "When a shared hope begins to change",
        "trying to keep everyone happy can leave your own wishes unspoken",
        "Describe the future you’d choose if nobody else had a say."
      ]],
    ["A young figure peers into a cup and finds a fish looking back.",
      [
        "A few words from someone have stayed with you, and you may still be wondering why. Perhaps you’re beginning to recognize an affection you didn’t know you felt. Give yourself a little time to enjoy the feeling and see what else you notice.",
        "Notice whether you miss the person or the feeling of being noticed.",
        "It’s tempting to take a moment that felt special to you as a sign of what someone else feels. There’s still a great deal to learn about them.",
        "If you’d like someone to know they moved you, tell them which words stayed with you. You can leave the deeper questions for another time.",
        "When a feeling catches you by surprise",
        "trying to explain every feeling can turn curiosity into worry",
        "Describe what moved you before trying to explain it."
      ],
      [
        "You may be making jokes about something you wish someone would take seriously. It feels safer to leave yourself a way to laugh it off if they don’t respond. Would you feel comfortable telling them in private how much their answer matters to you?",
        "Give them another chance to answer once they know you were serious.",
        "You could be taking a casual response as a rejection when the other person had little idea how much courage it took you to speak.",
        "Try saying the part you usually leave out when you tell this story. Choose someone who’s been gentle with your feelings in the past.",
        "When you’re afraid of being taken lightly",
        "making light of your feelings can hide how much you care",
        "Put what matters most into words you’d feel comfortable saying aloud."
      ]],
    ["A knight carries a cup across a dry plain toward a stream.",
      [
        "You’ve thought a good deal about how to tell someone what you feel. The care you put into the occasion can mean as much as the words themselves. Think about what would put them at ease and give them room to respond in their own time.",
        "Leave room for the other person to suggest a different time or place.",
        "You may have imagined the moment so often that you already know how you want it to go. Leave space for an answer that surprises you.",
        "Make the invitation personal. Mention something they told you they’d love to do and ask if they’d enjoy doing it together sometime soon.",
        "When you’re ready to express how you feel",
        "imagining a perfect response may make a sincere one feel disappointing",
        "Choose a way to show your care that feels natural to you."
      ],
      [
        "Someone may mean every word of a beautiful promise and still have trouble keeping it. If the warmth between you comes and goes, pay attention to what happens after the apologies. Can you rely on them any more today than you could a month ago?",
        "Notice whether the same hurt keeps returning after each sincere apology.",
        "You may be giving someone credit for the future they’ve described while making excuses for how little time they have for you in the present.",
        "Ask for something specific you can both agree to now. Give yourself a chance to see whether they follow through before you make larger plans together.",
        "When hope makes a promise especially appealing",
        "good intentions may persuade you to overlook a disappointing pattern",
        "Look for a recent example of good intentions followed by action."
      ]],
    ["At the water’s edge, a queen studies an ornate cup with a closed lid.",
      [
        "You can tell that something matters to someone even when they’re having trouble talking about it. Your willingness to listen without hurrying them may be the kindest thing you can offer. Trust them to tell you what it means when they’re ready.",
        "Ask what would help before offering the comfort you’d want in their place.",
        "Because you recognize part of what someone is going through, you may assume the rest feels much as it did for you. Let them describe it for themselves.",
        "Ask whether they’d like company, advice or a chance to talk things through. Their answer can help you offer the kind of care they’d welcome most.",
        "When you sense that someone has more to say",
        "you may overlook a telling detail because the situation feels familiar",
        "Check your first impression against what you’ve actually seen and heard."
      ],
      [
        "You’ve been so attentive to someone else’s distress that you may be arranging your whole day around how they feel. What happens to your own concerns when they need you again? You deserve someone who’ll listen to you with the same patience you offer so freely.",
        "Decide when you’re free to listen before answering the next request for help.",
        "Saying yes can spare you the immediate discomfort of seeing someone disappointed. Over time it could leave you feeling resentful toward a person you care about.",
        "Before you offer more help, consider what you need for yourself today. Tell them when you’ll be free to listen and how much time you have.",
        "When someone else’s worries occupy your thoughts",
        "you risk growing resentful if you keep putting yourself last",
        "Set aside enough time today to attend to a need of your own."
      ]],
    ["A king sits on a stone throne in a restless sea. A ship and a fish ride the waves.",
      [
        "People who disagree may both trust you enough to tell you how they feel. You don’t have to decide who’s right to be helpful. Sometimes the most generous thing you can do is help each person hear what the other has been trying to say.",
        "Ask each person what they most want the other to understand.",
        "When people turn to you for reassurance, you may feel responsible for making everyone happy. Be careful what you promise on someone else’s behalf.",
        "Give each person time to explain what matters to them. Before you offer an opinion, check that you’ve understood the part they found hardest to say.",
        "When strong feelings call for a steady response",
        "trying to be fair can leave your own feelings out of consideration",
        "Consider what seems fair when you take your own feelings seriously too."
      ],
      [
        "You may have gone quiet because you were afraid of what you’d say if you kept talking. That pause may have helped you regain your composure. If the other person is still waiting to hear from you, let them know when you’ll be ready to return.",
        "Tell them when you’ll be ready to talk and follow through.",
        "When one person decides how long a silence lasts, the other may feel they have to give in just to get the conversation going again.",
        "Tell them what made it hard to keep talking. If you spoke harshly or left them guessing, acknowledge the effect that had on them.",
        "When you need time to regain your composure",
        "silence may prolong the very discomfort you hoped to avoid",
        "Decide when you’ll return to the issue and keep that commitment."
      ]]
  ]);


  addSuit("Swords", [
    ["A hand lifts a sword through a crown above a ridge of distant peaks.",
      [
        "You may finally understand why an arrangement that seemed so reasonable has been troubling you. Perhaps you agreed to something you never really wanted. Say what you know now, even if it means changing an answer you gave in good faith.",
        "Be clear about which parts of the agreement you’d still be glad to honor.",
        "There’s a temptation to say everything you’ve ever held back once you find the words. Too much at once could obscure the point you most want understood.",
        "Try telling someone you trust what you’ve decided. Listen for the moment you start explaining why you ought to feel differently about it.",
        "When you finally understand what’s been troubling you",
        "you may dismiss a reasonable doubt for the sake of certainty",
        "Put your main concern into words you could say aloud without apology."
      ],
      [
        "What sounded like a promise to you may have been little more than a possibility to someone else. Before you make plans around it, go back to what was actually said. A little embarrassment now could spare you considerable disappointment later.",
        "Ask what you can safely count on before you turn down other offers.",
        "When you badly want a matter settled, almost any definite answer comes as a relief. Pay attention if you still can’t explain what was agreed.",
        "Ask the other person what they expect to happen next and when. You’ll soon hear whether you came away from that conversation with the same understanding.",
        "When you’re unsure what to believe",
        "it’s tempting to settle for an answer that sounds reassuring",
        "Check the assumption that would make the biggest difference if you were wrong."
      ]],
    ["A blindfolded woman balances two crossed swords. Behind her, rocks break the surface of the sea.",
      [
        "How much longer would you need to think this over if you knew nobody would be disappointed? Perhaps you’ve been giving each side such a fair hearing that you’ve barely considered what you want. Your wishes matter in this decision too.",
        "The consequences you’re willing to live with can tell you which choice fits.",
        "Silence can look like agreement to someone who’s counting on you. The longer you wait, the harder it may become to tell them you’re still unsure.",
        "Consider what you’re hoping to learn by waiting. If the facts are already clear, give yourself a chance to think privately about which consequences you can accept.",
        "While you’re trying to be fair to everyone",
        "you risk losing a choice simply by putting it off",
        "Consider which outcome you’d choose if nobody knew what you’d decided."
      ],
      [
        "You’ve heard so many opinions that you may have trouble remembering what you thought in the first place. Something you’ve been reluctant to admit could settle the matter for you. Give that thought your full attention before you ask anyone else what to do.",
        "Notice which answer you’re hoping to hear when you ask for advice.",
        "Be careful about saying yes simply to put an end to the pressure. You may feel very differently once everyone stops asking for an answer.",
        "Tell the people involved when they can expect a decision. Use the time you’ve asked for to consider the option you’ve felt least free to discuss.",
        "When you feel pressed to make up your mind",
        "too much advice may leave you doubting your own experience",
        "Recall your first preference before considering what anyone else would advise."
      ]],
    ["Three swords pierce a red heart against a curtain of rain.",
      [
        "It hurts to hear something that changes how you understand a relationship. You may find yourself going back over earlier conversations and hearing them differently now. Give yourself time to take in what you’ve learned before deciding how much more you want to ask.",
        "Be fair to yourself about what you could have known at the time.",
        "In trying to be fair to the person who hurt you, you may find yourself explaining away the very thing you need them to acknowledge.",
        "Try putting the hardest truth into words with someone you trust. You may need a chance to hear yourself say it before you decide what comes next.",
        "When the truth hurts more than you expected",
        "blaming yourself can make it harder to recognize what you need",
        "Give yourself time to absorb what you know before seeking more answers."
      ],
      [
        "There may be days now when the hurt hardly enters your mind, followed by an ordinary remark that brings it all back. You haven’t lost the ground you gained. Notice what still hurts, especially if there’s something you never had a chance to say.",
        "You can ask for an apology long after the moment has passed.",
        "Relief at being on speaking terms again can make it tempting to promise that everything is forgiven before you know how you feel.",
        "If you’re considering reconciliation, think about what would help you trust this person again. Ask whether they’re willing to do their part over time.",
        "As you begin to feel less hurt",
        "it’s easy to expect more of yourself than you’re ready for",
        "Name what still hurts and consider what might bring you some relief."
      ]],
    ["A stone knight lies in repose beneath three swords. A fourth runs along the side of the tomb.",
      [
        "You’ve given this matter a great deal of thought, and you may have reached the point where thinking harder leaves you less certain. Unless something truly needs an answer today, let it wait. You’re entitled to some rest even while the outcome is undecided.",
        "Decide when you’ll reconsider the problem so you can rest in the meantime.",
        "A break won’t give you much relief if you spend it rereading messages and working out how you’ll respond to every possible objection.",
        "Agree on a time to return to the discussion. Knowing when you’ll have another chance to speak may help you leave it alone for a while.",
        "When you’ve been thinking it over for hours",
        "even a manageable difficulty may seem overwhelming through sheer fatigue",
        "Set the matter aside until you’ve had a chance to rest."
      ],
      [
        "You may be eager to get back to normal after a difficult stretch, especially if other people have been covering for you. See how much energy you actually have before you take everything on again. Feeling restless can be a poor measure of how rested you are.",
        "Pay attention to how you feel the day after taking on more.",
        "Watch for the urge to make up for lost time by agreeing to more than you could comfortably manage even on a good day.",
        "Try returning to the part of your usual routine you’ve missed most. See how you feel afterward before promising anyone when you’ll be fully available.",
        "As you begin to feel ready for more",
        "expecting too much too soon can leave you exhausted again",
        "See how you feel after a modest effort before committing to more."
      ]],
    ["One person gathers swords while two others walk away under a ragged sky.",
      [
        "Even when you’re right, you can find yourself wishing the argument had ended differently. If someone had to feel small for the matter to be settled, there’s likely more trouble ahead. Consider what you want to be possible between you after this disagreement.",
        "Find out whether the person who stopped arguing actually changed their mind.",
        "When a disagreement turns personal, the satisfaction of having the last word can be brief. What you reveal in anger may be difficult to take back.",
        "If the discussion has turned into an exchange of insults, consider ending it for now. Say what would need to change before you’d be willing to try again.",
        "When you’re determined to prove a point",
        "the need to win can cost you something you care about more",
        "Decide what you’d regret losing even if you got your way."
      ],
      [
        "Perhaps you’re tired of being at odds with someone you once felt close to. You can regret a cruel remark and still have a good reason to be angry. Acknowledge your part plainly and see whether the other person is willing to do the same.",
        "Explain what you’ll do differently the next time you’re angry.",
        "The first person to reach out can end up accepting all the blame just to keep the conversation going. Notice if that’s happening to you.",
        "If you owe an apology, start with the specific thing you wish you’d done differently. Give the other person time to respond before raising your own grievance.",
        "As you reconsider your part in what happened",
        "you may accept too much blame simply to have some peace",
        "Take responsibility for the part you can honestly put right."
      ]],
    ["A boatman carries two passengers and six swords across a stretch of water.",
      [
        "Leaving a painful situation may bring more sadness than relief at first. You’re giving up something familiar, perhaps with people you still care about. Let someone help you through the practical business of moving on while you get used to what’s changed.",
        "Remember what made you leave on the days you miss what you had.",
        "When the worst of the conflict is over, it’s easy to forget how much effort it took to get through an ordinary day there.",
        "Take up an offer of help with the transition, especially if someone knows the arrangements you’ll need to make and can spare you some uncertainty.",
        "While you’re adjusting to a change you needed",
        "the comfort of familiarity can draw you back into an old difficulty",
        "Keep one familiar comfort while you get used to doing things differently."
      ],
      [
        "What keeps bringing you back to a situation you’d made up your mind to leave? Perhaps someone depends on you, or the practical arrangements are harder than you expected. Work out what genuinely needs settling and where you could use some help.",
        "You can decide to leave before you know how to manage every detail.",
        "You could spend a long time waiting for someone to understand why you’re leaving. Consider how much of your future depends on getting their agreement.",
        "Look at the last time you postponed the change. What got in the way then, and who might be able to help with that particular difficulty?",
        "When you keep putting off a change you want",
        "you may be waiting for peace of mind that only comes afterward",
        "Identify what genuinely needs settling before you can move on."
      ]],
    ["A figure slips away from a camp with five swords, glancing back at the two left behind.",
      [
        "You may have good reason to keep your plans to yourself while you work out what’s possible. The delicate question is whether someone is making a choice on the strength of an impression you’ve allowed them to keep. Think carefully about what they’re entitled to know.",
        "Correct a misleading impression without sharing more than the other person needs to know.",
        "An explanation can be accurate in every detail and still leave out the part that would change your mind. Notice which questions remain unanswered.",
        "Before sharing your plans, consider who needs the information to make a fair choice of their own and who would simply like to know.",
        "When you’re weighing how much to reveal",
        "avoiding an awkward truth now can leave you fewer choices later",
        "Consider what you’d need to know to make an informed choice."
      ],
      [
        "It’s tiring to keep track of what you’ve told different people, especially when a small omission has grown into a serious misunderstanding. You may feel ready to explain what happened. Start with the part you’ve been most tempted to leave out again.",
        "Give the other person time to reconsider what they agreed to.",
        "Relief at finally hearing the truth may tempt you to accept the first explanation. There could still be important decisions to revisit in light of what you know.",
        "If you’ve misled someone, tell them what they need to know while they can still act on it. Ask what you can do to put things right.",
        "When keeping something to yourself becomes tiring",
        "a small misunderstanding may grow while you hesitate to correct it",
        "Start with the fact you’ve found hardest to acknowledge."
      ]],
    ["A blindfolded woman stands loosely bound among eight swords on wet ground.",
      [
        "After enough refusals, you may have stopped asking what else is possible. Some of the limits you face are real and deserve to be taken seriously. It’s worth finding out whether the answer you were given some time ago still applies to you today.",
        "Ask someone familiar with your options who has no stake in your choice.",
        "Someone who benefits from your staying put may be very convincing about how few choices you have. Take care whose judgment you rely on here.",
        "Find someone familiar with your circumstances who has nothing to gain from your decision. Ask what choices they see and what each would actually involve.",
        "When you can’t see a way forward",
        "you may still be treating an old refusal as a permanent limit",
        "Check whether the limit you’ve been living with still applies."
      ],
      [
        "It can be surprising how often you still look for permission from someone who no longer has a say in your life. It takes time to trust your own judgment again. Start with a choice whose consequences you’re comfortable handling for yourself.",
        "Choosing the opposite of what someone expects can still give them too much influence.",
        "You may be so determined to prove you’re free of someone’s influence that you dismiss a choice you’d genuinely enjoy simply because they’d approve.",
        "Think of a decision you usually leave to someone else. Work out what you’d prefer before you invite them to give you their opinion.",
        "As you regain a little freedom to choose",
        "the habit of asking permission can make you overlook your own preference",
        "Make one small choice according to your own preference."
      ]],
    ["A person sits upright in bed with their face in their hands. Nine swords line the dark wall.",
      [
        "Something you fear may be taking up as much of your life as if it had already happened. In the middle of the night it can be hard to tell what’s likely. Share the worry with someone who can help you judge what actually needs attention.",
        "You can prepare for a possibility without treating it as a certainty.",
        "If you’re feeling guilty, you may be taking responsibility for things you couldn’t have known or prevented. Be fair about what was within your control.",
        "Talk through the particular outcome you dread. Knowing who you could turn to and what you could do might make the uncertainty easier to bear.",
        "When a private worry keeps you awake",
        "imagining every possible setback can make the worst one seem likely",
        "Separate what has already happened from what you’re afraid might happen."
      ],
      [
        "It can take courage to tell someone how frightened you’ve been. Perhaps you expected criticism and found understanding instead. If the worry keeps returning, let that first conversation be the beginning of the support you get, even on days when you seem to be managing well.",
        "Let someone know when you’d welcome another call, especially after a difficult night.",
        "After a little relief, you may feel embarrassed about how much you shared and start insisting you’re fine before you’ve had the help you need.",
        "Tell a friend who’s been following your progress when the worry is hardest to bear. Ask if you can talk again around that time, even briefly.",
        "As a worry begins to lose its hold",
        "you may miss out on help by pretending you’re fine",
        "Tell someone you trust which part you’ve found hardest to face alone."
      ]],
    ["Ten swords pierce a fallen figure’s back. A strip of gold appears below the black sky.",
      [
        "You may have come to the painful end of something you tried very hard to save. There’s a particular exhaustion in knowing you’ve done all you can. For now, let yourself be finished with the effort, even if you’re still a long way from accepting the loss.",
        "You’re allowed to stop trying before everyone agrees you’ve done enough.",
        "In the first shock of an ending, you may decide that everything you gave was wasted. Give yourself time before passing judgment on those years.",
        "Consider which duties ended when the arrangement did. You may still be doing a great deal for people who no longer keep their commitments to you.",
        "When you’ve given as much as you can",
        "trying to salvage everything could cost you the rest you need",
        "Consider which part of your effort you could safely bring to an end."
      ],
      [
        "Perhaps the first sign that you’re recovering is how far ahead you’re willing to make plans again. What happened may still hurt, and you’ve begun to imagine a future beyond it. Take that interest seriously, even if the first thing you want is quite ordinary.",
        "Make a plan you can look forward to without having to feel fully recovered.",
        "A better day can make it tempting to try once more with the very situation that exhausted you. Look closely at what has changed there.",
        "Get back in touch with someone whose company you missed while you were getting through the worst of it. Make plans you can comfortably keep.",
        "As you begin to want things for yourself again",
        "bracing for another disappointment can keep you from enjoying a real improvement",
        "Make time this week for something you’ve begun to look forward to."
      ]],
    ["A young figure stands on a windy hill with a sword raised and eyes turned to the side.",
      [
        "A detail that seems unimportant to everyone else may be exactly what you need to understand. Go ahead and ask the question, even if you’re new to the subject. Your willingness to admit what you don’t know could help someone else speak up too.",
        "Find out who knows firsthand before deciding whose account to trust.",
        "Curiosity can sound like suspicion when you ask several questions without explaining why. Someone who feels accused may become reluctant to tell you more.",
        "Take the detail that puzzles you to someone who knows the subject firsthand. Ask how it fits with what you’ve already been told.",
        "When a small detail makes you curious",
        "looking for confirmation can make you miss a better explanation",
        "Find out more about the detail that doesn’t quite fit."
      ],
      [
        "You may be listening so closely for signs of criticism that an innocent remark feels like confirmation of your worst suspicion. Try to recall the exact words that bothered you. How differently might you have heard them on a day when you felt more confident?",
        "Ask what someone meant before defending yourself against criticism they may never have intended.",
        "It’s easy to repeat a rumor in the course of trying to find out whether it’s true. Think about who could be hurt in the process.",
        "If a comment is still bothering you, ask the person who made it what they meant. Tell them how it sounded to you and hear them out.",
        "If you find yourself reading too much into things",
        "even a small uncertainty may seem to confirm your worst suspicion",
        "Consider the kindest explanation that still accounts for all the facts."
      ]],
    ["A knight charges into a strong wind with sword raised and cloak flying.",
      [
        "It takes courage to say openly what everyone else has been discussing in private. If a decision is about to be made on mistaken information, this is a good time to speak. Be direct about what you know and why the timing matters.",
        "Start with the fact that could change the decision while there’s still time.",
        "Knowing exactly what you want to say can make it hard to hear an interruption, even when someone has information that would change your approach.",
        "Take your concern to the person who can act on it. Explain what’s at stake and what you’d like them to do while the opportunity lasts.",
        "When you feel a strong urge to act",
        "a quick decision may leave you with consequences you haven’t considered",
        "Act first on the part that would genuinely suffer from delay."
      ],
      [
        "In your hurry to put something right, have you had a chance to hear what the person involved wants from you? Slow down long enough to ask. A decision made on their behalf could leave them with a problem you won’t be there to handle.",
        "Find out whether someone wants your help before you commit them to a solution.",
        "The urgency in someone’s voice can be persuasive. Watch for pressure to commit before you’ve had a chance to consider who will be affected.",
        "Before you send an angry reply, decide what you want the other person to do after reading it. See whether your words make that outcome more likely.",
        "When you’re impatient to put things right",
        "you risk creating a second problem in your haste",
        "Check how easily you could undo your next move if circumstances changed."
      ]],
    ["A queen holds a sword upright and extends her other hand toward the open air.",
      [
        "You’ve learned enough from experience to recognize when a familiar excuse is wearing thin. You can hear someone out with genuine sympathy and still be clear about what you’re willing to accept. Say where you stand while there’s still time for them to make other arrangements.",
        "A clear refusal gives someone more freedom to plan than a reluctant maybe.",
        "You may understand the reasons behind someone’s behavior so well that you forget to tell them what it’s been like for you to live with it.",
        "If you’ve decided to say no, give the person a clear answer. Explain as much of your reasoning as you feel comfortable sharing and let it stand.",
        "When you know what you’re willing to accept",
        "making too many exceptions can weaken a limit you still need",
        "Decide how far you’re willing to go before making a commitment."
      ],
      [
        "A remark may have touched a hurt you thought you’d put behind you. Perhaps you know exactly what to say to make the other person feel it too. Give yourself a moment to consider whether you’d prefer them to understand why it hurt so much.",
        "Say what hurt before anger makes it harder for someone to hear you.",
        "When you’ve had good reason to doubt someone before, it’s easy to hear the same excuses in a very different person’s account of what happened.",
        "Try saying which part of the conversation hurt you without guessing at the other person’s motives. Their response may tell you a great deal.",
        "When you feel yourself getting defensive",
        "an old disappointment may lead you to expect the same outcome again",
        "Judge what’s happening now on the evidence you have today."
      ]],
    ["A king faces straight ahead with his sword held high. Butterflies decorate the throne.",
      [
        "Someone may be counting on you to make a fair decision even if it costs you their approval. Give each person a chance to correct the facts as you understand them. Then explain what mattered most in your judgment and take responsibility for the choice.",
        "Set the standard before you know whose side it favors.",
        "The person who speaks most convincingly may also have had the most time to prepare. Be careful how much weight you give to composure.",
        "Consider whether you’d reach the same decision if the people involved changed places. If your answer changes, look closely at what influenced you.",
        "When you’re trying to reach a fair decision",
        "a reasonable explanation may discourage you from considering another one",
        "Consider what evidence would be enough to change your mind."
      ],
      [
        "Someone who’s very good at arguing a case may have made you doubt your right to question it. Pay attention if the rules seem to change whenever you raise a reasonable objection. You’re entitled to ask how a decision affecting you was reached.",
        "Ask for a second opinion if reasonable questions keep getting dismissed.",
        "People may appear to agree with you because they’ve seen what happens to anyone who objects. Consider how much honest advice you’re still getting.",
        "Seek another opinion from someone qualified to judge the matter independently. Give them the original facts so they can draw their own conclusions.",
        "When you’re starting to doubt your own judgment",
        "mistaking confidence for expertise can lead you to discount your own experience",
        "Check the facts behind the explanation you’ve felt least free to question."
      ]]
  ]);

  addSuit("Pentacles", [
    ["A hand offers a gold coin above a garden path. An arch opens onto distant mountains.",
      [
        "Something you’ve wanted to do for a long time may finally be within reach. An offer of work, a little financial help, or access to someone’s expertise could make the difference. Follow up while the offer is open and find out what it would take to begin.",
        "A small offer may be enough to try something you couldn’t afford to risk before.",
        "An opportunity can be easy to overlook when it comes with less money or recognition than you hoped for. Consider what it would let you learn.",
        "Tell the person making the offer what you’d like to accomplish. Ask which resources you could count on and how soon you could begin.",
        "When something you’ve wanted finally seems possible",
        "waiting for a better opportunity could cost you a good one",
        "Find out what you could begin with what’s available today."
      ],
      [
        "It’s disappointing when an offer you’ve counted on keeps getting delayed. Before you put any more of your own money or time into it, find out what’s actually available. You might still be able to make a more modest beginning.",
        "Keep other options open until you know when the promised help will arrive.",
        "An affordable start can be misleading if the cost of continuing rises sharply after the first few months. Look beyond the initial invitation.",
        "Ask which expenses you’d have to cover yourself and when they’d come due. Consider whether you’d still be comfortable if the promised help arrived late.",
        "When a promising start keeps getting delayed",
        "counting on uncertain support can leave you committed beyond your means",
        "Start with what you can manage even if help comes late."
      ]],
    ["A dancer juggles two coins inside a looping ribbon while ships ride high waves.",
      [
        "It takes considerable skill to keep two important commitments going when neither one makes quite the same demands from week to week. You seem to be learning when to give each your attention. A little flexibility in what you promise now will serve you well.",
        "Decide which promise can wait before both of them feel urgent.",
        "When you’re good at making last-minute adjustments, people can assume you’re always available. They may have little idea what you’ve rearranged for them.",
        "Find out which dates are flexible before the next busy stretch. You may be able to give both commitments more attention by moving one of them.",
        "While several parts of your life compete for attention",
        "you may overlook an important need while attending to urgent ones",
        "Decide what can wait a little longer and give the rest your attention."
      ],
      [
        "If one late payment or a change of plans throws everything into confusion, you may be trying to manage more than your circumstances allow. You’ve probably made a great many adjustments already. It’s time to reconsider the size of the commitments themselves.",
        "A smaller ongoing commitment may help more than another temporary extension.",
        "Paying for one obligation with the time or money you’ve set aside for another can make it hard to see how far behind you’ve fallen.",
        "Speak to the person expecting something from you before the deadline passes. Ask whether a smaller commitment or a later date would still be useful.",
        "When a small setback disrupts your whole day",
        "trying to manage everything may leave you too tired to choose wisely",
        "Reduce one recurring demand enough to leave room for the unexpected."
      ]],
    ["In a vaulted building, a mason stands on a bench. Two visitors consult a drawing.",
      [
        "Someone else’s experience could improve a piece of work you care about, especially if they know a part of it you’re still learning. Invite them in while you can use their advice. You have something valuable to teach them about your own part as well.",
        "Ask for advice while you can still use it without starting over.",
        "A decision that looks simple to the person making it may create hours of extra work for someone whose advice nobody thought to ask.",
        "Show an early example to the people who’ll use what you’re making. Ask them to walk you through how it would work for them.",
        "When you could use a little more experience",
        "pride may keep you from asking for advice that could spare you trouble",
        "Seek advice from someone who’s dealt with the part you find hardest."
      ],
      [
        "Everyone may be working hard and getting increasingly frustrated with one another. Before you conclude that someone is doing a poor job, compare what each of you understood you were asked to do. One of you may still be following a plan the others have abandoned.",
        "Agree on an example of good work before asking anyone to start again.",
        "If you quietly redo someone else’s work every time, they may never learn what you needed and you may end up resenting them for it.",
        "Choose a part of the work that keeps going wrong. Get the people responsible together to agree on an example they’d all be happy to accept.",
        "When your efforts keep producing unexpected results",
        "an unclear aim can leave you repeating work you’ve already done",
        "Describe what you’d be happy to see happen in practical terms."
      ]],
    ["A seated figure holds one coin close, balances another on a crown and pins two underfoot.",
      [
        "When you remember what it was like to go without, it makes sense to be careful with what you’ve earned. Give yourself the security of knowing how much you need to keep in reserve. You may find you can afford a little more enjoyment than you thought.",
        "A clear savings goal helps you recognize when you can afford to spend.",
        "If the amount you need to feel safe keeps increasing, you may be putting off the very comforts you worked so hard to afford.",
        "Decide what you can comfortably spare before anyone asks you for help. It’s easier to be generous when you know your own needs are covered.",
        "When you feel protective of what you’ve earned",
        "fear of losing what you have can keep you from enjoying it",
        "Decide how much you need to keep in reserve to feel secure."
      ],
      [
        "A rule you made when money was scarce may still be governing your choices long after your circumstances have changed. Perhaps you can afford to pay for help with something you’ve always done yourself. Consider what you’d do with the time you got back.",
        "Revisit a restriction you set when you had less to spare.",
        "After a long period of restraint, it’s tempting to say yes to everything at once. Leave yourself enough to keep the freedom you’re beginning to enjoy.",
        "Look again at an expense you’ve been refusing out of habit. What difference would it make to your daily life, and can you comfortably afford it now?",
        "As you reconsider what you can do without",
        "you risk giving up a comfort you still need",
        "Try relaxing one rule you made when your circumstances were different."
      ]],
    ["Two travelers pass a bright stained-glass window in the snow. One walks on crutches.",
      [
        "It can be lonely to keep turning down invitations because you can’t afford to go, especially when you’d rather keep the reason private. People may have mistaken your absence for a lack of interest. Let someone you trust know how much you’d appreciate their company.",
        "Suggest a way to meet that won’t require you to explain your finances.",
        "Shame about a difficult stretch can make you decide in advance that you’d be unwelcome. Someone who would gladly include you may have no idea why you’re struggling.",
        "If you need practical help, name the most pressing difficulty to someone you trust. A ride or a meal might make this week considerably easier.",
        "When you feel left out of ordinary pleasures",
        "keeping a struggle private can make it harder to find support",
        "Let someone you trust know what would make today a little easier."
      ],
      [
        "After a period of getting by on very little, a small improvement can mean a great deal. Perhaps there’s enough now to take care of something you’ve had to put off. Accept the help that’s available while you find your footing again.",
        "Find out how long you can count on help with your expenses.",
        "Once the immediate difficulty passes, you may feel obliged to give up support before you’re ready. Consider what you’ll need to stay on your feet.",
        "Go back to someone who offered help when you felt too overwhelmed to answer. Tell them what would make a difference to you now.",
        "As you get a little relief at last",
        "you may take on too much again before you’re ready",
        "See what help is available for the need you’ve put off longest."
      ]],
    ["A figure holding a small balance drops coins into the hands of one of two people kneeling below.",
      [
        "You might be in a position to make someone’s life considerably easier at very little cost to yourself. Ask what would be useful before you decide how to help. If you’re the one receiving, give yourself the same consideration you’d gladly extend to someone else.",
        "Offer only what you could give without resentment if nothing came back.",
        "Splitting a cost equally can leave one person struggling to pay for necessities while the other barely notices the expense. Consider how much each can comfortably manage.",
        "If you’d like to help someone, make a specific offer they can freely decline. Leave them room to suggest something that would suit them better.",
        "When you’re deciding how much you can spare",
        "giving more than you can sustain may turn generosity into resentment",
        "Work out what you can give without neglecting your own needs."
      ],
      [
        "A favor you were grateful for may have become an obligation you never agreed to. If someone brings up what they’ve done for you every time you disagree, it’s worth asking what they expected in return. You can appreciate their help and still make your own decisions.",
        "Clarify what’s expected in return before you accept any more help.",
        "If you find yourself offering more than you can afford, consider whether you’ll feel let down if the other person never returns the favor.",
        "If the terms of an exchange have become unclear, ask whether the help was a gift or a loan. Discuss what you can reasonably give back.",
        "When gratitude begins to feel like obligation",
        "you may agree to more than you can comfortably give",
        "Separate what you agreed to do from what you feel obliged to do."
      ]],
    ["A gardener rests on a tool beside a plant heavy with coins.",
      [
        "You’ve given something enough time and effort to expect a little evidence that it’s working. Look back at what you hoped would be different by now. If the changes are small but steady, you may have good reason to keep going a while longer.",
        "Look for changes in what comes more easily, even if results are slow.",
        "Checking for results too often can make a worthwhile effort seem disappointing. Think about how long it would reasonably take for a change to show.",
        "Ask someone familiar with this kind of undertaking what signs of progress they’d expect by now. Compare their experience with what you’ve seen for yourself.",
        "After you’ve given something a fair chance",
        "it’s easy to miss progress that happens a little at a time",
        "Compare what’s improving with what still takes as much effort as ever."
      ],
      [
        "It’s hard to admit how little you’re getting back from something you’ve given so much of yourself to. Perhaps you’ve kept going because stopping would make those years feel wasted. If you knew then what you know now, how much longer would you agree to try?",
        "Consider what you could accomplish elsewhere with the time you’re about to give.",
        "Beware of a promise that gets renewed each time you’re about to leave. Look at how much has actually changed since you first heard it.",
        "Consider what else you could do with the next six months. Give that possibility the same serious attention you’ve given to making this work.",
        "When you’re wondering how much longer to try",
        "you risk spending more time just to justify what you’ve already given",
        "Decide what would make another month of effort worth your time."
      ]],
    ["A seated craftsperson cuts a design into a coin. Finished pieces hang in a row nearby.",
      [
        "You’re getting better at something that once demanded all your concentration. Perhaps you can see faults in your work now that you’d have missed a year ago. Take that as a sign of how much you’ve learned and give yourself time to master the finer points.",
        "Practice the part that still gives you trouble while your attention is fresh.",
        "When somebody makes a difficult task look effortless, it’s easy to underestimate how many hours of steady practice it took them to get there.",
        "Ask someone whose work you admire to watch you tackle the part you find difficult. A small correction to your technique could save you considerable effort.",
        "As you get better at something that matters",
        "trying to improve everything at once can slow your progress",
        "Slow down and give your full attention to the part you usually rush."
      ],
      [
        "Perhaps the work was ready some time ago and you’re still finding details to improve. If finishing means letting somebody else judge what you’ve done, it’s understandable that you’d hesitate. Consider how much more you could learn from their response than from another evening spent making corrections.",
        "Decide what needs to work well before you worry about what could look better.",
        "Working long hours on familiar details can give you the satisfaction of being busy while the part that really needs your attention goes untouched.",
        "Ask whoever will use the finished work which details matter most to them. You may be spending hours on something they’d be quite happy to leave alone.",
        "When you keep finding small things to improve",
        "fear of criticism may keep you from recognizing when you’ve done enough",
        "Decide in advance how you’ll know when you’ve done enough."
      ]],
    ["A woman in a vineyard carries a hooded falcon on one gloved hand.",
      [
        "You’ve worked for the pleasure of being able to make certain choices without having to consult anyone else. Take a little time to enjoy that independence. What would you choose for yourself today if you felt no obligation to make the occasion useful to anybody?",
        "Reserve some free time for yourself before offering it to someone else.",
        "People may have grown so used to your competence that they assume you always prefer to manage alone, even when you’d welcome company.",
        "Think of a pleasure you used to say you’d enjoy once you had more time or money. If you can comfortably afford it now, let yourself enjoy it.",
        "When you have more say over your days",
        "guilt about enjoying yourself can make even a little leisure feel wasteful",
        "Set aside time for something you enjoy entirely for your own sake."
      ],
      [
        "You may have more of the comforts you once wanted and less say than you expected in how you spend your days. Look closely at what it takes to maintain this way of life. Which comforts would you gladly trade for a little more independence?",
        "Notice which expenses keep you tied to commitments you’d otherwise leave.",
        "The wish to look as though you’re doing well can lead you into expenses that leave you increasingly dependent on someone else’s goodwill.",
        "Consider what it would take to cover an expense of your own choosing without asking anyone’s permission. That may be a useful place to begin.",
        "When comfort comes at the expense of independence",
        "keeping up appearances can cost you more freedom than you realize",
        "Consider what you’d gladly give up for more control over your time."
      ]],
    ["An older figure sits with two dogs near an archway. A couple and a child stand beyond.",
      [
        "You know from experience how much it means to have someone to fall back on. Now you could offer that security yourself. It could be as practical as a place to stay while they get established. Think about what helped you most and ask what would serve them equally well.",
        "Ask what kind of support would help someone make plans of their own.",
        "It’s easy to assume everyone wants to carry on a family tradition. Someone may feel reluctant to admit that they have other hopes for their future.",
        "Talk with the people who depend on a shared home or income about what would help them feel secure if the family’s circumstances changed.",
        "As you consider what will matter years from now",
        "you risk overlooking a present need to protect a future advantage",
        "Include the needs you can already foresee in the choice you make today."
      ],
      [
        "There may be an understanding in your family about who will provide care, inherit a home, or take over the work. You’re entitled to ask how much of it was ever agreed to. Speaking now could spare you the resentment of living out a decision made for you.",
        "Ask your family to discuss other arrangements before you rearrange your life.",
        "A vague assurance that you’ll be taken care of later can make it hard to question what you’re being asked to sacrifice today.",
        "Ask each person involved what they believe has been promised and to whom. Clear up any differences before anyone makes plans around a promise the others remember differently.",
        "When old expectations influence a personal choice",
        "loyalty to the past can make a necessary change feel like betrayal",
        "Check which obligations you’ve freely accepted and which you’ve simply assumed."
      ]],
    ["A young figure holds a single coin at eye level above a green field.",
      [
        "You may be more serious about a new interest than you’ve let yourself admit. If you’d like to earn a living from it someday, find out how people in the field got their start. There’s real satisfaction in learning a skill you can put to use straightaway.",
        "Spend a day with someone who earns a living doing what interests you.",
        "It’s easy to be impressed by what an experienced person earns and overlook the time, expenses, and ordinary tasks involved in getting established.",
        "Find a beginner’s assignment that closely resembles the work you’d like to do. Ask someone experienced what they’d look for in a first attempt.",
        "As you begin to take an interest seriously",
        "expecting instant competence can make an ordinary mistake feel like failure",
        "Try a small part of the work before deciding how much to commit."
      ],
      [
        "How much of the time you’ve set aside to learn a skill has gone into getting ready? Perhaps the first attempts were more awkward than you expected. Give yourself another chance with what you already have before you decide you need better equipment.",
        "Try the hardest part again with guidance before spending money on better tools.",
        "Signing up for another course can feel like progress, especially when you’ve been putting off the first difficult exercise in the one you started.",
        "Go back to the point where you lost interest or got confused. Try that part with someone who’s willing to show you how they do it.",
        "When you’ve spent a long time getting ready",
        "another round of preparation may delay the experience you need",
        "Try the simplest version you can manage with what you already have."
      ]],
    ["An armored knight sits on a heavy horse facing neatly plowed fields.",
      [
        "What you’re doing may seem unremarkable to you because you’ve done it so many times. To someone who has had to manage without reliable help, your consistency could mean a great deal. Keep making promises you can honor even in a busy week.",
        "Allow for a difficult week when deciding how often you can show up.",
        "Once people know you’ll see a task through, they may gradually begin counting on you for extra work you never actually agreed to do.",
        "If someone is depending on you, tell them when they can expect the work and keep them informed if anything changes along the way.",
        "When steady effort is starting to pay off",
        "an ambitious pace can make a reasonable commitment hard to keep",
        "Choose a pace you can manage even on a difficult day."
      ],
      [
        "You’ve been faithful to a routine that once served you well. If you’re having trouble finding the energy for it lately, consider how much the job has changed since you began. There may be an easier way to get the same useful result.",
        "Keep the part of your routine that still makes a difference.",
        "You may have become so dependable in a role you’ve outgrown that nobody thinks to ask whether you’d like to do something else.",
        "Ask someone who learned the job more recently to show you how they handle a task you find tedious. Try the part that appeals to you.",
        "When something familiar begins to feel unusually difficult",
        "an old habit may be costing you more effort than it saves",
        "Try a simpler way of handling one thing you do regularly."
      ]],
    ["A queen cradles a coin beneath a canopy of leaves. A rabbit crouches nearby.",
      [
        "You have a feel for the practical things that make someone feel cared for. A meal after a long day or a few hours of help with the children can mean more than you realize. You’re just as deserving of that kind of thoughtfulness yourself.",
        "Offering a specific kindness can spare someone the effort of asking.",
        "Being quick to see what needs doing can leave you with your hands full before anyone else has had a chance to offer.",
        "Ask someone who’s having a hard week which part of the day they dread most. You may be able to help with that very thing.",
        "When you want daily life to feel easier",
        "small neglected needs can make every decision feel harder",
        "Start with the practical need that makes the most difference to your day."
      ],
      [
        "You may be longing for someone to notice what needs doing without waiting for you to ask. Even when people pitch in, you’re still the one who has to remember everything. It’s reasonable to want a share of the care you’ve been giving so freely.",
        "Ask someone to take over a recurring task, including remembering when it’s due.",
        "When you keep postponing your own appointments to make time for everyone else’s, even the people closest to you may overlook how much help you need.",
        "Ask someone to take full responsibility for a recurring task, including noticing when it needs doing and making the arrangements to get it done.",
        "When you’re tired of having to remember everything",
        "you may put off your own needs until they become urgent",
        "Give one of your own neglected needs a definite place in today’s plans."
      ]],
    ["Vines curl around a king’s robes and throne. A castle rises behind him.",
      [
        "You’ve learned a good deal about making what you have last, and someone may be looking to you for guidance. Let them in on how you make your decisions. Knowing how to manage a resource could give them more lasting security than another contribution from you.",
        "Share how you weigh a financial decision before handing someone responsibility for it.",
        "A choice that worked well for you years ago may be harder to afford today. Check what’s changed before asking someone to follow your example.",
        "Invite someone who shares responsibility for a home or business to work through the next major expense with you. Explain which costs you’ve learned to anticipate.",
        "When you’re thinking about your long-term security",
        "you risk ruling out a good opportunity simply because it’s unfamiliar",
        "Favor the choice you can afford to maintain over time."
      ],
      [
        "It can be hard to turn down a chance to earn more, especially when people take pride in how well you’ve done. Consider what the extra income would actually provide and what you’d have to give up at home to earn it.",
        "Compare the extra income with the hours at home you’d have to give up.",
        "When one person controls the money, their preferences can quietly become rules for everyone else. Notice who gets consulted before a large commitment is made.",
        "Ask the people you’re working so hard to provide for what they’d most like to have more of. You may be surprised by their answer.",
        "When you’re feeling pressure to look successful",
        "it’s easy to sacrifice a private pleasure for public approval",
        "Weigh what you’d gain against the time you’d have to give up."
      ]]
  ]);

  return Object.freeze(cards);
});

