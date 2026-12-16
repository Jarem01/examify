import type { SeedCard } from './seed-data';

/**
 * Built-in study set for SFL 376 Final.
 * Cards are grouped by lecture (Day 19–24) and close with the main point of
 * each reading. Questions are split so each card tests one idea; content
 * follows the slide decks, take-home slides, and final-review transcript.
 */
export const SFL_SET_ID = 'sfl-376-final';
export const SFL_TITLE = 'SFL 376 Final';
export const SFL_DESCRIPTION =
  'Final exam review for SFL 376: pregnancy and sex, birth control, sexual dysfunction and mindfulness, aging, sexual sanctification, passion, and the main point of each reading.';

export interface SFLSection {
  id: string;
  name: string;
  cards: SeedCard[];
}

const IMG = {
  placenta: '/sfl/placenta-previa.png',
  fetus: '/sfl/fetus-in-utero.png',
  famChart: '/sfl/fertility-awareness-chart.jpg',
  day21TakeHome: '/sfl/day21-takehome.svg',
  passionModel: '/sfl/day24-passion-model.svg',
  leonhardt: '/sfl/leonhardt-figures.png',
} as const;

export const SFL_SECTIONS: SFLSection[] = [
  {
    id: 'day-19',
    name: 'Day 19 · Pregnancy and Sex',
    cards: [
      {
        term: 'What is the foundation of real love?',
        definition: 'Equality.',
      },
      {
        term: 'What question does Day 19 ask about marriage?',
        definition:
          'What if marriage is not just to make you happy, but to make you holy?',
      },
      {
        term: 'Which hormones change during pregnancy and labor?',
        definition:
          'Progesterone, estrogen, adrenaline, oxytocin, prolactin, and testosterone.',
      },
      {
        term: 'Progesterone during pregnancy',
        definition:
          'Progesterone increases 10 times during pregnancy compared with conception.',
      },
      {
        term: 'Estrogen during pregnancy',
        definition:
          'One day of pregnancy produces as much estrogen as a non-pregnant woman produces in 3 years.',
      },
      {
        term: 'Adrenaline during labor',
        definition: 'Adrenaline is produced during labor to expel the baby.',
      },
      {
        term: 'Oxytocin during pregnancy and birth',
        definition:
          'Produced during breastfeeding, uterine contractions, and bonding with the infant and spouse.',
      },
      {
        term: 'Prolactin during pregnancy and breastfeeding',
        definition:
          'Produced during breastfeeding; it also decreases sex hormone production.',
      },
      {
        term: 'Testosterone during pregnancy',
        definition: 'Produced to invest in and connect with the family.',
      },
      {
        term: 'What is the recovery time after a vaginal delivery?',
        definition: 'An average of 6–8 weeks.',
      },
      {
        term: 'What is the recovery time after a C-section?',
        definition: 'Months to fully recover.',
      },
      {
        term: 'What can make recovery take months after birth?',
        definition: 'A tear, an episiotomy, or a C-section.',
      },
      {
        term: 'What are the types of placenta previa?',
        definition:
          'Marginal, partial, and total. A normal placenta does not count.',
        termImage: IMG.placenta,
      },
      {
        term: 'Placenta previa: marginal',
        definition: 'The placenta lies at the edge of the cervical opening.',
      },
      {
        term: 'Placenta previa: partial',
        definition: 'The placenta partially covers the cervical opening.',
      },
      {
        term: 'Placenta previa: total',
        definition: 'The placenta completely covers the cervical opening.',
      },
      {
        term: 'Why is the chance of infection low from sex during pregnancy?',
        definition: 'The plugged cervix and amniotic sac lower the chance of infection.',
        termImage: IMG.fetus,
      },
      {
        term: 'Is sex safe during pregnancy?',
        definition: 'Yes, unless it is too athletic or the doctor says otherwise.',
      },
      {
        term: 'What are the risks or cautions for sex during pregnancy?',
        definition:
          'Bleeding, risk of placenta previa, premature dilation of the cervix, history of premature delivery, history of multiple fetuses, or water has broken.',
      },
      {
        term: 'How does sex help the body during pregnancy?',
        definition:
          'It strengthens the pelvic muscles and uterus for childbirth (Kegels and orgasm).',
      },
      {
        term: 'How does sex help the couple during pregnancy?',
        definition:
          'It deepens the bond between partners and is needed for the transition to parenthood.',
      },
      {
        term: 'What might increase sexual enjoyment during pregnancy?',
        definition:
          'More blood flow to the pelvis, a swollen vulva, a more sensitive clitoris (stronger orgasms, longer come-down), more lubrication (earlier penetration), and larger, more sensitive breasts.',
      },
      {
        term: 'How does blood volume change during pregnancy?',
        definition:
          'It increases by 50%, so blood flow to the pelvic region increases.',
      },
      {
        term: 'What happens to the vulva and clitoris during pregnancy?',
        definition:
          'The vulva becomes swollen; the clitoris is more sensitive, causing more intense orgasms and a longer come-down.',
      },
      {
        term: 'What happens to lubrication during pregnancy?',
        definition: 'It increases, allowing earlier penetration.',
      },
      {
        term: 'What changes in the breasts during pregnancy?',
        definition:
          'Breasts get larger; nipples and areolas become darker, larger, and more sensitive.',
      },
      {
        term: 'What discomforts can lower sexual enjoyment during pregnancy?',
        definition: 'The weight of the baby and uterus, and increased sensitivity.',
      },
      {
        term: 'What mood and emotional concerns can lower sexual enjoyment during pregnancy?',
        definition:
          'Mood swings, decreased libido, anxiety about body image and the baby, and stress from rapid body changes.',
      },
      {
        term: 'What helps when pregnancy lowers sexual enjoyment?',
        definition: 'Communication and attunement are key.',
      },
      {
        term: 'How can a couple adapt to sex in the third trimester?',
        definition:
          'Be creative with positions; if penile-vaginal intercourse is not possible or comfortable, use other ways to stay close.',
      },
      {
        term: 'What changes occur in the first trimester?',
        definition:
          'Nausea and fatigue, including hyperemesis gravidarum (HG).',
      },
      {
        term: 'What changes occur in the second trimester?',
        definition: 'Increase in sexual interest, sensitivity, and sensuality.',
      },
      {
        term: 'What changes occur in the third trimester?',
        definition:
          'Fatigue and the need to adapt and explore; positions may need to change.',
      },
      {
        term: 'What changes occur in each trimester?',
        definition:
          '1st: nausea and fatigue; 2nd: more sexual interest, sensitivity, and sensuality; 3rd: fatigue and a need to adapt.',
      },
      {
        term: 'What is an episiotomy?',
        definition:
          'A surgical cut in the perineum (between the vagina and anus) to widen the vaginal opening during childbirth; used usually only when medically necessary.',
      },
      {
        term: 'What sexual options are suggested during pregnancy?',
        definition:
          'Sensual massage, sexual touch, oral sex, and massaging nipples with cream (also prepares for breastfeeding).',
      },
      {
        term: 'What positions are suggested for sex during pregnancy?',
        definition:
          'Missionary propped up with pillows, woman-on-top, spooning or rear-entry, and side-by-side.',
      },
      {
        term: 'When can the baby respond to touch?',
        definition: 'After the 5th month.',
      },
      {
        term: 'Is breastfeeding birth control?',
        definition: 'No; breastfeeding is not birth control.',
      },
      {
        term: 'What are after-birth realities for a couple?',
        definition:
          'Fear of getting pregnant; the baby is a new presence and a radar for lovemaking; body image changes.',
      },
      {
        term: 'What care helps a woman after birth?',
        definition:
          'Diet (do not try to lose weight too soon), exercise, sleep, breastfeeding, Kegels, and meditation.',
      },
      {
        term: 'Why can desire be low after pregnancy?',
        definition:
          'Physical exhaustion and hormone changes (in both men and women).',
      },
      {
        term: 'What practical changes can happen to sex after pregnancy?',
        definition:
          'Leaking breasts, scheduling sex, being okay with quickies, and sex not being as spontaneous.',
      },
      {
        term: 'When can a couple resume sex after pregnancy?',
        definition:
          'As late in pregnancy and as early postpartum as they are comfortable, depending on the delivery type and the couple.',
      },
      {
        term: 'What should a couple prioritize after pregnancy?',
        definition:
          'Their sexual relationship; bonding reaffirms affection and attraction.',
      },
      {
        term: 'What are the benefits of mindfulness in pregnancy (Leavitt et al., 2022)?',
        definition:
          'Less labor trauma, more partner connection, and more connection with the child postpartum.',
      },
      {
        term: 'How should a pregnant woman start mindfulness?',
        definition:
          'Do not force or schedule it like a task; find fun, enjoyable ways to include mindfulness and breathing in normal daily activities.',
      },
      {
        term: 'What is the key mindfulness advice for pregnancy?',
        definition:
          'Slow down; be aware of actions, thoughts, and emotions, starting with ordinary tasks. "Smile, breathe, and go slowly."',
      },
      {
        term: 'How should a pregnant woman handle mindfulness mistakes?',
        definition:
          'Be gentle and compassionate with yourself; do not give yourself a hard time if you do not meditate as expected or procrastinate.',
      },
      {
        term: 'How can a new mother adapt mindfulness with the baby?',
        definition:
          'Two hours can become 10 minutes of meditation while the baby naps, 10 minutes of mindful stretching while holding the baby, or mindful breathing while nursing or feeding.',
      },
      {
        term: 'What Thich Nhat Hanh line does Day 19 use?',
        definition: '"Smile, breathe, and go slowly."',
      },
      {
        term: "How does mindfulness help a pregnant woman's relationship?",
        definition:
          'It helps her slow down, tune in to her body, and connect with her spouse during an intense life change.',
      },
      {
        term: "What is a man's main role during pregnancy?",
        definition: 'Be reassurance and a safe place for his wife.',
      },
      {
        term: "How can a man support his pregnant wife's confidence?",
        definition:
          'Reassure her that she is beautiful as her body changes rapidly.',
      },
      {
        term: "How can a man support his pregnant wife's emotions?",
        definition:
          'Calm her when hormones and emotions fluctuate, and be a refuge, rock, and steady place.',
      },
      {
        term: 'What changes in the sexual relationship can occur before pregnancy?',
        definition:
          'Cycles of estrogen and progesterone, varying interest in being sexual, a new transcendent purpose to sexuality, changing motivations, and keeping it fun.',
      },
    ],
  },
  {
    id: 'day-20',
    name: 'Day 20 · Birth Control',
    cards: [
      {
        term: 'What are the main categories of birth control?',
        definition:
          'Hormonal, barrier, mechanical, natural, superstitious, and surgical.',
      },
      {
        term: 'What does the Day 20 slide say birth control is not?',
        definition: 'Sterilization.',
      },
      {
        term: 'Which birth control methods are chemical (hormonal)?',
        definition:
          'The pill, ring, injections, implant, patch, and morning-after pill.',
      },
      {
        term: 'Which birth control method is mechanical?',
        definition:
          'Condoms. (IUDs and barrier methods are both chemical and mechanical.)',
      },
      {
        term: 'Which birth control methods are both chemical and mechanical?',
        definition:
          'IUDs; diaphragms, sponges, and cervical caps (used with spermicide).',
      },
      {
        term: 'Which birth control method is superstitious?',
        definition: 'Letting God decide.',
      },
      {
        term: 'Which birth control method is natural?',
        definition: 'Fertility awareness.',
      },
      {
        term: 'Which birth control method is surgical?',
        definition: 'Vasectomy.',
      },
      {
        term: 'What birth control options are available for men?',
        definition: 'Condoms (mechanical) and vasectomy (surgical).',
      },
      {
        term: 'What type of birth control is the pill?',
        definition: 'Chemical (hormonal).',
      },
      {
        term: 'How does the pill prevent pregnancy?',
        definition:
          'It stops ovulation so sperm cannot fertilize the egg, and thickens cervical mucus so sperm cannot enter the uterus.',
      },
      {
        term: 'How effective is the pill?',
        definition:
          '91% effective with typical use; 99% when used correctly.',
      },
      {
        term: 'Why must the pill be taken on time?',
        definition:
          'Its hormones only prevent pregnancy if it is taken on time.',
      },
      {
        term: "Which medicines can lower the pill's effectiveness?",
        definition:
          'Rifampin (an antibiotic), some anti-seizure medicines, and HIV medicines.',
      },
      {
        term: 'Is the pill safe?',
        definition:
          'Yes; it has been used by millions for about 60 years.',
      },
      {
        term: 'What is in a combination pill?',
        definition: 'Estrogen and progestin.',
      },
      {
        term: 'Who should not use combination pills?',
        definition:
          'Women who have had blood clots, migraines, breast cancer, or high blood pressure.',
      },
      {
        term: 'What are the rare risks of combination pills?',
        definition:
          'Heart attack, stroke, and blood clots. Progestin-only pills do not have these side effects.',
      },
      {
        term: 'How much does the pill cost?',
        definition: '$0–$50.',
      },
      {
        term: 'What type of birth control is the ring?',
        definition: 'Chemical (hormonal).',
      },
      {
        term: 'How does the ring work?',
        definition:
          'It releases estrogen and progestin like the pill; it stops ovulation and thickens cervical mucus. It is more localized than the pill.',
      },
      {
        term: 'How effective is the ring?',
        definition: '91%.',
      },
      {
        term: 'Is the ring safe?',
        definition:
          'Extremely safe; it has the same side effects as the pill and the same things reduce its effectiveness.',
      },
      {
        term: 'What are the trickiest parts of using the ring?',
        definition:
          'Remembering to put it in at the same time each month and placing it correctly.',
      },
      {
        term: 'How long after inserting the ring should you wait?',
        definition: 'About 7 days.',
      },
      {
        term: 'Can you wear the ring during sex?',
        definition: 'Yes.',
      },
      {
        term: 'How do you stop the ring to get pregnant?',
        definition: 'Simply take it out.',
      },
      {
        term: 'How much does the ring cost?',
        definition: '$0–$80.',
      },
      {
        term: 'What type of birth control are injections?',
        definition: 'Chemical (hormonal).',
      },
      {
        term: 'How do injections work?',
        definition: 'They inject progestin, which stops ovulation.',
      },
      {
        term: 'How effective are injections?',
        definition: '94%.',
      },
      {
        term: 'How often are injections given?',
        definition: 'Every 3 months at the doctor.',
      },
      {
        term: 'Why should injections not be used long term?',
        definition:
          'They cause bone loss (slide wording: "loss of bone marrow"); not for 2+ years.',
      },
      {
        term: 'What are common side effects of injections?',
        definition:
          'Bleeding irregularities, weight gain, lower glucose tolerance, headaches, stomach pain, nervousness (10–17%), and decreased libido (5.5%).',
      },
      {
        term: 'How long after the last injection does it take to get pregnant?',
        definition: 'An average of 10 months (range 4–31 months).',
      },
      {
        term: 'What type of birth control are IUDs?',
        definition: 'Chemical and mechanical.',
      },
      {
        term: 'What are the two kinds of IUDs?',
        definition:
          'Copper (Paragard) and hormonal (Mirena, Kyleena, Skyla, Liletta).',
      },
      {
        term: 'How does the copper IUD work?',
        definition:
          'It repels sperm so sperm cannot reach the egg and stops ovulation.',
      },
      {
        term: 'How does the hormonal IUD work?',
        definition:
          'It thickens cervical mucus so sperm cannot get through and releases hormones that stop ovulation.',
      },
      {
        term: 'How effective are IUDs?',
        definition: 'More than 99%; they last for years.',
      },
      {
        term: 'What are common side effects of IUDs?',
        definition:
          'Pain, bleeding or spotting for up to 6 weeks, cramping, pelvic pain, and they may fall out.',
      },
      {
        term: 'What side effects are specific to the copper IUD?',
        definition: 'Heavier periods and spotting between periods.',
      },
      {
        term: 'What side effects are specific to the hormonal IUD?',
        definition:
          'It can stop bleeding and can cause ovarian cysts and depression.',
      },
      {
        term: 'What type of birth control are diaphragms, sponges, and cervical caps?',
        definition: 'Chemical and mechanical.',
      },
      {
        term: 'How are diaphragms, sponges, and cervical caps used?',
        definition:
          'With spermicide, inserted deep into the vagina before every act of intercourse.',
      },
      {
        term: 'How effective are diaphragms, sponges, and cervical caps?',
        definition:
          'Diaphragm 88%; sponge 76–88%; cervical cap 77–83%.',
      },
      {
        term: 'What are the side effects of diaphragms, sponges, and cervical caps?',
        definition: 'Irritation and urinary tract infections (UTIs).',
      },
      {
        term: 'What type of birth control is the implant?',
        definition: 'Chemical (hormonal).',
      },
      {
        term: 'How does the implant work?',
        definition:
          'A thin rod containing progestin is inserted under the skin of the upper arm; it thickens mucus and stops ovulation.',
      },
      {
        term: 'How long does the implant last, and how effective is it?',
        definition: '3 or 4 years; more than 99% effective.',
      },
      {
        term: 'What are the side effects of the implant?',
        definition:
          'Changes in menstrual bleeding, weight gain, acne, mood swings, and headaches.',
      },
      {
        term: 'What type of birth control is the patch?',
        definition: 'Chemical (hormonal).',
      },
      {
        term: 'How does the patch work?',
        definition:
          'It contains estrogen and progestin to stop ovulation and thickens cervical mucus to stop sperm.',
      },
      {
        term: 'How do you use the patch?',
        definition:
          'Wear a new patch each week for 3 weeks; on the 4th week, wear no patch and your period starts.',
      },
      {
        term: 'How effective is the patch?',
        definition: '91%.',
      },
      {
        term: 'What are the side effects of the patch?',
        definition:
          'Spotting or bleeding, nausea, stomach pain, breast tenderness, headache, and skin irritation.',
      },
      {
        term: 'Which birth control method has the most estrogen?',
        definition: 'The patch; it also has an increased risk of blood clots.',
      },
      {
        term: 'What type of birth control is fertility awareness?',
        definition: 'Natural.',
      },
      {
        term: 'How does fertility awareness work?',
        definition:
          'Avoid unprotected sex only during ovulation. It tracks waking temperature and mucus.',
        termImage: IMG.famChart,
      },
      {
        term: 'How effective is fertility awareness?',
        definition:
          'Thought to be less effective than contraceptives, but just as effective as hormonal birth control when used skillfully.',
      },
      {
        term: 'What type of birth control are condoms?',
        definition: 'Mechanical.',
      },
      {
        term: 'What type of birth control is a vasectomy?',
        definition: 'Surgical.',
      },
      {
        term: 'What is a vasectomy?',
        definition:
          'Surgical cutting and sealing of part of each vas deferens, typically as sterilization.',
      },
      {
        term: 'What type of birth control is the morning-after pill?',
        definition: 'Chemical.',
      },
      {
        term: 'How does the morning-after pill work?',
        definition: 'It uses the same process to interrupt ovulation.',
      },
      {
        term: 'Is the morning-after pill an abortion?',
        definition:
          'No; it does not end a pregnancy that has already started.',
      },
      {
        term: "What type of birth control is 'letting God decide'?",
        definition: 'Superstitious.',
      },
      {
        term: 'What did Elder Christofferson teach about God and birth control?',
        definition:
          'God will not live our lives for us or control us as if we were puppets, as Lucifer proposed.',
      },
      {
        term: 'What has God commanded about birth control and abortion?',
        definition:
          'Decisions about birth control and their consequences rest solely with each married couple. Elective abortion as birth control is contrary to the commandments of God.',
      },
      {
        term: 'How has birth control separated children from sex?',
        definition:
          'It made sex without pregnancy possible, separating the idea of sex from the idea of family; sex became more sensationalized and taken out of the family context.',
      },
      {
        term: 'Is sex only for procreation?',
        definition:
          'No, but sex is always intended to be used within a family unit—a husband and wife relationship.',
      },
      {
        term: 'What should still be true about sex despite birth control?',
        definition:
          'Sex should still be connected to family and used to strengthen and bless marriages. Couples should ponder whether the world\'s changed view of sexuality is a blessing or a curse.',
      },
      {
        term: 'What are the Day 20 take-home points?',
        definition:
          'Understand each type of birth control; know how birth control may separate the idea of a child from sex.',
      },
    ],
  },
  {
    id: 'day-21',
    name: 'Day 21 · Sexual Dysfunction & Mindfulness',
    cards: [
      {
        term: 'How common is sexual dysfunction?',
        definition:
          '43% of women and 28% of men deal with it in their life.',
      },
      {
        term: 'How does sexual dysfunction change for men with age?',
        definition:
          'It increases as men age (ED is listed at about 10% per decade).',
      },
      {
        term: 'Whose problem is sexual dysfunction?',
        definition:
          "A couple's problem; tackle it together, not as an individual's problem.",
      },
      {
        term: 'What are the types of sexual dysfunction in men?',
        definition:
          'Premature ejaculation (more prevalent in younger men), erectile dysfunction (most common for men), low desire (uncommon), and painful intercourse (uncommon).',
      },
      {
        term: 'What are the types of sexual dysfunction in women?',
        definition:
          'Low sexual desire (more common for women), sexual arousal disorder, inability to orgasm, and painful intercourse.',
      },
      {
        term: 'What is the main enemy in sexual dysfunction?',
        definition:
          'Anxiety. Much of sexual dysfunction comes from the psyche and anxiety, though some is biological.',
      },
      {
        term: 'What technique does Linda Weiner demonstrate?',
        definition: 'Sensate focus.',
      },
      {
        term: 'How can a couple alleviate anxiety in sexual dysfunction?',
        definition:
          'Tackle it as a couple, communicate openly, talk it through, and take it slow.',
      },
      {
        term: 'What practical techniques can help with sexual dysfunction?',
        definition:
          'Explore different positions, use lubricants, try sensate focus, and practice sexual mindfulness.',
      },
      {
        term: 'What are the goals for couples facing sexual dysfunction?',
        definition:
          '1. Take it in stride. 2. Allow genders to be unique. 3. Work together as a team and be a good sexual friend to your partner.',
      },
      {
        term: 'How can you say "I love you" without words and without intercourse?',
        definition:
          'Be extra generous one day a week. Set a timer every hour for a number of times during the day and think about your partner.',
      },
      {
        term: 'What is more intimate than having sex?',
        definition: 'Talking about sex.',
      },
      {
        term: 'What is more important than intercourse?',
        definition: 'Intimacy.',
      },
      {
        term: 'What qualities help intimate sexuality?',
        definition:
          'Vulnerability, taking risks, extraordinary communication, authenticity, transcendence, and no pressure.',
      },
      {
        term: 'What should a couple do when sex does not work out?',
        definition:
          'Fifteen percent of the time things do not work out; have a plan that is not intercourse.',
      },
      {
        term: 'How can partners be intimate sexual friends?',
        definition:
          "Share in each other's arousal and be an intimate sexual friend.",
      },
      {
        term: 'What body and arousal tools help mindfulness?',
        definition:
          "Know your own body and your spouse's body; understand gender and sexual differences; deal with sexual discrepancies; slow your internal processes; slow sex.",
      },
      {
        term: 'What relationship and spiritual tools help mindfulness?',
        definition:
          'Deal with conflict, work on authenticity, use the Growth Cycle, use bids and turns, and feel AWE every day.',
      },
      {
        term: 'What is the message of Rumi\'s "The Guest House"?',
        definition:
          'Welcome every visitor—joy, depression, meanness, momentary awareness, even a crowd of sorrows—honorably, because each may be clearing you out for a new delight. Each is sent as a guide from beyond.',
      },
      {
        term: 'What does "No mud, no lotus" teach about suffering?',
        definition:
          "Without suffering there is no happiness; do not discriminate against the mud. We must embrace and cradle our own suffering and the world's with tenderness.",
      },
      {
        term: 'How do we keep suffering alive?',
        definition:
          'By feeding it through rumination, regret, and sorrow—chewing, swallowing, bringing it back up, and eating it again.',
      },
      {
        term: 'What does "No mud, no lotus" teach about impermanence?',
        definition:
          'Both suffering and happiness are organic and transitory; they always change. A flower that wilts becomes compost that helps grow a new flower; happiness can become suffering and suffering can become happiness.',
      },
      {
        term: 'How do you practice slow sex with your senses?',
        definition:
          'Concentrate on sensations from early touch; notice how your partner smells, tastes, and feels; see your partner anew; stay in the embrace longer.',
      },
      {
        term: 'How do you practice slow sex with your mind and emotions?',
        definition:
          'Pay attention to emotions when physically close; be curious about your sexual responses and arousal; dismiss judgmental thoughts; be gentle about progress; attend to your spiritual and emotional connection.',
      },
      {
        term: 'How do you communicate during slow sex?',
        definition:
          'Describe your arousal to your partner; communicate without words or evaluation.',
      },
      {
        term: 'What is sexual mindfulness?',
        definition:
          'The purposeful giving of non-judgmental attention to the present during a sexual experience (Leavitt et al., 2019); it includes awareness and non-judgment.',
      },
      {
        term: 'How does sexual mindfulness help with sexual dysfunction?',
        definition:
          'It lowers anxiety and keeps you in the present; being mindful and taking away the anxiety factor has been shown to improve sexual dysfunction.',
      },
      {
        term: 'What are the Day 21 take-home points?',
        definition:
          'Sexual dysfunction is common; it increases for men with age; tackle it as a couple, not as an individual\'s problem; know the types of dysfunction; know ways to alleviate anxiety; practice sexual mindfulness.',
        termImage: IMG.day21TakeHome,
      },
    ],
  },
  {
    id: 'day-22',
    name: 'Day 22 · Aging Across the Lifespan',
    cards: [
      {
        term: 'What is genital prime?',
        definition:
          'Ages 18–30: physically in the best condition and the strongest hormonal interest in sex, leading to the highest frequency of sex.',
      },
      {
        term: 'What is sexual prime?',
        definition: 'Ages 45–60: the most satisfying sex of your life.',
      },
      {
        term: 'Are genital prime and sexual prime the same?',
        definition: 'No; genital prime is 18–30 and sexual prime is 45–60.',
      },
      {
        term: 'Why is sex more satisfying during sexual prime? (1)',
        definition:
          'You are not neurotic anymore about how you look or act in the bedroom.',
      },
      {
        term: 'Why is sex more satisfying during sexual prime? (2)',
        definition:
          'You are mature enough to ask for what you need and give your partner what they need sexually.',
      },
      {
        term: 'Why is sex more satisfying during sexual prime? (3)',
        definition:
          'You have made it this long in marriage for a reason, so you know how to make a relationship work sexually and otherwise.',
      },
      {
        term: 'What are the three challenges (obstacles) couples face while aging?',
        definition: 'Monotony, changes in bodies, and busy lifestyles.',
      },
      {
        term: 'Aging challenge: What is monotony?',
        definition:
          'Anything repeated over decades tends to become routine and lose meaning. Sexuality is like church, jobs, or exercise, except for its appetitive nature; with age the appetites decrease, so it becomes even more like other repeated activities.',
      },
      {
        term: 'How do couples overcome monotony?',
        definition:
          "Make occasional changes in techniques, positions, settings, and attitudes. Mostly we do not avoid routine and malaise; we have to be spurred to action (Schnarch's Growth/Comfort cycles).",
      },
      {
        term: 'How much weight does the average adult gain?',
        definition:
          '1–2 lbs of body fat per year from age 25 unless they work hard to avoid it; by 55 almost all are overweight and most are obese.',
      },
      {
        term: 'Why is extra weight a problem for sexuality?',
        definition:
          'It has a dramatic negative impact on sexual functioning and the hormones underlying sexuality; side effects include cardiovascular disease, diabetes, and cancer.',
      },
      {
        term: 'What are the only real solutions for body changes and weight?',
        definition:
          'Get and stay active all your life: move all day and reduce food intake across the lifespan.',
      },
      {
        term: 'Why is the "energy-efficiency" idea harmful?',
        definition:
          'Reducing steps, saving time and effort, sitting, and looking at screens is killing us. Sexuality is part of an active lifestyle.',
      },
      {
        term: 'How significant are midlife hormonal changes?',
        definition:
          'For both men and women, almost as significant as pregnancy changes, but they take a decade to complete.',
      },
      {
        term: 'When does menopause start and end?',
        definition:
          'Starts between ages 35–55 and is usually over by 52.',
      },
      {
        term: 'How long does menopause take?',
        definition: 'Usually 1–3 years, but it can last 7–10 years.',
      },
      {
        term: 'What happens to estrogen and progesterone during menopause?',
        definition:
          'As menstruation stops, they drop to less than half of previous levels; this influences everything.',
      },
      {
        term: 'What happens to testosterone during midlife?',
        definition:
          'It steadily decreases for both men and women; for women, the proportion of testosterone compared with other hormones can be higher.',
      },
      {
        term: 'What libido changes can women have with age?',
        definition: 'A decrease or an increase.',
      },
      {
        term: 'What common sexual problem increases for women with age, and what helps?',
        definition:
          'Vaginal dryness and dyspareunia (painful intercourse); topical estrogen or lubricants can help.',
      },
      {
        term: 'How does lower testosterone affect men as they age?',
        definition:
          'It reduces interest in sex and can affect performance, such as erectile dysfunction (ED).',
      },
      {
        term: 'How do prostate problems affect men as they age?',
        definition:
          'Prostate problems are common and can influence sexual performance.',
      },
      {
        term: 'Do most couples continue to enjoy sexuality in later life?',
        definition: 'Yes, as long as their health holds out.',
      },
      {
        term: 'Aging challenge: What is the busy-lifestyle problem?',
        definition:
          'A typical middle-aged LDS couple loses touch and grows distant not because they are wasting their lives, but because they pour themselves out for kids, jobs, callings, and other demands. They forget that strong marriage and family relationships are required for salvation and are what they have been working toward.',
      },
      {
        term: 'How should a couple make sexuality a lifelong priority?',
        definition:
          'Treat it as important a commandment as regular temple attendance, family home evenings, and sacrament meeting attendance.',
      },
      {
        term: 'How should a couple monitor their sexual relationship?',
        definition:
          'Every few months, ask yourself and each other: "How are we doing in our sexual relationship?"',
      },
      {
        term: 'What did Carswell et al. (2019) find about creativity and passion?',
        definition:
          'Highly creative people reported more passion, and creativity is linked to viewing your partner as more attractive and holding positive illusions.',
      },
      {
        term: 'What are positive illusions?',
        definition:
          'Viewing your partner more favorably than others would—thinking your partner is better than anyone else would think, the most attractive person in the room, and feeling more passion for them.',
      },
      {
        term: 'What are the Day 22 take-home points?',
        definition:
          'Genital vs. sexual prime; summary of the creativity and romantic passion article; obstacles couples face with aging; three challenges: monotony, changing bodies, busy lifestyles.',
      },
    ],
  },
  {
    id: 'day-23',
    name: 'Day 23 · Sexual Sanctification',
    cards: [
      {
        term: 'What is sanctification?',
        definition:
          'Perceiving an aspect of life as having divine character and significance (Pargament & Mahoney, 2009).',
      },
      {
        term: 'What is sexual sanctification?',
        definition:
          'Viewing your sexuality or sexual relationship as having divine character and significance.',
      },
      {
        term: 'What are the two indices of sanctification?',
        definition: 'Manifestation of God and Sacred Qualities.',
      },
      {
        term: 'Sanctification index: Manifestation of God',
        definition:
          'Explicitly theistic: perceiving God (or a Higher Power, Allah) as active and influential in a facet of life (Mahoney et al., 1999).',
      },
      {
        term: 'Sanctification index: Sacred Qualities',
        definition:
          'Nontheistic: attributing transcendence, ultimate value, and purpose to an aspect of life.',
      },
      {
        term: 'Examples of Sacred Qualities items',
        definition:
          '"Our sexual relationship is holy"; "it connects us to something greater"; "it feels deeply spiritual"; "it reveals the deepest truths of life"; "I am aware of a creative power beyond us."',
      },
      {
        term: 'Examples of Manifestation of God items',
        definition:
          '"God played a role in my decision to have a sexual relationship with my spouse"; "I see God\'s influence"; "God deepens our sexual intimacy"; "I feel God at work"; "I feel a strong connection with God during sexual intimacy."',
      },
      {
        term: 'What does sanctification help people do?',
        definition:
          'Think, feel, and act in ways that fulfill their highest ideals about their relationships (Mahoney et al., 2021).',
      },
      {
        term: 'What is the link between sanctification and effort?',
        definition:
          'People who sanctify their relationships are more likely to invest effort in them and, in turn, experience relational benefits.',
      },
      {
        term: 'How is sanctification different from sexual destiny beliefs?',
        definition:
          'Sanctification encourages couples to invest effort in maintaining the relationship; sexual destiny beliefs help couples put effort into marrying but not maintaining sexual passion.',
      },
      {
        term: 'What outcomes are linked to sexual sanctification?',
        definition:
          'More satisfaction, stability, and connection; less conflict. Greater sanctification is positively related to frequency of sexual intercourse.',
      },
      {
        term: 'How does sexual sanctification relate to newlyweds?',
        definition:
          "Newly married people who see sexuality as sacred and as a conduit of God's presence may invest more time, energy, and resources in their marriage.",
      },
      {
        term: 'How is sexual sanctification related to harmonious passion?',
        definition:
          'Positively correlated. Sanctification attitudes can help overcome a tendency toward inhibited or obsessive passion.',
      },
      {
        term: 'What is the typical male/female pattern of obsessive and inhibited passion?',
        definition: 'Men tend to be obsessive about sex; women tend to be inhibited.',
      },
      {
        term: 'Why might sanctification help overcome obsessive or inhibited passion?',
        definition:
          'Class discussion: it reframes sex as sacred, relational, and worthy of investment, supporting balanced harmonious passion instead of self-focused urgency or fearful control.',
      },
      {
        term: 'What did President Talmage teach about the body?',
        definition:
          'The body is the sign of our royal birthright; those who kept not their first estate were denied that blessing; bodies may become the temple of the Holy Ghost; the body is an essential part of the soul (peculiar to Latter-day Saint theology).',
      },
      {
        term: 'How did Elder Holland describe sexual intimacy as a symbol?',
        definition:
          'A symbol of total union: hearts, hopes, lives, love, family, future, everything. In the temple, we suggest this with the word "seal."',
      },
      {
        term: 'What is a sacrament, according to Elder Holland?',
        definition:
          "Any gesture, act, or ordinance that unites us with God and His limitless powers—a moment when we unite our will with God's will and our spirit with His spirit, and take something of His divinity to ourselves.",
      },
      {
        term: 'How is sexual union a sacrament?',
        definition:
          'Sexual union in marriage is a real sacrament of the highest order: a union not only of a man and a woman but of that man and woman with God (Elder Holland).',
      },
      {
        term: 'What are the five questions to maintain a holy marriage?',
        definition:
          '1. What was the highlight of your day? 2. What was the downer of the day? 3. What might the Lord be trying to teach you? 4. What can I do to help make the rest of your day better? What do you need from me? 5. How can I pray for you?',
      },
      {
        term: 'Who is the main actor in a marriage covenant and sexual union? (John Piper)',
        definition:
          'God is the main actor—not the man, woman, pastor, or parent.',
      },
      {
        term: 'What are the four biblical foundations of wedding vows?',
        definition:
          'Union, love, honor, and submission. A wedding vow is a carefully considered, consecrated promise ("I am going to give my everything").',
      },
      {
        term: 'What is the cause of divorce, according to the vows slide?',
        definition: 'Breaking covenants, not marriage itself.',
      },
      {
        term: 'What is the purpose of marriage: happiness or holiness?',
        definition:
          'The lecture asks: What if the purpose of marriage is not to make me happy, but to make me holy? Marriage is a means for complete sanctification.',
      },
      {
        term: 'How are prayer and sex both forms of longing?',
        definition:
          'Prayer is a longing for God; sex is a longing for our spouse within the bounds God has set.',
      },
      {
        term: 'What does it mean that marital intimacy is liturgical?',
        definition:
          'It is meant to be a blessed offering to God. God gives us our daily bread; we give back a holy, sanctified marriage and a small taste of heaven in our family.',
      },
      {
        term: 'What is the perfection of union / sexual wholeness?',
        definition: 'To know and be known, and to see and be seen.',
      },
      {
        term: 'How can a couple be naked and have no shame?',
        definition:
          'By directing their eros appropriately: to the one they are working and striving with, in a way that strengthens the marriage and bonds the couple with God.',
      },
      {
        term: 'What does "Do not give your naked body to someone who does not love your naked soul" mean?',
        definition:
          'Sexual intimacy belongs in a covenant relationship where the whole person is loved and known. Sex is not directed to the other as an object of pleasure, but as a gift to give and receive.',
      },
      {
        term: 'How is sanctified sex direction, not repression?',
        definition:
          'Direction guides sexual impulses toward your spouse in a way that bonds you together and makes sexuality a gift to give and receive. Repression pushes the impulses away, which multiple lectures say is unhealthy.',
      },
      {
        term: 'What is fragmented sex?',
        definition:
          'Sex that focuses only on physicality or pleasure; it ruptures the connection a couple is meant to experience.',
      },
      {
        term: 'What happens when a person has sex with a wounded heart?',
        definition:
          'They feel more disconnection between body and spirit, and the body and spirit go numb to withstand the pain.',
      },
      {
        term: 'Why are vulnerability and sanctification linked to hiding?',
        definition:
          'Sex involves real vulnerability: a man literally puts himself out there; a woman literally opens herself up. If a couple does not sanctify, keep holy, and create wholeness, they will hide.',
      },
      {
        term: 'What is the "first commandment of Satan"?',
        definition: 'Hide.',
      },
      {
        term: 'Why do we hide?',
        definition:
          'Because we are afraid, guilty, ashamed, have seen that example, or do not see a path forward.',
      },
      {
        term: 'What does God want us to remove?',
        definition:
          'The fig leaves—especially the emotional and spiritual fig leaves—with a loving partner.',
      },
      {
        term: 'What does Abraham and circumcision symbolize?',
        definition:
          'Circumcision of the flesh is a clear image of the need for the more tender, sensitive, vulnerable part that covers the most tender, sensitive, vulnerable part for men. It points to spiritual and emotional vulnerability with God and spouse.',
      },
      {
        term: 'What is equal partnership in marriage?',
        definition:
          'Not authority within the relationship; working for the good of the other, putting their needs ahead of your own, and creating unity.',
      },
      {
        term: 'What is required to create unity in marriage?',
        definition:
          'Knowing yourself, knowing your partner, understanding the reality of differences, and working to find a space that best accommodates both.',
      },
      {
        term: 'What is sex really about beyond sex?',
        definition:
          'Emotional intimacy, spiritual intimacy, unity, and becoming holy.',
      },
      {
        term: 'How should a couple express their longing for one another?',
        definition:
          'Husband and wife are sacred and holy; together they decide how to express their longing so both are seen and known, beyond the pornification of the world.',
      },
      {
        term: 'What does holy mutual intimacy do to consent?',
        definition:
          'Consent should not even be a concern: "I don\'t think so" would be taken seriously and explored, not ignored.',
      },
      {
        term: 'Why are autonomy and agency essential for holiness?',
        definition:
          'We cannot be robotic in marriage and truly know and see our spouse; we must be passionately, mindfully engaged.',
      },
      {
        term: 'What is the mutual responsibility of husband and wife in sanctification?',
        definition:
          'Sex, sanctification, and salvation involve a mutual responsibility to build and help sanctify each other. This requires real intent and mindfulness.',
      },
      {
        term: 'What does mutual submission mean for husbands?',
        definition:
          'For women it was an understood condition; for men Paul had to explain it as a new idea using "Love her," "Wash her," "Nourish her" and feminine imagery.',
      },
      {
        term: 'What is shared submission?',
        definition:
          'Do not abuse yourself or your partner; do unto others as you would have them do to you. Our bodies are to be used for the sake of the other.',
      },
      {
        term: 'What does being yoked together mean in marriage?',
        definition:
          'We pull the load of marriage together. If you are weary, being yoked to your partner and Jesus Christ means He pulls the load with both of you. Marriage is a means for complete sanctification.',
      },
      {
        term: 'When does sanctification begin?',
        definition: 'Now, whether single or married.',
      },
      {
        term: 'What questions help me begin to be more sanctified?',
        definition:
          'Ask yourself, your spouse if you have one, and God: How can I pray better? What do I need to improve on? How can I be more appropriately vulnerable? When I misstep, how can I be gentle with myself while not trying to bend the fabric of reality? Start with "Is it I, Lord?"',
      },
      {
        term: 'What do these sanctification questions come down to?',
        definition:
          'Humility: rely more on the Lord, recognize weaknesses gently, and improve.',
      },
      {
        term: 'What should we do when we cannot see the way through?',
        definition: 'Ask and expect miracles, and use meaningful endurance.',
      },
      {
        term: 'What is meaningful endurance (Schnarch)?',
        definition:
          "Tolerating pain for growth; sticking with things to reach goals; doing what needs to be done even when you don't want to; absorbing hardship and disappointment; bouncing back after defeat; withstanding stress.",
      },
      {
        term: 'Why is mindfulness essential in sanctified marriages?',
        definition:
          'Class discussion: sanctification requires real intent and mindful engagement; mindfulness helps a spouse be present, aware, and responsive rather than robotic, supporting knowing and seeing the spouse, honoring agency and consent, and directing eros toward the other as a gift.',
      },
      {
        term: 'What are the Day 23 take-home points?',
        definition:
          'Know sexual sanctification; explain how sanctified sex is direction, not repression; know the five questions for a more holy marriage; know how to begin now to be more sanctified.',
      },
    ],
  },
  {
    id: 'day-24',
    name: 'Day 24 · Passion',
    cards: [
      {
        term: 'What is passion?',
        definition:
          "Strong emotional and creative energy that represents each person's unique and fundamental way of being, and how they express their talents, interests, and abilities to others.",
      },
      {
        term: 'Is passion positive or negative in its rawest form?',
        definition:
          'Neither; like any emotion or motivation, it is not positive or negative in raw form. With nurturance, attention, discipline, and cultivation, it can become fulfilling.',
      },
      {
        term: 'What must a strong attraction or interest be coupled with to become an expressed positive passion?',
        definition:
          'The unique potential, talents, and capacities of the individual.',
      },
      {
        term: 'What is the purpose of passion?',
        definition:
          'To express who you are to others, especially those you care about, strengthening pleasure and bonding between people.',
      },
      {
        term: 'Why is passion relational?',
        definition:
          'We are relational beings; who we are has less meaning except in relationships. Passion by nature wants to emerge from the individual and reach others.',
      },
      {
        term: 'What are the types of passion?',
        definition:
          'Artistic or creative, cooking, physical (physical talents), relational, and spiritual or intellectual.',
      },
      {
        term: 'What happens when two or more areas of passion combine?',
        definition:
          'They are more likely to endure and bring increased well-being (e.g., sharing a creative passion with family and friends, or teaching).',
      },
      {
        term: 'What matters most in the dance-partner analogy of sex?',
        definition:
          'The quality of the relationship as the container for sexual expression; compatibility and fit matter, but less.',
      },
      {
        term: 'What does becoming the best dance partners for each other require?',
        definition: 'Sustained effort, commitment, and devotion.',
      },
      {
        term: "What factors shape a person's sexual passion style?",
        definition:
          'Relationship factors (relationship length, sexual desire, sexual drive) and individual factors (attachment style, childhood abuse, personality such as impulsivity and shyness).',
      },
      {
        term: 'Which factors are listed on the Day 24 passion styles slide?',
        definition:
          'Personality/temperament, attachment, trauma, body image, intrinsic, extrinsic, and obsessive.',
      },
      {
        term: 'What are the three forms of sexual passion in the Triadic Model?',
        definition:
          'Harmonious sexual passion (autonomous, balanced, controlled), obsessive sexual passion (undercontrolled, unbalanced), and inhibited sexual passion (overcontrolled, unbalanced).',
        termImage: IMG.passionModel,
      },
      {
        term: 'What is harmonious sexual passion?',
        definition:
          'Autonomous, balanced, and controlled; the person keeps passion in balance with other life priorities.',
      },
      {
        term: 'What is obsessive sexual passion?',
        definition:
          'Undercontrolled, unbalanced preoccupation with sexuality; the person may have little interest in other activities or act on intense urges without worrying whether it fits the rest of life.',
      },
      {
        term: 'What is inhibited sexual passion?',
        definition:
          'Overcontrolled, unbalanced preoccupation with sexuality, likely from worry; the person is so preoccupied with controlling sexuality that they cannot freely and autonomously engage in sexual experiences.',
      },
      {
        term: 'What individual factors predict optimal (harmonious) sexual passion?',
        definition:
          'Higher sexual desire, secure attachment, no childhood abuse, and low impulsivity and shyness.',
      },
      {
        term: 'Which gender scores highest on harmonious passion?',
        definition: 'Both males and females are likely to score highest on harmonious passion.',
      },
      {
        term: "What is men's shyness related to?",
        definition: 'Lower levels of harmonious passion.',
      },
      {
        term: 'What else is associated with harmonious passion?',
        definition: 'Positive illusions, creativity, and sexual sanctification.',
      },
      {
        term: 'What is associated with higher obsessive sexual passion?',
        definition:
          'Impulsivity, sexual abuse (for women and men), and being male; men are more likely than women to score higher on obsessive passion.',
      },
      {
        term: 'What is associated with higher inhibited sexual passion?',
        definition:
          'Impulsivity, sexual abuse, and being female; females are more likely than males to score higher on inhibited passion.',
      },
      {
        term: 'Are sexual obsession and sexual inhibition positively correlated?',
        definition:
          'Yes; some individuals may be both inhibited and obsessive; they can be flip sides of the same unhealthy attitudes.',
      },
      {
        term: 'What is the most common couple pattern of passion?',
        definition: 'A male who is obsessive and a female who is inhibited.',
      },
      {
        term: 'Which passion style has the largest negative effect on relationship satisfaction?',
        definition:
          'Sexual inhibition (inhibited passion); it is most strongly correlated with lower relational satisfaction.',
      },
      {
        term: 'What belief makes harmonious sexual passion less likely?',
        definition:
          'Believing that passion is largely something you find or discover in sexual chemistry.',
      },
      {
        term: 'Why is sexual passion the "ultimate creative passion"?',
        definition:
          'It emerges from the biological forces that create new life—the multiplication of relationships. Unlike a passion for art, almost all people have a significant passion for sexual bonding.',
      },
      {
        term: 'What does sexual passion require to achieve?',
        definition:
          'A relationship to be experienced in its fullness, plus sustained effort, devotion, and commitment.',
      },
      {
        term: 'How is sex part of a romantic relationship?',
        definition:
          'The whole relationship is infused with sex; sex is part of the energy and glue that holds a relationship together.',
      },
      {
        term: 'What can sexual passion expand into?',
        definition:
          'It can uniquely combine and expand physical, emotional, and spiritual attributes into a permanent bonded relationship and the development of new life.',
      },
      {
        term: 'How are inhibited and obsessive passion associated with pornography use?',
        definition:
          'People with higher inhibited or obsessive passion are more likely to use porn.',
      },
      {
        term: 'How are sexual sanctification and passion correlated?',
        definition:
          'Sexual sanctification is positively correlated with harmonious sexual passion.',
      },
      {
        term: 'How are positive illusions, creativity, and passion related?',
        definition:
          'Positive illusions and creativity are associated with more passion; creative people view their partner as more attractive and hold more positive illusions.',
      },
      {
        term: 'What relationship labels appear on the Day 24 diagram?',
        definition:
          'Relationship Goals, Relationship Effort, and Relationship Performance.',
      },
      {
        term: 'What is synchrony in a relationship?',
        definition:
          'A horizontal agreement: the simultaneous occurrence of events that appear significantly related but have no discernible causal connection.',
      },
      {
        term: 'What is harmony in a relationship?',
        definition: 'A vertical agreement.',
      },
      {
        term: 'What do Figures 1 and 2 in Leonhardt et al. (2020) show?',
        definition:
          'The structural models for women (Fig. 1) and men (Fig. 2) linking relationship and individual predictors to harmonious, obsessive, and inhibited sexual passion. Only significant paths are shown.',
        termImage: IMG.leonhardt,
      },
      {
        term: 'What are the Day 24 take-home points? (1)',
        definition:
          'Know the definition and purpose of passion; two or more passion areas can combine; positive illusions and creativity are linked to more passion; know what is associated with harmonious, inhibited, and obsessive passion.',
      },
      {
        term: 'What are the Day 24 take-home points? (2)',
        definition:
          'Sexual sanctification and harmonious passion are correlated; inhibited and obsessive passion are linked to porn use; most common pattern is male obsessive and female inhibited; sexual inhibition has the largest negative effect on relationship satisfaction; understand synchrony and harmony.',
      },
    ],
  },
  {
    id: 'readings',
    name: 'Readings · Main Points',
    cards: [
      {
        term: 'Reading #35 — de Castro Coelho & Barros, "The Potential of Hormonal Contraception to Influence Female Sexuality" (2019): main point?',
        definition:
          'The link between hormonal contraception and female sexual function is unclear and understudied. It may impair sexual response in some women, have no effect in others, or improve it; we cannot yet predict who will be affected. Clinicians should assess sexual function before and during use.',
      },
      {
        term: 'Reading #36 — Brtnicka, Weiss & Zverina, "Human sexuality during pregnancy and the postpartum period" (2009): main point?',
        definition:
          "Pregnancy, childbirth, and breastfeeding strongly affect a couple's sex life; sexual problems are common and often linked to fear, pain, fatigue, body changes, and breastfeeding. Couples need information and counseling, but providers rarely discuss sexuality.",
      },
      {
        term: 'Reading #39 — Carswell, Finkel & Kumashiro, "Creativity and Romantic Passion" (2019): main point?',
        definition:
          "Creativity helps sustain romantic passion in long-term relationships. Highly creative people report more passion and less decline over time, partly because they hold positive illusions about their partner's attractiveness.",
      },
      {
        term: 'Reading #42 — Rosen, "Prevalence and Risk Factors of Sexual Dysfunction in Men and Women" (2000): main point?',
        definition:
          'Sexual dysfunction is highly prevalent in both women and men, though estimates vary by definition and assessment. In women, low desire and orgasm difficulties are most common; in men, premature ejaculation is most common, followed by erectile dysfunction. Many biomedical and psychosocial risk factors contribute.',
      },
      {
        term: 'Reading #45 — Hernandez, Mahoney & Pargament, "Sanctification of Sexuality: Implications for Newlyweds\' Marital and Sexual Quality" (2011): main point?',
        definition:
          'In newlyweds, greater sanctification of sexuality predicted greater marital satisfaction, sexual satisfaction, sexual intimacy, and spiritual intimacy—beyond religiousness and demographics.',
      },
      {
        term: 'Reading #46 — Leonhardt, Busby & Valdez, "Pursuit of Harmony: Relational and Individual Predictors of Sexual Passion Expression" (2020): main point?',
        definition:
          'Tested the Triadic Model in 1,414 participants. Relationship factors and individual factors predict which sexual passion style someone reports. Higher sexual desire, secure attachment, no childhood abuse, and low impulsivity and shyness predicted optimal (harmonious) passion with lower inhibited and obsessive passion.',
      },
      {
        term: 'Reading #47 — Elder Jeffrey R. Holland, "Of Souls, Symbols, and Sacraments": main point?',
        definition:
          'Human intimacy is sacred and serious, for three reasons: it joins souls (body and spirit), it is a symbol of total union, and in marriage it is a sacrament that unites husband and wife with God.',
      },
    ],
  },
];
