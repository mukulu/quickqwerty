/*
The MIT License (MIT)

Copyright (c) 2008-2019 Susam Pal

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
"Software"), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
*/

'use strict'

var Units = {
    // 6-7 split (6 with left hand)
    'main': [
        // Unit 1
        {
            'title': 'asdf jkl;',

            'guide': '<img src="img/home-keys-position.svg.png"/>' +
                     '<p>' +
                     'All the eight fingers except the thumbs should ' +
                     'be placed on the home row. This is done by ' +
                     'placing the left forefinger on F and the right ' +
                     'forefinger on J. Place the remaining fingers on ' +
                     'the keys beside them in a natural manner. So, the ' +
                     'left little finger would be on A and the right ' +
                     'little finger would be on the ; (semicolon) key. ' +
                     'Use the right little finger to remove an error with ← key. ' +
                     '</p><p>' +
                     'To type any key, press the key with the finger over ' +
                     'it. Use one of the thumbs to press the space bar. ' +
                     'Keep your eyes on the screen as you type. Do not ' +
                     'look at the keyboard.' +
                     '</p><p>' +
                     'Proceed to the next lesson only when you can type ' +
                     'with 2% or less errors and atleast 20 words/minute (WPM)'+
                     '. Accuracy is more important than speed for a beginner.' +
                     '</p>'+
                     '<p>Note:</p>'+
                     '<p>With one hour practice every day, you can master typing'+
                     ' in two weeks(up to Unit 15)! One more week for mastering '+
                     'numbers(up to Unit 21). The rest is for full keyboard mastery.</p>',

            'subunits': {
                // Unit 1 - Grip
                'Grip':
                'asdf ;lkj asdf ;lkj asdf ;lkj asdf ;lkj asdf ;lkj ' +
                'fdsa jkl; fdsa jkl; fdsa jkl; fdsa jkl; fdsa jkl; ' +
                'asdf fdsa ;lkj jkl; asdf fdsa ;lkj jkl; ' +
                'asdf jkl; ;lkj fdsa asdf jkl; ;lkj fdsa ' +
                'ksl; jak; fk;s asl; jas; ;sl; fjas fjk; ' +
                'askl kjf; asdj ;fal dfla ;;ls ;ja; l;ds',

                // Unit 1 - Words
                'Words':
                'a a a; as as as; all all all; fall fall fall; ' +
                'lad lad lad; dad dad dad; fad fad fad; ass ass ass; ' +
                'salad salad salad; alfalfa alfalfa alfalfa; sa sa sa; ' +
                'add add add;',

                // Unit 1 - Control
                'Control':
                'd da dad; a al alf alfa alfal alfalf alfalfa; f fa fad; ' +
                's sa sal sala salad; a al all; a as ass; f fa fal fall;',

                // Unit 1 - Sentences
                'Sentences':
                'ask sall; ask sall; ask sall; ' +
                'a lad asks sall; a lad asks sall; a lad asks sall; ' +
                'ask dad; ask dad; ask dad; ' +
                'all lads fall; all lads fall; all lads fall;',

                // Unit 1 - Test
                'Test':
                'as all alfalfa; lad salad lad all dad; lad sall a ask; ' +
                'sall salad alfalfa; ask dad fad lad; all as a; dad fad ' +
                'alfalfa ass salad all as a dad; a lad asks sall; ' +
                'ask sall; ask dad; all lads fall;'
            }
        },

        // Unit 2
        {
            'title': 'ru',

            'guide': '<img src="img/forefingers.jpg"/>' +
                     '<p>' +
                     'Use the left forefinger to type R and the right one ' +
                     'to type U. After striking the R or U keys, return ' +
                     'the forefingers back to the original position on ' +
                     'F or J.' +
                     '</p>',

            'subunits': {
                // Unit 2 - Grip
                'Grip':
                'frfr juju frfr juju frfr juju; ' +
                'rfrf ujuj rfrf ujuj rfrf ujuj; ' +
                'jrjr fufu jrjr fufu jrjr fufu; ' +
                'rjrj ufuf rjrj ufuf rjrj ufuf; ' +
                'asdfr ;lkju asdfr ;lkju asdfr ;lkju ' +
                'rfdsa ujkl; rfdsa ujkl; rfdsa ujkl; ' +
                'asdfr ujkl; asdfr ujkl; asdfr ujkl; ' +
                'asdfr rfdsa ;lkju ujkl; asdfr rfdsa ' +
                'asdfr ujkl; ;lkju rfdsa asdfr ujkl; ' +
                'urfu ujku rfur luru rjur arru ursr druj drur arsufr ' +
                'frrur jurru urrsu uusrr drlursu uslru frsusl arfu jfru',

                // Unit 2 - Words
                'Words':
                'far far far; fur fur fur; rar rar rar; lark lark lark; ' +
                'radar radar radar; surf surf surf; dull dull dull; ' +
                'urdu urdu urdu; full full full; rural rural rural; ' +
                'us us us; usual usual usual; laura laura laura; ' +
                'russ russ russ;',

                // Unit 2 - Control
                'Control':
                's su sur surf; r ra rad rada radar; f fu ful full; ' +
                'f fu fur; l la lar lark; u ur urd urdu; f fu fur; ' +
                'l la lau laur laura; f fa far; r ru rur rura rural;',

                // Unit 2 - Sentences
                'Sentences':
                'laura surfs as usual; laura surfs as usual; ' +
                'laura surfs as usual; ask russ; ask russ; ask russ;',

                // Unit 2 - Test
                'Test':
                'radar rural laura russ fur lark rar surf; ' +
                'far usual russ full lark laura dull; ' +
                'laura surfs as usual; ask russ;'
            }
        },

        // Unit 3
        {
            'title': 'vm',

            'guide': '<img src="img/forefingers.jpg"/>' +
                     '<p>' +
                     'Use the left forefinger to type V and the right one ' +
                     'to type M.' +
                     '</p>',

            'subunits': {
                // Unit 3 - Grip
                'Grip':
                'fvfv jmjm fvfv jmjm fvfv jmjm; ' +
                'vfvf mjmj vfvf mjmj vfvf mjmj; ' +
                'jvjv fmfm jvjv fmfm jvjv fmfm; ' +
                'vjvj mfmf vjvj mfmf vjvj mfmf; ' +
                'fvrm jmuv fvrm jmuv fvrm jmuv; ' +
                'asdfv ;lkjm asdfrv ;lkjum asdfvr ;lkjmu ' +
                'avrm mvum mmvm mvlv vvmuv vrmv vmrlm svmvmk avsm ' +
                'rvasm svlmr svmvr dvmkv kmvlv rvlmv amvvm vvma mvmm',

                // Unit 3 - Words
                'Words':
                'madam madam madam; lava lava lava; malva malva malva; ' +
                'slam slam slam; mars mars mars; mask mask mask; ' +
                'uv uv uv; murmur murmur murmur; slum slum slum; ' +
                'mark mark mark; vasu vasu vasu; larva larva larva; ' +
                'dam dam dam; sam sam sam; vum vum vum; ' +
                'arm arm arm; mall mall mall; alarm alarm alarm;',

                // Unit 3 - Control
                'Control':
                'm ma mad mada madam; l la lav lava; m ma mas mask; ' +
                'm mu mur mur murm murmu murmur; v va vas vasu; ' +
                'l la lar larv larva; d da dam; v vu vum; u uv; ' +
                'm ma mar mars; s sl sla slam; a al ala alar alarm;',

                // Unit 3 - Sentences
                'Sentences':
                'madam murmurs; madam murmurs; madam murmurs; ' +
                'a mad vassal murmurs; a mad vassal murmurs; ' +
                'a mad vassal murmurs; ' +
                'mark all vassals; mark all vassals; mark all vassals;',

                // Unit 3 - Test
                'Test':
                'madam lava slum slam mask vasu sam alarm vum uv; ' +
                'mall alarm arm larva adam malva vum vasu mask; ' +
                'madam murmurs; a mad vassal murmurs; mark all vassals;'
            }
        },

        // Unit 4
        {
            'title': 'ei',

            'guide': '<img src="img/middlefingers.jpg"/>' +
                     '<p>' +
                     'Use the left middle finger to type E and the right ' +
                     'one to type I.' +
                     '</p>',

            'subunits': {
                // Unit 4 - Grip
                'Grip':
                'dede kiki dede kiki dede kiki; ' +
                'eded ikik eded ikik eded ikik; ' +
                'fefe jiji fefe jiji fefe jiji; ' +
                'efef ijij efef ijij efef ijij; ' +
                'deki iked deki iked deki iked; ' +
                'ekid dike ekid dike ekid dike; ' +
                'idek kedi idek kedi idek iked; ' +
                'aeds fers iukj iuea ediu edil; ' +
                'aeiru iuerr juiee ireel aerij afeei iieei eeeii eieie; ' +
                'iesdi sdiei aidef lijue iuefr ifese eikis iaser uieie;',

                // Unit 4 - Words
                'Words':
                'fire fire fire; field field field; are are are; ' +
                'riddle riddle riddle; killer killer killer; is is is; ' +
                'file file file; rise rise rise; side side side; ' +
                'read seed feed leave veal seal visa veer smear; ' +
                'lime slime dime vide save vase live vile ride free; ' +
                'smile simile familiar similar mere merrier',

                // Unit 4 - Control
                'Control':
                'r ri rid ridd riddl riddle; k ki kil kill kille killer; ' +
                's si sim simi simil simile; f fi fie fiel field; ' +
                'f fa fam fami famil famili familia familiar; ' +
                'v vi vil vile; l li liv live; s sm sme smea smear; ' +
                'l li lime lime; s sm smi smil smile; i is; a ar are;',

                // Unit 4 - Sentences
                'Sentences':
                'mike is a serial killer; mike is a serial killer; ' +
                'mike is a serial killer; dave is a skilled riddler; ' +
                'dave is a skilled riddler; dave is a skilled riddler; ' +
                'sam served a meal; see a fire drill; jim feeds a deer;',

                // Unit 4 - Test
                'Test':
                'fire field are riddle killer is file rise side read; ' +
                'rise side visa live dime vide ride vile smile familiar; ' +
                'slime skilled similar drill simile serial is see are; ' +
                'mike is a serial killer; dave is a skilled riddler; ' +
                'sam served a meal; see a fire drill; jim feeds a deer;',
            }
        },

        // Unit 5
        {
            'title': 'c,',

            'guide': '<img src="img/middlefingers.jpg"/>' +
                     '<p>' +
                     'Use the left middle finger to type C and the right ' +
                     'one to type , (comma).' +
                     '</p>',

            'subunits': {
                // Unit 5 - Grip
                'Grip':
                'dcdc k,k, dcdc k,k, dcdc k,k, ' +
                'cdcd ,k,k cdcd ,k,k cdcd ,k,k ' +
                'fcfc j,j, fcfc j,j, fcfc j,j, ' +
                'cfcf ,j,j cfcf ,j,j cfcf ,j,j ' +
                'dck, ,kcd dck, ,kcd dck, ,kcd ' +
                'ck,d d,kc ck,d d,kc ck,d d,kc ' +
                ',dck kcd, ,dck kcd, ,dck ,kcd ' +
                ',,cc cc,, c,c, ,c,c ,ic, c,ac, c,r;c ac;,; s,c;fd a,cd, ' +
                ';,,cv vc,a; cv,sk; ;l,vdj vcm, ,mdc cvi, ;i,c m,fc ec;,',

                // Unit 5 - Words
                'Words':
                'receive, circus, circle, maverick, class, mice; ice; ' +
                'fulcrum, care, cure, cafe, face, lace, race, claim; ' +
                'card, lack, service, car, camera, recursive, recess; ' +
                'cease, civil, camel, cave, cake, case, decade, crack;',

                // Unit 5 - Control
                'Control':
                'm ma mav mave maver maveri maveric maverick, ' +
                'f fu ful fulc fulcr fulcru fulcrum, m mi mic mice, ' +
                'r re rec rece recei receiv receive, c ca cas case, ' +
                'c ci cir circ circu circus, r re rec rece reces recess, ' +
                'c ce cea ceas cease, c ca cam came camer camera, ' +
                'r re rec recu recur recurs recursi recursiv recursive',

                // Unit 5 - Sentences
                'Sentences':
                'cecilia received a mail, carr likes camels, ' +
                'use a camera, calla kills mice, use a fulcrum, ' +
                'callula cured carlie',

                // Unit 5 - Test
                'Test':
                'maverick, fulcrum, cecilia, camera, recursive, camels, ' +
                'mice, lace, race, case, face, cave, civil, care, lace, ' +
                'claim, decade, cecilia received a mail, use a camera, ' +
                'calla kills mice, use a fulcrum, carr likes camels'
            }
        },

        // Unit 6
        {
            'title': 'gh',

            'guide': '<img src="img/forefingers.jpg"/>' +
                     '<p>' +
                     'Use the left forefinger to type G and the right one ' +
                     'to type H. After striking the G or H keys, return ' +
                     'the forefingers back to the original position on ' +
                     'F or J.' +
                     '</p>',

            'subunits': {
                // Unit 6 - Grip
                'Grip':
                'fgfg jhjh fgfg jhjh fgfg jhjh; ' +
                'gfgf hjhj gfgf hjhj gfgf hjhj; ' +
                'fhfh gjgj fhfh gjgj fhfh gjgj; ' +
                'hfhf jgjg hfhf jgjg hfhf jgjg; ' +
                'asdfg ;lkjh asdfg ;lkjh asdfg ;lkjh asdfg ;lkh;' +
                'gfdsa hjkl; gfdsa hjkl; gfdsa hjkl; gfdsa hjkl; ' +
                'arhg, igdh, ikhvg, lcvhg, mgcfm, ehcgm, lhsgh, uhrgh; ' +
                'igghs, ghmvh, hchga, guehg, lchhg, ghcih, gilgh;',

                // Unit 6 - Words
                'Words':
                'hacker, cage, hair, jaguar, his, her, he, she, hire, ' +
                'shag, girl, egg, guru, greek, hum, ham, gum, drug, ' +
                'hug, giggle, hush, garage, aggressive, high, sigh, ' +
                'grave, glacier, heal, him, hide, guide, has, had, ' +
                'have, hear, here, flag, give, glad, shell, march',

                // Unit 6 - Control
                'Control':
                'g gi gig gigg giggl giggle, h hu hus hush, e eg egg, ' +
                'a ag agg aggr aggre aggre aggres aggress aggressi ' +
                'aggressiv aggressive, g gu gui guid guide, s sh she, ' +
                'h hi hig high, s si sig sigh, s sh sha shag, h he, ' +
                's sh she, g gi giv give, g ga gar gara garag garage',

                // Unit 6 - Sentences
                'Sentences':
                'she cracked five eggs, he likes half egg, she used drugs, ' +
                'gerard is a hacker, she has a hammer, he is aggressive, ' +
                'he hid himself here, guide him, he sighed, ' +
                'give me a high five',

                // Unit 6 - Test
                'Test':
                'hacker, jaguar, hire, shag, guru, garage, aggressive, ' +
                'he, she, his, her, him, hide, guide, egg, shell, sigh, ' +
                'high, she cracked five eggs, he likes half egg, ' +
                'he sighed, she has a hammer, he is aggressive, ' +
                'give me a high five'
            }
        },

        // Unit 7
        {
            'title': 'ty',

            'guide': '<img src="img/forefingers.jpg"/>' +
                     '<p>' +
                     'Use the left forefinger to type T and the right one ' +
                     'to type Y.' +
                     '</p>',

            'subunits': {
                // Unit 7 - Grip
                'Grip':
                'ftft jyjy ftft jyjy ftft jyjy; ' +
                'tftf yjyj tftf yjyj tftf yjyj; ' +
                'fyfy tjtj fyfy tjtj fyfy tjtj; ' +
                'yfyf jtjt yfyf jtjt yfyf jtjt; ' +
                'ertyui iuytre ertyui iuytre ertyui iuytre; ' +
                'asdft ;lkjy asdfy ;lkjt aedtf ;ikyj adert ;kiuy ' +
                'afty ;jyt tety yjkt lyjt gyht athy sytg lhyg shdt svtm ' +
                'ctym vtyy, ,gytyv crttys sctyt l;tiy, kyhat sytay sytty ' +
                'lttys yytym mtyty syght ymtsy yctvy lytvy ;mtcvy sytaty',

                // Unit 7 - Words
                'Words':
                'harry, tight, light, very, merry, dry, height, try; ' +
                'sight, might, fry, cry, family, sally, mathematics; ' +
                'chemistry, fight, tyre, yell, the, there, this, them; ' +
                'jury, hay, heavy, lyre, tram, yacht, tuesday; ' +
                'thursday, friday, saturday, target, hit, fit, tackle; ' +
                'sky, year, thirsty, yet, may, july, august',

                // Unit 7 - Control
                'Control':
                't th thi thir thirs thirst thirsty, ' +
                'c ch che chem chemi chemis chemist chemistr chemistry, ' +
                't tu tue tues tuesd tuesda tuesday, t th thi this, ' +
                't th the ther there, t th the them, t ty tyr tyre, ' +
                'm ma mat math mathe mathem mathema mathemat mathemati ' +
                'mathematic mathematics',

                // Unit 7 - Sentences
                'Sentences':
                'harry studied mathematics yesterday, this is the tyre, ' +
                'sally likes chemistry, he hit them, let us fit it, ' +
                'hit the target accurately, let us catch the tram, ' +
                'matt has a yacht, she yelled at him, ' +
                'the teachers met everyday, this is my yacht',

                // Unit 7 - Test
                'Test':
                'harry, tight, light, merry, try, chemistry, tyre, yacht; ' +
                'tuesday, thursday, saturday, thirsty, year, hay, yet; ' +
                'the, this, there, them, thus; this is the tyre, ' +
                'harry studied mathematics yesterday, he hit them, ' +
                'this is my yacht, the teachers met everyday'
            }
        },

        // Unit 8
        {
            'title': 'bn',

            'guide': '<img src="img/forefingers.jpg"/>' +
                     '<p>' +
                     'Use the left forefinger to type B and the right one ' +
                     'to type N.' +
                     '</p>',

            'subunits': {
                // Unit 8 - Grip
                'Grip':
                'fbfb jnjn fbfb jnjn fbfb jnjn; ' +
                'bfbf njnj bfbf njnj bfbf njnj; ' +
                'fnfn bjbj fnfn bjbj fnfn bjbj; ' +
                'nfnf jbjb nfnf jbjb nfnf jbjb; ' +
                'cvbnm, ,mnbvc cvbnm, ,mnbvc cvbnm, ,mnbvc; ' +
                'asdfb ;lkjn asdfn ;lkjb aedbf ;iknj aderb ;kiun ' +
                'afbn ;jnb bebn njkb lnjb gnhb abhn snbg lhng shdb svbm ' +
                'mhnb ,ibmn senbm nbmvn tnvnm dvln; lsvnm avnsm lsvne',

                // Unit 8 - Words
                'Words':
                'bean, bin, night, nifty, nibble, scrabble, be, best; ' +
                'banana, january, february, june, band, land, bind; ' +
                'december, sunday, blind, bend, abundance, benign; ' +
                'minimal, begin, bank, savant, urban, nebula, science',

                // Unit 8 - Control
                'Control':
                'a ab abu abun abund abunda abundan abundanc abundance, ' +
                'n ne neb nebu nebul nebula, b ba ban bana banan banana, ' +
                'b bl bli blin blind, b be beg begi begin, b bi bin, ' +
                'b be ben beni benig benign, b be ben bend',

                // Unit 8 - Sentences
                'Sentences':
                'nine blind men sat beside the bank, bill ate a banana, ' +
                'this city receives abundant rainfall in january, ' +
                'let us see a diffused nebula at night, ' +
                'crab nebula can be seen in tauras at night',

                // Unit 8 - Test
                'Test':
                'nine, men, nebula, remarkable, saturn, blind, benign, ' +
                'banana, bill, minimal, bank, night, bend, bean, bin, ' +
                'nine blind men sat beside the bank, ' +
                'crab nebula can be seen in tauras at night, ' +
                'this city receives abundant rainfall in january'
            }
        },

        // Unit 9
        {
            'title': 'wo',

            'guide': '<img src="img/ringfingers.jpg"/>' +
                     '<p>' +
                     'Use the left ring finger to type W and the right one ' +
                     'to type O.' +
                     '</p>',

            'subunits': {
                // Unit 9 - Grip
                'Grip':
                'swsw lolo swsw lolo swsw lolo; ' +
                'wsws olol wsws olol wsws olol; ' +
                'fwfw jojo fwfw jojo fwfw jojo; ' +
                'wfwf ojoj wfwf ojoj wfwf ojoj; ' +
                'swlo olws swlo olws swlo olws; ' +
                'wlos solw wlos solw wlos solw; ' +
                'oswl lwso oswl lwso oswl olws; ' +
                'awss fwrs oulj ouwa wsou wsol;',

                // Unit 9 - Words
                'Words':
                'what who why when which whom, wheel wind, good moot, ' +
                'sworn sow saw soot loot, war won welcome office will, ' +
                'world worse vow word, biology economics sociology, ' +
                'would whole sword wolf worm, now how orwelian work, ' +
                'owe onus new dew stew too to, weblog wobble womble, ' +
                'you we, monday wednesday, october november, wonder',

                // Unit 9 - Control
                'Control':
                'w we wel welc welco welcom welcome, w wo wor work, ' +
                'o or orw orwe orwel orweli orwelia orwelian, h ho how, ' +
                'w wh who whol whole, w we web webl weblo weblog, ' +
                's so soc soci socio sociol sociolo sociolog sociology, ' +
                's sw swo swor sword, w wh who whom',

                // Unit 9 - Sentences
                'Sentences':
                'do not introduce orwellian notions into this work, ' +
                'work for the good of the world, will you come to office ' +
                'tomorrow, how many swords do you have, ' +
                'do you know the new seven wonders of the world',

                // Unit 9 - Test
                'Test':
                'who how word world wonder would whole sword wolf worm, ' +
                'orwellian work owe weblog wobble womble wonder tomorrow, ' +
                'shower mower lower, will you come to office tomorrow, ' +
                'use the lawn mower, work for the good of the world, ' +
                'how many swords do you have'
            }
        },

        // Unit 10
        {
            'title': 'x.',

            'guide': '<img src="img/ringfingers.jpg"/>' +
                     '<p>' +
                     'Use the left ring finger to type X and the right one ' +
                     'to type . (dot).' +
                     '</p>',

            'subunits': {
                // Unit 10 - Grip
                'Grip':
                'sxsx l.l. sxsx l.l. sxsx l.l.; ' +
                'xsxs .l.l xsxs .l.l xsxs .l.l; ' +
                'fxfx j.j. fxfx j.j. fxfx j.j.; ' +
                'xfxf .j.j xfxf .j.j xfxf .j.j; ' +
                'sxl. .lxs sxl. .lxs sxl. .lxs; ' +
                'xl.s s.lx xl.s s.lx xl.s s.lx; ' +
                '.sxl lxs. .sxl lxs. .sxl .lxs; ' +
                'axss fxrs .ulj .uxa xs.u xs.l;',

                // Unit 10 - Words
                'Words':
                'axe axiom. latex maximum. axial exile. axion borax; ' +
                'codex excel. six. mix xenon. toxin tax. linux unix; ' +
                'hoax fax. fox reflex. wax extra. xerox fedex. ox text; ' +
                'exist exit. exert helix. galaxy hexadecimal. maxim tex; ' +
                'next relax. texas exam. exclude lexical;',


                // Unit 10 - Control
                'Control':
                'a ax axi axio axiom. x xe xen xeno xenon. s si six. ' +
                'e ex ext extr extra. g ga gal gala galax galaxy. ' +
                'h he hex hexa hexad hexade hexadec hexadeci hexadecim ' +
                'hexadecima hexadecimal. t te tex texa texas. b bo box. ' +
                'f fe fed fede fedex. t ta tax.',

                // Unit 10 - Sentences
                'Sentences':
                'there is a lexical analysis examination tomorrow. ' +
                'each dot is written as six hexadecimal digits. ' +
                'alex has six axes and sixteen oxen. ' +
                'the next exam is on number theory axioms.',

                // Unit 10 - Test
                'Test':
                'axe axiom exam exclude text next ox linux fedex alex. ' +
                'tax relax fedex texas exclude lexical maximum linux. ' +
                'there is a lexical analysis examination tomorrow. ' +
                'each dot is written as six hexadecimal digits.'
            }
        },

        // Unit 11
        {
            'title': 'qp',

            'guide': '<img src="img/littlefingers.jpg"/>' +
                     '<p>' +
                     'Use the left little finger to type Q and the ' +
                     'right one to type P.' +
                     '</p>',

            'subunits': {
                // Unit 11 - Grip
                'Grip':
                'aqaq opop aqaq opop aqaq opop. ' +
                'qaqa popo qaqa popo qaqa popo, ' +
                'fqfq jpjp fqfq jpjp fqfq jpjp; ' +
                'qfqf pjpj qfqf pjpj qfqf pjpj. ' +
                'aqop poqa aqop poqa aqop poqa, ' +
                'qopa apoq qopa apoq qopa apoq; ' +
                'paqo oqap paqo oqap paqo poqa. ' +
                'aqaa fqra puoj puqa qapu qapo.',

                // Unit 11 - Words
                'Words':
                'quick qwerty qualm qualify play phone people pupil. ' +
                'queen equip equiprobable quakeproof quilt pique qed. ' +
                'period quasi quantum queue lap paint expert equator. ' +
                'pen pencil pin quote quadruple paddle quirky prince. ' +
                'pint quart prime september quit whip plate piano page.',

                // Unit 11 - Control
                'Control':
                'q qu qui quic quick, p pe peri perio period, q qe qed. ' +
                'q qu qua quak quake quakep quakep quakepr quakepro ' +
                'quakeproo quakeproof, p pi piq piqu pique, p pe pen. ' +
                'q qu qua quad quadr quadru quadrup quadrupl quadruple, ' +
                'e eq equ equi equip.',

                // Unit 11 - Sentences
                'Sentences':
                'both events are equally probable. peter is a professor. ' +
                'procure the appropriate equipment. it is quakeproof. ' +
                'richard p. feynman is an expert in quantum physics. ' +
                'there are two cups in a pint and two pints in a quart. ' +
                'do not ask personal questions.',

                // Unit 11 - Test
                'Test':
                'qualify quality quantity plaque plate pique equip qed. ' +
                'both events are equally probable. it is quakeproof. ' +
                'there are two cups in a pint and two pints in a quart. ' +
                'procure the appropriate equipment.'
            }
        },

        // Unit 12
        {
            'title': 'z/',

            'guide': '<img src="img/littlefingers.jpg"/>' +
                     '<p>' +
                     'Use the left little finger to type Z and the ' +
                     'right one to type / (slash).' +
                     '</p>',

            'subunits': {
                // Unit 12 - Grip
                'Grip':
                'azaz o/o/ azaz o/o/ azaz o/o/. ' +
                'zaza /o/o zaza /o/o zaza /o/o, ' +
                'fzfz j/j/ fzfz j/j/ fzfz j/j/; ' +
                'zfzf /j/j zfzf /j/j zfzf /j/j. ' +
                'azo/ /oza azo/ /oza azo/ /oza, ' +
                'zo/a a/oz zo/a a/oz zo/a a/oz; ' +
                '/azo oza/ /azo oza/ /azo /oza. ' +
                'azaa fzra /uoj /uza za/u za/o.',

                // Unit 12 - Words
                'Words':
                'jazz wizard lazy / ooze zeal quiz / ablaze bazar buzz / ' +
                'czar cozy dozen / dazzle enzyme gaze / maze size zeta / ' +
                'zigzag zoo zinc / zoom fizz puzzle / nozzle pizza zip / ' +
                'zero zioty zit / zone seize doze / ozone frieze frizz / ' +
                'maximize minimize organize / realize prize quantize /',

                // Unit 12 - Control
                'Control':
                'z zi zig zigz zigza zigzag / p pi piz pizz pizza / ' +
                'n no noz nozz nozzl nozzle / o oz ozo ozon ozone / ' +
                'm ma max maxi maxim maximi maximiz maximize / ' +
                'o or org orga organ organi organiz organize / ' +
                'c cz cza czar / z zi zin zinc / f fi fiz fizz',

                // Unit 12 - Sentences
                'Sentences':
                'a zephyr client called tzc is available for gnu/linux / ' +
                'we should minimize pollution to save the ozone layer / ' +
                'pizzeria is a shop where pizzas are made and sold / ' +
                'we have ordered a dozen pizzas for the quiz participants',

                // Unit 12 - Test
                'Test':
                'zigzag, nozzle, minimize, maximize, fizz, zinc, czar, ' +
                'pizza, zoo, boy/girl, single/married, m/f, gnu/linux, ' +
                'we should minimize pollution to save the ozone layer, ' +
                'we have ordered a dozen pizzas for the quiz participants'
            }
        },

        // Unit 13
        {
            'title': "'",

            'guide': '<img src="img/littlefingers.jpg"/>' +
                     '<p>' +
                     "Use the right little finger to type ' (single " +
                     'quotation mark).' +
                     '</p>',

            'subunits': {
                // Unit 13 - Grip
                'Grip':
                "'cla 'mai 'lsi 'kji 'mne 'uyz 'oxb 'gar 'vmn 'xzl 'ovc " +
                "js'a pa'u do'a uy'b si'n ym'l pj's yn's wv'u ug'x tn'p " +
                "ymo' aqo' wqp' pws' wip' yts' irm' ika' lkw' lrx' oip' " +
                "fj'a mi's n'hs la'i w'by si'b 'ivk 'd'p '//' ''p/ ap/' " +
                "'pa/ 'ox/ /aq' 'ixr ;';' ';p/ a';q rpx' g;x' b'y; e/d'",

                // Unit 13 - Words
                'Words':
                "we're you're, he's, she's, it's, they're; isn't wasn't; " +
                "we'd, you'd, he'd, she'd, they'd; can't couldn't; " +
                "you'll, he'll, she'll, they'll; here's there's; " +
                "aren't, weren't; what's where's; don't, didn't;",

                // Unit 13 - Control
                'Control':
                "w we we' we'r we're, y yo you you' you'r you're, " +
                "y yo you you' you'l you'll, s sh she she' she'l she'll, " +
                "i is isn isn' isn't, h he he' he'l he'll",

                // Unit 13 - Sentences
                'Sentences':
                "it's raining. i don't read jack's blogs. he'll come now. " +
                "mumbai isn't the capital of india. don't shout here. " +
                "that's the book we need to learn bernoulli's principle. " +
                "hilbert's paradox of the grand hotel deals with infinity.",

                // Unit 13 - Test
                'Test':
                "we're you're she'll he'll isn't don't didn't can't " +
                "i don't read jack's blogs. don't shout here. " +
                "that's the book we need to learn bernoulli's principle. " +
                "hilbert's paradox of the grand hotel deals with infinity."
            }
        },

        // Unit 14
        {
            'title': 'Shift',

            'guide': '<img src="img/littlefingers.jpg"/>' +
                     '<p>' +
                     'Press the shift key with the little finger. To type ' +
                     'a capital letter, first press and hold the shift key ' +
                     'with one hand, hit the letter with the appropriate ' +
                     'finger of the other hand and then release the shift ' +
                     'key.' +
                     '</p><p>' +
                     'Do not hit the shift key and the letter key with ' +
                     'fingers of the same hand. Before hitting the letter ' +
                     'think which hand will be used to type the letter. ' +
                     'Use the alternate hand to hold the shift key and ' +
                     'then type the letter. This will will require some ' +
                     'effort in the beginning. You will gain speed as you ' +
                     'practice this unit.' +
                     '</p><p>' +
                     'For example, to type F, first press and hold the ' +
                     'right shift key with the right little finger, hit ' +
                     'the F key with left forefinger and then release the ' +
                     'shift key. After this return both the fingers ' +
                     'immediately to the home row.' +
                     '</p><p>',


            'subunits': {
                // Unit 14 - Grip
                'Grip':
                'aAbB cCdD eEfF gGhH aAbB cCdD eEfF gGhH; ' +
                'iIjJ kKlL mMnN oOpP iIjJ kKlL mMnN oOpP; ' +
                'qQrR sStT uUvV wWxX qQrR sStT uUvV wWxX; ' +
                'yYzZ yYzZ QWERT YUIOP; ASDFG LKJH; ZXCVB MN; ' +
                'ABCD EFGH ABCD EFGH IJKL MNOP IJKL MNOP; ' +
                'QRST UVWX QRST UVWX YZ YZ; UxWm YwnF VpAs BiKv CoGl ' +
                'DbJc QeZr HkXy LpOq EuzT MfNg RhjS tIBd',

                // Unit 14 - Words
                'Words':
                'January February March April May June July August ' +
                'September October November December, USA UAE India UK ' +
                'Sri Lanka Egypt, New Delhi New York Moscow Brisbane ' +
                'Donald E. Knuth, Dennis M. Ritchie, S. Ramanujan',

                // Unit 14 - Control
                'Control':
                'U US USA, U UA UAE, U UK, M Ma Mar Marc Marc March, ' +
                'D Do Don Dona Donal Donald Donald, I In Ind Indi India, ' +
                'O Oc Oct Octo Octob Octobe October, E Eg Egy Egyp Egypt, ' +
                'M Mo Mos Mosc Mosco Moscow',

                // Unit 14 - Sentences
                'Sentences':
                'New Delhi is the capital of India. I am intelligent. ' +
                'You should finish the work by June. I love music. ' +
                'Dennis M. Ritchie developed the C programming language. ' +
                'TeX was developed by Donald E. Knuth.' +
                'GNU/Linux is a free and open source operating system.',

                // Unit 14 - Test
                'Test':
                'USA UK UAE March India ZIP PIN SSL SSN PAN GNU/Linux ' +
                'Donald E. Knuth, Dennis M. Ritchie, Richard Stallman, ' +
                'I love music. New Delhi is the capital of India. ' +
                'Dennis M. Ritchie developed the C programming language. ' +
                'TeX was developed by Donald E. Knuth.'
            }
        },

        // Unit 15
        {
            'title': 'Practice Passages',

            'guide': '<p>' +
                     'Type the practice passages with the correct fingers ' +
                     'as practiced in the previous units. Type at least five' +
                     ' passages before moving to next unit.</p>',

            'subunits': {
                // Unit 15 - Vedanta
                'Vedanta':
                'Maya is a statement of the fact of this universe, of how it is going on. People generally get frightened when these things are told to them. But bold we must be. Hiding facts is not the way to remedy.',

                // Unit 15 - Hyperspace
                'Hyperspace':
                'To Riemann, Euclid\'s geometry was particularly sterile when compared with the rich diversity of the world. Nowhere in the natural world do we see the flat, idealized geometric figures of Euclid. Mountain ranges, ocean waves, clouds, and whirlpools are not perfect circles, triangles, and squares, but are curved objects that bend and twist in infinite diversity.',

                // Unit 15 - On Painting
                'On Painting':
                'The first thing to know is that a point is a sign which one might say is not divisible into parts. I call a sign anything which exists on a surface so that it is visible to the eye. No one will deny that things which are not visible do not concern the painter, for he strives to represent only the things that are seen.',

                // Unit 15 - Philosophy
                'Philosophy':
                'Philosophy is the study of general and fundamental questions about existence, knowledge, values, reason, mind, and language. Such questions are often posed as problems to be studied or resolved. Philosophical methods include questioning, critical discussion, rational argument, and systematic presentation. Philosophical questions can be grouped into various branches. These groupings allow philosophers to focus on a set of similar topics and interact with other thinkers who are interested in the same questions.',

                // Unit 15 - Relativity
                'Relativity':
                'Lightning has struck the rails on our railway embankment at two places A and B far distant from each other. I make the additional assertion that these two lightning flashes occurred simultaneously. If I ask you whether there is sense in this statement, you will answer my question with a decided \'Yes.\' But if I now approach you with the request to explain to me the sense of the statement more precisely, you find after some consideration that the answer to this question is not so easy as it appears at first sight.',

                //Unit 15 - Information technology
                'Information Technology':
                'Information technology is the use of computers to store, retrieve, transmit, and manipulate data or information. IT is typically used within the context of business operations as opposed to personal or entertainment technologies. IT is considered to be a subset of information and communications technology \'ICT\'. An information technology system \'IT system\' is generally an information system, a communications system or, more specifically speaking, a computer system including all hardware, software and peripheral equipment operated by a limited group of users.',

                //Unit 15 - technology
                'Technology':
                'Technology is the sum of techniques, skills, methods, and processes used in the production of goods or services. The simplest form of technology is the development and use of basic tools. Technology has many effects. It has helped develop more advanced economies. Philosophical debates have arisen over the use of technology, with disagreements over whether technology improves the human condition or worsens it. Technology is often a consequence of science and engineering, although technology as a human activity precedes the two fields.',

                //Unity 15 - Sciences
                'Science':
                'Science from the Latin word scientia, meaning \'knowledge\' is a systematic enterprise that builds and organizes knowledge in the form of testable explanations and predictions about the universe. Modern science is typically divided into three major branches that consist of the natural sciences, which study nature in the broadest sense, the social sciences which study individuals and societies and the formal sciences, which study abstract concepts. There is disagreement, however, on whether the formal sciences actually constitute a science as they do not rely on empirical evidence.',

                // Unit 15 - Engineering
                'Engineering':
                'Engineering is the use of scientific principles to design and build machines, structures, and other items, including bridges, tunnels, roads, vehicles, and buildings. The discipline of engineering encompasses a broad range of more specialized fields of engineering, each with a more specific emphasis on particular areas of applied mathematics, applied science, and types of application. Engineering is often characterized as having four main branches, that is chemical engineering, civil engineering, electrical engineering, and mechanical engineering.',

                //Unit 15 - Internet
                'The Internet':
                'The Internet \'or internet\' is the global system of interconnected computer networks that uses the Internet protocol suite \'TCP/IP\' to communicate between networks and devices. It is a network of networks that consists of private, public, academic, business, and government networks of local to global scope, linked by a broad array of electronic, wireless, and optical networking technologies. The Internet carries a vast range of information resources and services, such as the interlinked hypertext documents and applications of the World Wide Web \'WWW\', electronic mail, telephony, and file sharing.',

                //Unit 15 - Debugging
                'Debugging':
                'Debugging is the process of finding and resolving bugs \'defects or problems that prevent correct operation\' within computer programs, software, or systems. The terms \'bug\' and \'debugging\' are popularly attributed to Admiral Grace Hopper in the 1940s. While she was working on a Mark II computer at Harvard University, her associates discovered a moth stuck in a relay and thereby impeding operation, whereupon she remarked that they were \'debugging\' the system. However, the term \'bug\', in the sense of \'technical error\', dates back at least to 1878 and Thomas Edison \'see software bug for a full discussion\'.',

                //Unit 15 - Programming
                'Programming':
                'Programming is the process of designing and building an executable computer program to accomplish a specific computing result or to perform a specific task. Programming involves tasks such as: analysis, generating algorithms, profiling algorithms\' accuracy and resource consumption, and the implementation of algorithms in a chosen programming language \'commonly referred to as coding\'. Different programming languages support different styles of programming \'called programming paradigms\'. The choice of language used is subject to many considerations, such as company policy, suitability to task, availability of third-party packages, or individual preference. Ideally, the programming language best suited for the task at hand will be selected.',

                // Unit 15 - Math Mysteries
                'Math Mystery':
                'The instructor was incredulous that this new student could add a hundred terms so quickly and he assumed that answer would be wrong. However, when all the other students had finally finished their work and placed their slates upon the table, the instructor turned Gauss\' slate over and read the correct answer: five thousand and fifty. How had Gauss done it? Gauss noticed that the first term, one, and the last term, a hundred, added together to be a hundred and one. Then he realized that the second term, two, and the next-to-last term, ninety nine, also added together to be a hundred and one. In fact, if he kept adding pairs of terms in this manner, he would get fifty pairs of sums, each sum equal to a hundred and one. Fifty multiplied by hundred and one is five thousand and fifty.',

                // Unit 15 - The Code Book
                'The Code Book':
                'The next morning, Rivest handed the paper to Adleman, who went through his usual process of trying to tear it apart, but this time he could find no faults. His only criticism was with the list of authors. \'I told Ron to take my name off this paper,\' recalls Adleman. \'I told him that it was his invention, not mine. But Ron refused and we got into a discussion about it. We agreed that I would go home and contemplate it for one night, and consider what I wanted to do. I went back the next day and suggested Ron that I be the third author. I recall thinking that this paper would be the least interesting paper that I will ever be on.\' Adleman could not have been more wrong. The system, dubbed RSA \'Rivest, Shamir, Adleman\' as opposed to ARS, went on to become the most influential cipher in modern cryptography.',

                // Unit 15 - Gamma-ray burst
                'Wikipedia':
                'Wikipedia abbreviated as WP, is a multilingual online encyclopedia created and maintained as an open collaboration project by a community of volunteer editors. It is the largest and most popular general reference work on the World Wide Web. It features exclusively free content and has no advertising. Wikipedia was launched on January fifteenth, two thousand and one, and was created by Jimmy Wales and Larry Sanger. With six point two million articles, the English Wikipedia is the largest of the more than three hundred Wikipedia encyclopedias. Overall, Wikipedia comprises more than fifty four million articles attracting one point five billion unique visitors per month. In two thousand and five, Nature published a peer review comparing forty two hard science articles from Encyclopedia Britannica and Wikipedia and found that Wikipedia\'s level of accuracy approached that of Britannica.',

                // Unit 15 - Gamma-ray burst
                'Gammaray burst':
                'Gammaray bursts are extremely energetic explosions that have been observed in distant galaxies. They are the brightest and most energetic electromagnetic events known to occur in the universe. Most GRBs are billions of light years away from Earth, the explosions are both extremely energetic and extremely rare. A typical gammaray burst releases as much energy in a few seconds as the Sun will in its entire ten billion year lifetime. They are as rare as a few per galaxy per million years. It has been hypothesized that a gammaray burst in the Milky Way, pointing directly towards the Earth, could cause a mass extinction event. They were first observed in the late nineteen sixties. In October two thousand and eighteen, astronomers reported that a gravitational wave event detected in two thousand and seventeen, may have been produced by the same mechanism, that is the merger of two neutron stars.',

                // Unit 15 - Africa
                'Africa':
                'Africa is the world\'s second-largest and second-most populous continent, after Asia in both cases. At about thirty million square kilometers including adjacent islands, it covers six percent of Earth\'s total surface area and twenty percent of its land area. With one point three billion people as of twenty eighteen, it accounts for about sixteen percent of the world\'s human population. Africa\'s average population is the youngest amongst all the continents; the median age in twenty twelve was nineteen point seven, when the worldwide median age was thirty point four. Despite a wide range of natural resources, the continent is the least wealthy per capita, in large part due to the legacies of European colonization in Africa and the Cold War. Despite this low concentration of wealth, recent economic expansion and the large and young population make Africa an important economic market in the broader global context.',

                // Unit 15 - Eurasia
                'Eurasia':
                'Eurasia is the largest continental area on Earth, comprising all of Europe and Asia. Primarily in the Northern and Eastern Hemispheres, it is bordered by the Atlantic Ocean to the west, the Pacific Ocean to the east, the Arctic Ocean to the north, and by Africa, the Mediterranean Sea, and the Indian Ocean to the south. The division between Europe and Asia as two continents is a historical social construct, as they have no clear physical separation between them; thus, in some parts of the world, Eurasia is recognized as the largest of the six, five, or four continents on Earth. In geology, Eurasia is often considered as a single rigid mega block. However, the rigidity of Eurasia is debated based on paleomagnetic data. Eurasia covers around fifty five million square kilometres, or around thirty six percent of the Earth\'s total land area. The landmass contains well over 5 billion people, equating to approximately seventy percent of the human population.',

                // Unit 15 - Americas
                'Americas':
                'The Americas is a landmass comprising the totality of North and South America. The Americas make up most of the land in Earth\'s Western Hemisphere and comprise the New World. Along with their associated islands, the Americas cover eight percent of Earth\'s total surface area and twenty eight percent of its land area. Humans first settled the Americas from Asia between forty two and seventeen thousand years ago. Decolonization of the Americas began with the American Revolution in the seventeen seventies and largely ended with the Spanish-American War in the late eighteen nineties. The Americas are home to over a billion inhabitants, two-thirds of whom reside in the United States, Brazil, and Mexico. The name America was first recorded in fifteen-zero-seven. The name was also used in the Cosmographiae Introductio, in reference to South America. America derives from Americus, the Latin version of Italian explorer Amerigo Vespucci\'s first name.',

                // Unit 15 - Antarctica
                'Antarctica':
                'Antarctica is Earth\'s southernmost continent. It contains the geographic South Pole and is situated in the Antarctic region of the Southern Hemisphere, It is surrounded by the Southern Ocean. At fourteen million square kilometres, it is the fifth-largest continent and nearly twice the size of Australia. At zero point zero zero zero zero eight people per square kilometre, it is by far the least densely populated continent. About ninety eight percent of Antarctica is covered by ice that averages one point nine kilometre in thickness, which extends to all but the northernmost reaches of the Antarctic Peninsula. It is the coldest, driest, and windiest continent, and has the highest average elevation of all the continents. Most of Antarctica is a polar desert, there has been no rain there for almost two million years, yet eighty percent of the world freshwater reserves are stored there, enough to raise global sea levels by about sixty metres if all of it were to melt.'
            }
        },

        // Unit 16
        {
            'title': '58',

            'guide': '<img src="img/forefingers.jpg"/>' +
                     '<p>' +
                     'Use the left forefinger to type 5 and the right one ' +
                     'to type 8.' +
                     '</p>',

            'subunits': {
                // Unit 16 - Grip
                'Grip':
                'f5f5 j8j8 f5f5 j8j8 f5f5 j8j8; ' +
                '5f5f 8j8j 5f5f 8j8j 5f5f 8j8j; ' +
                'j5j5 f8f8 j5j5 f8f8 j5j5 f8f8; ' +
                '5j5j 8f8f 5j5j 8f8f 5j5j 8f8f; ' +
                'f5r8 j8u5 f5r8 j8u5 f5r8 j8u5; ' +
                'asdf5 ;lkj8 asdfr5 ;lkju8 asdf5r ;lkj8u ' +
                'a5r8 85u8 8858 85l5 558u5 5r85 58rl8 s5858k a5s8 ' +
                'r5as8 s5l8r s585r d58k5 k85l5 r5l85 a8558 558a 8588',

                // Unit 16 - Words
                'Words':
                '5 books, 8 sentences, 58 words, 5858 students, 85 cars, ' +
                '88 constellations, 55 journals, 5 laptops, 58 bottles, ' +
                '85 cities, 855 buildings, 588 pens, 858 trains, ' +
                '585 buses',

                // Unit 16 - Control
                'Control':
                '5 58 585 5858 58585 585858 8 88 885 8855 88558 885585 ' +
                '8 85 858 8585 85858 858585 5 55 558 5588 55885 558858',

                // Unit 16 - Sentences
                'Sentences':
                'John has about 55 science books. There are 8 planets. ' +
                'There are 88 constellations. Area code 585 is a state ' +
                'of New York area code. 58 candidates will be selected.',

                // Unit 16 - Test
                'Test':
                '5 58 585 85 85 58 85 85 58 588 588 855 8558 588 588 85; ' +
                '5 books, 8 sentences, 58 words, 5858 students, 85 cars; ' +
                'There are 88 constellations. John has about 55 science ' +
                'books.'
            }
        },

        // Unit 17
        {
            'title': '49',

            'guide': '<img src="img/middlefingers.jpg"/>' +
                     '<p>' +
                     'Use the left middle finger to type 4 and the right ' +
                     'one to type 9.' +
                     '</p>',

            'subunits': {
                // Unit 17 - Grip
                'Grip':
                'd4d4 k9k9 d4d4 k9k9 d4d4 k9k9; ' +
                '4d4d 9k9k 4d4d 9k9k 4d4d 9k9k; ' +
                'k4k4 d9d9 k4k4 d9d9 k4k4 d9d9; ' +
                '4k4k 9d9d 4k4k 9d9d 4k4k 9d9d; ' +
                'd4r9 k9u4 d4r9 k9u4 d4r9 k9u4; ' +
                'd4r8 k9u4 d4r8 k9u4 d8r9 k9u4; ' +
                'a8dd4 8akk9 as5dr4 5akku9 5s8d4r 8a5k9u ' +
                'a4r9 94u8 9549 94s4 489u4 4r95 49rd5 s4549k a4s98 ' +
                'r4as9 s4a98 s594r d49k5 k98a4 r5a94 a9849 849a 949598',

                // Unit 17 - Words
                'Words':
                '4 pens, 9 pencils, 49 buses, 5945 items, 99 words, ' +
                '44 hens, 45 tests, 94 samples, 9454 roads, 94 sticks, ' +
                '545 villages, 954 seats, 598 labels, 549 calls',

                // Unit 17 - Control
                'Control':
                '4 44 449 4499 44998 449985 9 94 948 9488 94885 948859 ' +
                '9 98 984 9844 98445 984459 4 48 489 4899 48994 489945',

                // Unit 17 - Sentences
                'Sentences':
                'The sum of 44 and 55 is 99. 44 is one less than 45. ' +
                '89 is one more than 99. 45 is a multiple of 9.',

                // Unit 17 - Test
                'Test':
                '4 49 94 9445 9844 9845 4589 9845 4458 4459 449 984 995; ' +
                '4 pens, 45 tests, 5945 items, 99 words, 94 samples; ' +
                'The sum of 44 and 55 is 99. 44 is one less than 45.'
            }
        },

        // Unit 18
        {
            'title': '67',

            'guide': '<img src="img/forefingers.jpg"/>' +
                     '<p>' +
                     'Use the left forefinger to type 6 and the right one ' +
                     'to type 7.' +
                     '</p>',

            'subunits': {
                // Unit 18 - Grip
                'Grip':
                'f6f6 j7j7 f6f6 j7j7 f6f6 j7j7; ' +
                '6f6f 7j7j 6f6f 7j7j 6f6f 7j7j; ' +
                'j6j6 f7f7 j6j6 f7f7 j6j6 f7f7; ' +
                '6j6j 7f7f 6j6j 7f7f 6j6j 7f7f; ' +
                'f6r7 j7u6 f6r7 j7u6 f6r7 j7u6; ' +
                'asff6 ;ljj7 asffr6 ;ljju7 asff6r ;ljj7u ' +
                'a6r7 76u7 7767 76l6 667u6 6r76 67rl7 s6767j a6s7 ' +
                'r6as7 s6l7r s676r f67j6 j76l6 r6l76 a7667 667a 7677',

                // Unit 18 - Words
                'Words':
                '6 horses, 7 days, 77 elephants, 67 pipes, 76 stones, ' +
                '776 eggs, 765 pages, 46 chapters, 78 questions, ' +
                '56 answers, 664 schools, 779 tricks, 68 pins, 687 bins',

                // Unit 18 - Control
                'Control':
                '6 66 667 6677 66774 667745 7 76 768 7688 76885 768857 ' +
                '7 78 786 7896 78965 789657 6 68 687 6877 68776 687769',

                // Unit 18 - Sentences
                'Sentences':
                "67 is a prime number but 76 isn't. 679 is a multiple of" +
                '97. 676 is one less than 677. 767 is a multiple of 59.',

                // Unit 18 - Test
                'Test':
                '66 76 77 78 677 769 976 975 9756 568 485 9478 4588 465; ' +
                '6 horses, 7 days, 664 schools, 779 tricks, 56 answers; ' +
                "67 is a prime number but 76 isn't. 676 is one less than 677."
            }
        },

        // Unit 19
        {
            'title': '30',

            'guide': '<img src="img/ringfingers.jpg"/>' +
                     '<p>' +
                     'Use the left ring finger to type 3 and the right ' +
                     'one to type 0.' +
                     '</p>',

            'subunits': {
                // Unit 19 - Grip
                'Grip':
                's3s3 l0l0 s3s3 l0l0 s3s3 l0l0; ' +
                '3s3s 0l0l 3s3s 0l0l 3s3s 0l0l; ' +
                'l3l3 s0s0 l3l3 s0s0 l3l3 s0s0; ' +
                '3l3l 0s0s 3l3l 0s0s 3l3l 0s0s; ' +
                's3r0 l0u3 s3r0 l0u3 s3r0 l0u3; ' +
                'asss3 ;lll0 asssr3 ;lllu0 asss3r ;lll0u ' +
                'a3r0 03u0 0030 03l3 330u3 3r03 30rl0 s3030l a3s0 ' +
                'q3ks0 s3l0n s303o w30l3 o03l3 m3l03 a0330 330a 0300',

                // Unit 19 - Words
                'Words':
                '30 days, 300 lions, 303 buses, 367 numbers, 70 years, ' +
                '73 goals, 40 names, 83 bytes, 50 tables, 80 tables, ' +
                '35 cars, 307 sets, 360 mails, 630 books, 305 diaries',

                // Unit 19 - Control
                'Control':
                '3 34 340 3400 34003 340035 0 03 038 0387 03870 038703 ' +
                '0 07 076 0763 07633 076330 3 30 309 3093 30930 309303',

                // Unit 19 - Sentences
                'Sentences':
                'April has 30 days. There are 365 days in a year. ' +
                '390 is a multiple of 3. 37 is a prime number.',

                // Unit 19 - Test
                'Test':
                '34 30 365 70 30 90 53 80 73 50 3580 3470 9074 7030 7037; ' +
                '30 days, 630 books, 80 tables, 83 bytes, 307 sets, ' +
                '35 cars; April has 30 days. There are 365 days in a year.'
            }
        },

        // Unit 20
        {
            'title': '12',

            'guide': '<img src="img/littlefingers.jpg"/>' +
                     '<p>' +
                     'Use the left little finger to type 1 as well as 2.' +
                     '</p>',

            'subunits': {
                // Unit 20 - Grip
                'Grip':
                'a1a1 q2q2 a1a1 q2q2 a1a1 q2q2; ' +
                '1a1a 2q2q 1a1a 2q2q 1a1a 2q2q; ' +
                'q1q1 a2a2 q1q1 a2a2 q1q1 a2a2; ' +
                '1q1q 2a2a 1q1q 2a2a 1q1q 2a2a; ' +
                'a1z2 p2q1 a1p2 p2u1 a1z2 q2p1; ' +
                'aaaa1 ;qqq2 aaaar1 ;p1qu2 a2ap1r ;1pq2u ' +
                'a1p2 21z2 2212 21q1 112u1 1r21 12rq2 a1212q a1a2 ' +
                'q1ka2 a1q2n a121o j12q1 o21q1 m1q21 a2112 112a 2122',

                // Unit 20 - Words
                'Words':
                '12 months, 21 days, 52 weeks, 11 books, 22 notes, 2 pens, ' +
                '121 points, 132 trials, 82 tosses, 192 attempts, 21 pins, ' +
                '14 stories, 511 passengers, 122 bottles, 811 buildings',

                // Unit 20 - Control
                'Control':
                '1 12 121 1218 12182 121822 2 27 271 2719 27192 271922 ' +
                '2 24 241 2415 24158 241581 1 18 182 1821 18211 182112',

                // Unit 20 - Sentences
                'Sentences':
                'There are 12 months and 52 weeks in a year. Square of 11 ' +
                'is 121. 22 is one more than 21. 211 is a prime number.',

                // Unit 20 - Test
                'Test':
                '12 21 52 11 22 2 121 132 82 192 21 14 511 122 811 917; ' +
                '12 months, 52 weeks, 121 points, 82 tosses, 192 attempts; ' +
                'There are 12 months and 52 weeks in a year. ' +
                '211 is a prime number. Square of 11 is 121.'
            }
        },
        // Unit 21
        {
            'title': 'Number Passages',

            'guide': '<p>' +
                     'Type the number passages with the correct fingers as ' +
                     'practiced in the previous units. Type at least five ' +
                     'passages before proceeding to next unit.' +
                     '</p>',

            'subunits': {

                //Unit 29 - Mathematical constant-e
                'Mathematical constant-e':
                'Number e \'Euler\'s number\' is aproximately 2.71828. Value of e to 50 decimal places is 2.71828 18284 59045 23536 02874 71352 66249 77572 47093 69995. On function of x power 1 divide by x, maximum occurs exactly at e. Function\'s maximum is 1.4446 6786 1009 7661 3365 \'to 20 decimal places\'. Also infinite iteration of x power x converges between 0.0660 and 1.4447. See further reading on Calculus with Analytic Geomory by Taylor and Francis, ISBN 978 0 87150 268 1 and Calculus By springer ISBN 978 0 378 90974 5. Intro to history of Math by Holt, Rinehart and Winston ISBN 978 0 03 029558 4. Derived Functions of Logarithmic Functions, Courier Dover pp. 337, ISBN 0 486 40453 6. See also Roger Cotes 1714, Logometria especially bottom of page 10, Porro eadem ratio est inter 2,718281828459 and The Mathematical Intelligencer. 28 2 1021. doi:10.1007/bf02987150.',

                //Unit 27 - English wikipedia
                'English Wikipedia':
                'As of 11/2020, 11 percent of articles in all Wikipedias belong to the English language edition. Declining from more than 50 percent in 2003. As of 16 September 2020, there were 6,158,783 articles. It surpassed the 6 million mark on 23 01/2020. In 08/2019, it amounted to 16.1GB. Number of user accounts is 39,908,723, number of articles is 6,158,783, number of files is 890,452 and administrators are 1,130. Statistics of articles is as follow: Featured articles is 6,962, featured list 2,030, A class articles 2,139, good 34,302, B class 133,806, C class 345,654, Start class 1,851,016, Stub class 3,401,357, List 257,835, assessed 6,035,101, unassessed 487,572 and total articles are 6,522,673. By rating, top 56,429, High 202,002, Mid 784,326, Low 3,618,548, Unrated 1,861,368 and total again is 6,522,673. In 03/2013, 16.76 percent of articles were in English.',

                //Unit 30 Golden ratio
                'Golden ratio':
                'Two quantities are in the golden ratio if their ratio is the same as the ratio of their sum to the larger of the two. The value 1.618 033 988 7 etc is a golden ratio of 1 plus root of 5 divide by 2. The golden ratio and of the Fibonacci sequence are intimately interconnected. The Fibonacci sequence 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377, 610, 987, etc is closed form expression for the Fibonacci sequence. The golden ratio\'s decimal expansion can be calculated with 1 plus root of 5 divide by 2 with root of five being 2.236 067 977 499 789 696 4. Sources are Barnes and Noble Books. p. 62. ISBN 978 0 7607 5931 8, Teaching Mathematics in the Block pp. 44, 47, ISBN 1 883 001 51 X, A Musical Analysis. Cambridge University Press. ISBN 978 0 521 31145 8 and Richard Padovan \'1999\'. Proportion. Taylor and Francis. pp. 305 to 306. ISBN 978 0 419 22780 9.',

                // Unit 30 - Fibonacci sequence
                'Fibonacci sequence':
                'In mathematics, the Fibonacci sequence is the sum of the two preceding ones, starting from 0 and 1. The beginning of the sequence is therefore 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, etc. Knowledge of the Fibonacci sequence was expressed as early as 450 BC to 200 BC. The conversion factor 1.609344 for miles to kilometers is one of application of Fibonacci sequence. The first 21 Fibonacci numbers Fn are 0 1 1 2 3 5 8 13 21 34 55 89 144 233 377 610 987 1597 2584 4181 6765. When Fn is bidirectional the sequence becomes negative 21, 13, 8, 5, 3, 2, 1, and positive 1 0 1 1 2 3 5 8 13 21. A closed form expression of Fibonacci leads to golden ratio of 1.61803 39887 etc. Some math puzzle books present as curious the value of 1 divide by 9899 which is 0.0001 0102 0305 0813 2134 55. The first few Fibonacci prime are 2, 3, 5, 13, 89, 233, 1597, 28657, 514229, etc.',

                //Unit 26 - Prime numbers
                'Prime numbers':
                'The first 25 prime numbers \'less 100\' are: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89 and 97. Euclid numbers are 1 plus \'2 . 3 . 5 . 7 . 11 . 13\' equals 59 . 509. The largest known primes by times are as follows, Mersenne prime 2 power 82,589,933 minus 1 with digits 24,862,048, Proth prime 10,223 x 2 power 31,172,165 plus 1 with digits 9,383,761, factorial prime 208,003 factorial minus 1 with digits 1,015,843, primorial prime 1,098,133 hash minus 1 with digits 476,311 and twin primes 2,996,863,034,895 x 21,290,000 plus/minus 1 with digits 388,342. The first 5 fermat primes are 3, 5, 17, 257, and 65,537. References; Dyslexia, Dyscalculia and Maths, Henderson, ISBN 978 1 136 63662 2, Math workbook for the SAT 1, Leff, ISBN 978 0 7641 0768 9. Mathematics Magazine. 75 \'1\': 18 to 29. doi:10.2307/3219180. JSTOR 3219180. MR 2107288.',

                //Unit 30 - Africa
                'Africa statistics':
                'Africa is the second largest and populous continent. At about 30.3 million km with 1.3 billion people as of 2018. The median age in 2012 was 19.7 with worldwide being 30.4. The PPPs peaks of countries per peak year are Egypt 1,427,432 in 2020, Nigeria 1,215,389 in 2019, South Africa 804,688 in 2019, Algeria 668,827 in 2019, Morocco 327,251 in 2019, Ethiopia 253,102 in 2020, Libya 220,503 in 2007, Angola 200,830 in 2019, Tanzania in 198,652 in 2020. GDP of countries per peak years are Nigeria 568,496 in 2014, South Africa 416,879 in 2011, Egypt 353,003 in 2020, Algeria 213,810 in 2014, Angola 145,712 in 2014, Morocco 124,539 in 2020, Kenya 109,128 in 2020, Ethiopia 103,607 in 2020, Libya 79,759 in 2012 and Ghana 72,037 in 1982. The continent is believed to hold 90 percent of the world\'s cobalt, 90 percent of its platinum, 50 percent of its gold and 98 percent of its chromium.',

                //Unit 28 - Real numbers
                'Real number':
                'Real number was introduced in 17th century. Consider rational number 415/93 which is 4.4624. 415/93 equals 4 plus 43/93, fractional part is reciprocal of 93/43 which is about 2.1628. Also 4 plus 1/2 equals 4.5 and 93/43 equals 2 plus 7/43. 43/7 equals 6 plus 1/7. Therefore 4 plus 1 divide 2 plus 1 divide 6 plus 1 divide 7 equals 415/93. Irrational numbers can be square root of 2, 1.41421356 and pie, 3.14159265. Some are infinite sequence shortened like 324.823122147. In number theory, Euler proved 2 power 31 minus 1 equals 2,147,483,647 is Mersenne prime. First 50 decimal digits of Pi are 3.14159 26535 89793 23846 26433 83279 50288 41971 69399 37510. First 20 digits in \'base 16\' are 3.243F 6A88 85A3 08D3 1319. First 5 sexagesimal \'base 60\' are 3;8,29,44,0,47. In convergent series 1/pi equals sum of 4k factorial times 1103 plus 26390k divide k factorial power 4 times 396 power 4k.',

                //Unit 24 - Square root of 3
                'Square root of 3':
                'The square root of 3 is the positive real number. The first sixty digits are 1.73205 08075 68877 29352 74463 41505 87236 69428 05253 81038 06280 5580. In hexadecimal is 1.BB67 AE85 84CA A73B. The fraction 97/56 \'1.732142857\' is an approximation. Archimedes reported three is less than \'1351/780\' power 2 and greater than \'265/153\' power 2, accurate to 1/608400 \'six decimal places\' and 2/23409 \'four decimal places\', respectively. The square root of 3 also appears in algebraic expressions including the sines of 3, 12, 15, 21, 24, 33, 39, 48, 51, 57, 66, 69, 75, 78, 84, and 87. Sources are Archive for History of Exact Sciences, 15 \'2\' 115 to 140, doi:10.1007/bf00348496, JSTOR 41133444, MR 0497462, Mathematics of Computation. 22 \'101\' 234 to 235. doi:10.2307/2004806. JSTOR 2004806. Proc and Natl. Acad. Sci. U.S.A. 37 \'7\' 443 to 447. doi:10.1073/pnas.37.7.443. PMC 1063398. PMID 16578382.',

                //Unit 22 - Natural logarithm of 2
                'Natural logarithm of 2':
                'The value of the natural logarithm of 2 is 0.693 147 180 559 945 309 417 232 121 458. Common logarithm is 0.301 029 995 663 981 195, its inverse is binary logarithm which is 3.321 928 095. Natural logarithm of 2 is represented as 1 minus 1/2 plus 1/3 minus 1/4 plus 1/5 minus 1/6 in harmonic series. The Engel expansion is 1/2 plus 1/2x3 plus 1/2x3x7 plus 1/2x3x7x9 etc. The following are logarithm of prime numbers, ln 2 is 0.693 147 180 559 945 309 417 232 121 458, ln 3 is 1.098 612 288 668 109 691 395 245 236 92, ln 5 is 1.609 437 912 434 100 374 600 759 333 23, ln 11 is 2.397 895 272 798 370 544 061 943 577 97, ln 13 is 2.564 949 357 461 536 736 053 487 441 57, ln 17 is 2.833 213 344 056 216 080 249 534 617 87, ln 19 is 2.944 438 979 166 440 460 009 027 431 89 and ln 23 is 3.135 494 215 929 149 690 806 752 831 81. Sources are J. ACM. 23 \'2\' 242 to 251. doi:10.1145/321941.321944. MR 0395314.',

                //Unit 23 - Square root of 2
                'Square root of 2':
                'The square root of 2 is the \'1/2\'th power of 2. It is approximately 99/70 \'1.414 2857\'. The 65 decimal places are 1.41421 35623 73095 04880 16887 24209 69807 85696 71875 37694 80731 76679 73799. In hexadecimal is 1.6A09 E667 F3BC C908 B2F. The closest possible three place sexagesimal representation is 1 plus 24/60 plus 51/60squared plus 10/60cubed equaling 305470/216000 equaling 1.4142 1296. The Indian Sulbasutras \'c. 800 to 200 BC\', also estimates as follows; 1 plus 1/3 plus 1/3x4 minus 1/3x4x34 equaling 577/408 equaling 1.4142 1568 6274 5098 039. Babylonian method of estimation is the most commonly used, that is 3/2 equals 1.5, 17/12 equals 1.416 etc, 577/408 etc equals 1.4142 15 etc and 665857/470832 equals 1.4142 1356 2374 6 etc. Yasumasa Kanada\'s team in 1997 calculated its value to 137,438,953,444 decimal places. It also equals to 1 plus 1/2 minus 1/2x4 plus 1x3/2x4x6 minus 1x3x5/2x4x6x8 etc.',

                //Unit 25 - Pi
                'Mathematical Pi':
                'Pi is a mathematical constant. It is approximately equal to 3.14159. Fractional approximations are 22/7, 355/113, 333/106, 52163/16604, 103993/33102, 104348/33215 and 245850922/78256779. The first 50 decimal digits are 3.14159 26535 89793 23846 26433 83279 50288 41971 69399 37510. The first 20 digits in hexadecimal \'base 16\' are 3.243F 6A88 85A3 08D3 1319. The first five sexagesimal \'base 60\' digits are 3;8,29,44,0,47. Zu Chongzhi, around 480 AD, calculated that pi is greater than 3.1415926 and less than 3.1415927 and approximated it to 355/113 or 3.14159292035 and 22/7 or 3.142857142857 by using Liu Hui\'s algorithm applied to a 12,288 sided polygon. Newton also used an arcsin to compute the 15 digits of pie in 1665 or 1666. The highest record of known digits of pie was broken repeatedly \'7,480 digits in 1957; 10,000 digits in 1958; 100,000 digits in 1961\' until 1 million digits were reached in 1973.'
            }
        },
        // Unit 22
        {
            'title': '!@#$',

            'guide': '<img src="img/qwerty.jpg"/>' +
                     '<img src="img/leftfingers.jpg"/>' +
                     '<p>' +
                     'Use the left fingers, i.e littlefinger to type <b>!</b> ringfinger '+
                     'to type <b>@</b> middlefinger to type <b>#</b> and forefinger to type <b>$</b></p>' +
                     '<p>Note: Set your keyboard layout to "US keyboard layout" in image above.' +
                     '</p>',

            'subunits': {
                // Unit 22 - !@#$
                'Grip':
                '$@!#@ #!$@$ !#!#$ @!#@$ $!@#@ #!$@# !$#@$ !$!#@ @#$!! #$@$@ #!!@$ #$!#@ @$!#! @$#@# !$$!@ ##@!$ #$@!@ !#$#$ !@$@# !#!@$ $!@#@ $!##@ $!!$# @#!$@ #@!$! $@##$ @!@$! #!$#@ !@#$@ $#!$@ !##@$ !#!@$ @$#!$ @!#@$ !#@#! $@#$! !$#@! #@$#$ @!!#$ @@$#! #!@$$ #!@!# @$@$# !$#!@ @$!#@ #$!!# $@@!$ #!@$# #!@$# !$@!@ #$@!# $#!@$ #@$!! $#@#@',

                // Unit 22 - Words
                'Words':
                '#!@$# @#$@$ #@$#! $#@!@#@ !#@$ !@#$!$ #@#@$@ #@#$# @#!$#!$ !@$ @!#$ @$#!$# @#!#$! #!$!@ $@$!$! #$# @#!# @$@$# !#@$ @!@!$ #$#$@!$ !@#@ $@$!#@ $@$@#!@#$ #!@# $@!#$ #@#$ @#!@#@ !@!@$! @!$!#!@ $!# !$@#@ $!#@$#! #!$@$ !#@!@ !#!@ #$!#@$ #!$!$ #!@! @#$@$! #$# $!@!$! @$@# !@$# @#@!$ @$!@$! @#!# !$#@! $!@!@! #$!@$ !#$@!$ !@!@$ !$!#$@ #$!#!$@# !#$!@$ @$!$@$# !@$!#!@#!',

                // Unit 22 - Control
                'Control':
                '$100 @2020! #itWorks #NOF easy@pass! $tryAgain$ #xFF03 @ hex #happy! #joyful! @VMSINSTAL #Onetimeinclass! #blessed! $Ulrich$ /dev/sda1@linux $15 @20 each! @smiley! $$money$$ @latest! 9090@666! $650 #retrieved string! ISBN 0!7897!2523! @#!$1999$!#@ Micro$oft $On#April!4@2011 very$tr@ng!Password# 18@907 $10 $50 and $100 @echo off',

                // Unit 22 - Sentences
                'Sentences':
                'US$ !618@907! Isle @ Man in 1983. A #2 pencil! #key @ a phone! language is written C#! #FFAA00 color! LDA #10! $#array! Symphony #5! #S is set cardinality! ###, as a marker in text! #NOF is often used for fractured neck @ femur! #xFF03 @ hex number! $ is used in the ALGOL 68! $ is used @ the prompt command! $ matches the end of a line or $ mean excess money such as @ Micro$oft, George Luca$, Lar$ $Ulrich$, Di$ney, Chel$ea and GW$! @ is registered! @ is in email addresses! @VMSINSTAL at the command prompt! @array @@ prefixes',

                // Unit 22 - Test
                'Test':
                '$ is a symbol! $1 read as 1 dollar. $ denominations are $1 $5 $10 $50 and $100! @ is commonly called the at symbol! Example #1, 7 widgets @ $2 per widget! Example uses are ssh jdoe@example.net and user@host! @ is commonly used to denote a reply, for instance @Jane! @ is used to represent the $ORIGIN in DNS! @echo off is a batch command! Emails john@francis.com gonzaga@novitiate.org and info@jsweb.org! # is used on social networks such as #bluesky #blacklivesmatter and #me2! # is used in C program for special keywords! topics can be #WhydidIsaythat, #Worstfirstdate, to #Onetimeinclass!'
            }
        },
        // Unit 23
        {
            'title': '&*()',

            'guide': '<img src="img/qwerty.jpg"/>' +
                     '<img src="img/rightfingers.jpg"/>' +
                     '<p>' +
                     'Use the right fingers, i.e forefinger to type <b>&</b> middlefinger '+
                     'to type <b>*</b> ringfinger to type <b>(</b> and littlefinger to type <b>)</b></p>' +
                     '<p>Note: Set your keyboard layout to "US keyboard layout" in image above.' +
                     '</p>',

            'subunits': {
                // Unit 23 - &*()
                'Grip':
                ')*(&& *())( &*()* &&)*( )&(*) *&()* (&*)( &(*)& (&)** ()&)& *(()* &*()& )*(&& )*()& (**&) (*)&( &)*() &*(() *&&)( **)(& (*)&) (*&*( )&)(* &()&* &(*)* &())( &*&() **&() ()&*) *(&*& ()&*) ()&*( )(&** (&))( *&)(* &&(*) *)(&* (&)(& *)&)( *)*&( &)*(* &()&) *(&*( )&()* *(&)) *&(*( )&&() *)*(& &*()( *&)&* )(*(& )&)*( *)&(& )*(()',

                // Unit 23 - Words
                'Words':
                '&)*&( &)(&) *&)*( &*)& *&)&) &*(&*) &*(&*) (&*)(&( &*&) *(&(&) *(&*(& *)(&* )&*&* (&*) (&*)& (&(&* (&*)( &)&*( &*)(& *(&)& *(&*) (&*)( &*)( &*&) &)&)* (&*) (&*)(& *)&)* (&*&) &*(&* (&)&)* (&*(&*) (&*)(&* )(&* (&*)( &*&) (&*)& *(&)& *(&* &*&( &*&() *)&) *&(&*) &)&) (&*)( &*)(&*) &)*(&* )(&*) (&*)( &*(&*) (&*)& )&*&* &*(&( &*)(&*',

                // Unit 23 - Control
                'Control':
                '& #NOF ALGOL 68! &C (etC) logogram A&P Tiffany & Co AT&T, #FFAA00 color! R&D (4 & 2) is zero HC(CH3)3 (isobutane) test & 1.38064852(79) &func, &a &FF Doc* and D*ment* #xFF03 @ hex! \'b*ll*cks\' @@ prefixes $Ulrich$ Ca(NO3)2 (calcium nitrate) !618@907! A* search or C*-algebra (*(@VMSINSTAL) *) A* (\'A star\') p* is the #key @ a phone &#38 &amp HTM &#65120',

                // Unit 23 - Sentences
                'Sentences':
                'Doc* and D*ment* would return this file e.g &x, &func, &a &FF for decimal 255 x, #FFAA00 color! &#38 &amp HTM &#65120 & bitwise AND \'*action*\' & 1.38064852(79) &func, &a &FF B&B (bed and breakfast), and P&L (profit and loss) #xFF03 @ hex! \'b*ll*cks\' @@ prefixes  !618@907! A* search or C*-algebra (*(@VMSINSTAL)*) A* (\'A star\') & is collaboration than \'and\' Court, (1998) 54.',

                // Unit 23 - Test
                'Test':
                'A&P (supermarkets), Tiffany & Co, AT&T (American Telephone and Telegraph) are firms. Emphasis like (What? Yes, that was her name!) 5** is the highest level in HKDSE \'*action*\' signifies action. #bluesky #blacklivesmatter and #me2 are social tags. Word *ainlif is a form. $1 reads as 1 dollar and ssh jdoe@example.net and username@localhost! are emails. () are used in chemistry e.g. HC(CH3)3 (isobutane) Ca(NO3)2. The &#38 are for bitwise AND. 107* means \'107 not out\'. * signify exponent like 5**3 Ruby and Python. In programming /* This is comment */ (*(comment are ignored) *).'
            }
        },
        // Unit 24
        {
            'title': '!@#$&*()',

            'guide': '<img src="img/qwerty.jpg"/>' +
                     '<img src="img/allfingers.jpg"/>' +
                     '<p>' +
                     'Use all fingers, that is: the left fingers with littlefinger to type <b>!</b> ringfinger '+
                     'to type <b>@</b> middlefinger to type <b>#</b> and forefinger to type <b>$</b>.' +
                     'The right fingers with forefinger to type <b>&</b> middlefinger '+
                     'to type <b>*</b> ringfinger to type <b>(</b> and littlefinger to type <b>)</b></p>' +
                     '<p>Note: Set your keyboard layout to "US keyboard layout" in image above.' +
                     '</p>',

            'subunits': {
                // Unit 24 - !@#$&*()
                'Grip':
                '#(*)@ &#$!! @$(*& )($(! @$&*# )@#&) !*#(! )!@** &&)($ $#@$) ((*$* @@&)# &!!#* !@$$# (*#@) &(!&) (#$$@ !&@#& **)(! )$)@@ #!($* &(*!& )#!*$ )$()( &!@@# &#*$$ &#@)! (&@*( #)!*@ #!*&$ #$!() )&(*@ (*(#* $#@)! &$)!@ &!&@# *)@($ (!#*$ &)$*# (!@#* !()@& )$&*& #(@$& $#)@! (!)*$ #(#*) (*&!) &!@$@ @(*(* $@!)# #)&&$ !*#(& @*(!@ )&$)#',

                // Unit 24 - Words
                'Words':
                '@#(@& !($@* @#$#! $&!)&# ()!@* @(!(& @#$*) !#$*& (*)#@) *(#$*$ &)*!#@ #$!#& #)*!& #@!@& #@($*( $&@& $#@)*# $)#!&@ (#*$# @)*!@$ *@#$@) @!#)!& @(#)@ $#&$ @!(@&$ )@*!@ #(&#& @$@*#@ (#@&( #$!$ !(@!*# @#*(@$ #@&#$ @$!&* !(!()# &$)& $!*#$ )(@)$@ #$#@) *#@#$ !@$)*# $#(#@ @!#!(& *#$&!)@ #@#& !@#@) @&*)@ !(&#(# (#@$)& @(@#& *&*(*)#) !$#&',

                // Unit 24 - Control
                'Control':
                '#bluesky and #me2 are tags & #NOF ALGOL $1 reads as 1 dollar 68! (4 & 2) is 0, (4 & 5) is 4 &C (etC) logogram The 107* means \'107 not out\' A&P Tiffany & Co AT&T, #FFAA00 color! * is in C*-algebra e.g &x, &func R&D (4 & 2) is zero HC(CH3)3 (isobutane) test & 1.38064852(79) &func, &a &FF Doc* and D*ment* #xFF03 @ hex! \'b*ll*cks\' @@ prefixes $Ulrich$ Ca(NO3)2 (calcium nitrate).',

                // Unit 24 - Sentences
                'Sentences':
                '\'b*ll*cks\' (bollocks) 61*. * is in C*-algebra e.g &x, &func. 5** is highest in HKDSE \'*action*\'. $ is a symbol for $100! #bluesky and #me2 are tags. *ainlif is a form. $1 reads as 1 dollar. root@local.net! is address. () are used in chemistry e.g. Ca(NO3)2. The 107* means \'107 not out\'. 5**3 is exponent. In coding /* This is comment */. (4 & 2) is 0, (4 & 5) is 4.',

                // Unit 24 - Test
                'Test':
                'A&P (supermarkets), Tiffany & Co are firms. * is in A* search algorithm or C*-algebra. 5** is the highest level in HKDSE \'*action*\' signifies action. $ is a symbol for $10 $50! #bluesky #blacklivesmatter and #me2 are social tags. Word *ainlif is a form. $1 reads as 1 dollar and ssh jdoe@example.net and root@localhost! are emails. () are used in chemistry e.g. HC(CH3)3 (isobutane) Ca(NO3)2. The &#38 are for bitwise AND. 107* means \'107 not out\'. * signify exponent like 5**3 Ruby and Python. In programming /* This is comment */ (*(comment are ignored) *) with *luck or luck*.'
            }
        },
        // Unit 25
        {
            'title': '`-=~%^_+',

            'guide': '<img src="img/qwerty.jpg"/>' +
                     '<img src="img/littleandforefingers.jpg"/>' +
                     '<p>' +
                     'Use the following fingers: the left littlefinger to type <b>`</b> and <b>~</b> right littlefinger to type <b>-</b>, <b>_</b>, <b>=</b> and <b>+</b> left forefinger to type <b>%</b> and right forefinger to type <b>^</b>.' +
                     '<p>Note: Set your keyboard layout to "US keyboard layout" in image above.' +
                     '</p>',

            'subunits': {
                // Unit 25 - `-=~%^_+
                'Grip':
                '-%_`` +^%~~ =+-_= ^~-%_ =`~=+ -^+%` _^^~+ `-^+_ `-=_% %=~^` =%+~^ _-+%- ~_=`+ %^-%- _`~_= ~=+^` ``=-+ ~^_~_ %+-^% =_%`+ %_=~~ +`^-= -^_`^ ~=+%_ +=--^ ~%`%_ ^=-=- ++~%^ `_~`_ `=-%_ `%~^+ -+=~^ `^_%= %~_^- -~+=+ ``+%` ==%^_ ~^~-_ -+=%_ ~=-++ ~`^_% `-^%= `~%^- -=+~_ _+^`= _^~-+ +%^-` %~`_= =+~+= ^``-% ~_^_- %`%`~ %=-+- ^_=+~',

                // Unit 25 - Words
                'Words':
                '^~_^ %~_+ %_^% _~=_ +%~_ %=~ =`+~ +%+= ^_~= +~%=~ _+~^ ~%`+ ~^=_ `%_^ =~`= %~=^ _^%~^+ %`^% ^~+_~ =~%_ ~%=`% ~=%^`+ _^=~^ %=^~ _%+~ %^~ %`~ +_%~ `^~%+ ~^=^` =+~`+ ^%~`= _^`=~ ^%_`= ~`=^% _`%~^ =_^%~ _=~%^ %=~%^ =_`%~ _~`= %^~` %_=`^+ `~+%=~ _+=%_~ =%^~=+ %^~+=% =~%`= `%_^~+ %+=^~_ %^=_~^+ `^+`~%= _`=^=% `~^+=~ =%`^_ +~^%` %^~`%+ ~%=^',

                // Unit 25 - Control
                'Control':
                '~ is for ~approximation~. Used_in *E` and Hawai`i. In DOS %1, %2, are parameters. `..` is_spacing + and - = positive_and_negative /* %Use the `printf` function.% */ -5 is minus-five -5^2 = +25 but 0-5^2 = -25 ((x+1)^2 = x^2+2x+1). == means_equivalent team~~insert(`Jane`), ~~insert(`Joe`) sign % e.g. +50% `Sales_increased_by +24%`. Caret ^ is V-shaped eg xor (for ^) and xor_eq (for ^=)',

                // Unit 25 - Sentences
                'Sentences':
                'Brian`s_Theater_is_in_Hawai`i and U+003D=EQUALS-SIGN, `In MD ``` indicate code`. + and - = %positive% and %negative%. -HYPHEN- or -Dash used a pair -- = em dash. -x or -y can be -xy. See ((x+1)^2 = x^2+2x+1). Tilde ~ is common. Example ~30 or ~janedoe or backup_names filename.~1~, filename.~2~. In DOS %1, %2 = parameters, %VAR1% = environment_variable. Uses of Symbol ^ are xor (for ^), xor_eq (for ^=) and (3^5+6^7)',

                // Unit 25 - Test
                'Test':
                'In SQL, SELECT * FROM table WHERE fullname LIKE `Lisa %` returns names starting with `Lisa`. In DOS %1, %2 = parameters. Brian`s_Theater_is_in_Hawai`i and U+003D=EQUALS-SIGN, `In MD ``` indicate code`. + and - = %positive% and %negative%. -x or -y can be -xy. .NET references through ClassName^. See ((x+1)^2 = x^2+2x+1). Tilde ~ is common. -HYPHEN- or -Dash used a pair -- = em dash. Example ~30 or ~janedoe or backup_names filename.~1~, filename.~2~. %VAR1% = environment_variable. Uses of Symbol ^ are xor (for ^), xor_eq (for ^=) and (3^5+6^7). Integer#=== and Range#=== are different.'
            }
        },
        // Unit 26
        {
            'title': '`-=~!@#$%^&*()_+',

            'guide': '<img src="img/qwerty.jpg"/>' +
                     '<img src="img/allfingers.jpg"/>' +
                     '<p>' +
                     'Use all fingers, that is: the left fingers with littlefinger to type <b>!</b> ringfinger '+
                     'to type <b>@</b> middlefinger to type <b>#</b> and forefinger to type <b>$</b>.' +
                     'The right fingers with forefinger to type <b>&</b> middlefinger '+
                     'to type <b>*</b> ringfinger to type <b>(</b> and littlefinger to type <b>)</b>, the left littlefinger to type <b>`</b> and <b>~</b> right littlefinger to type <b>-</b>, <b>_</b>, <b>=</b> and <b>+</b> left forefinger to type <b>%</b> and right forefinger to type <b>^</b>.</p>' +
                     '<p>Note: Set your keyboard layout to "US keyboard layout" in image above.' +
                     '</p>',

            'subunits': {
                // Unit 26 - `-=~!@#$%^&*()_+
                'Grip':
                '!#`)* ^~&$_ %(@+- =^=_% (#&$* )@-`+ ~!-=( &*)~+ ^_!$# `%@+) &%(#@ _=!~- *^`$* _&=)@ ^`$~# (!+%- $^`+* &!-)= ~@%#( _&*(! _`~=% @)^$+ -#^!) =@(#~ &_*$% +-`%= @)&!+ -(*$^ _#`~( %$~^! #+`=- &@*)_ &($@- !`%^+ ~*_)= #%&)+ ~#(^- @_*!` $=*~) #(+@& =^`-! $_%$@ (*_`= ^#~-! %)&+- +%)@` ^#~&_ !($*= _@&`( ~=+#- ^%!$) *!~(# *%+@^ _`=)&',

                // Unit 25 - Words
                'Words':
                '(&=_!* +$`@^- *-&%)` ^#*_( #_%+@*& =*-#(^ $)&#@ (!-^_ &@*%^` =&@*`!^ #~%&@^ &`^#)= =$@)_!* _*=(@% &~ #)* _&~^ +`_~$) ^+*$& @*!-` $&+^@ ~*=&`! (#@_*) &$*_^% @!(_#) &_+=*$ ^)&%*% &*_($ +*@#=)% *&#@_% !%(!&$ #@*_( %`^(^^*) =*^!(& %@*$# @%*`& ^@!)$-` #*^&_) #%=(! $*)~@+ `$#%^~ -*+@&_! %&_(%$+ #)*$% ^=@`+$(@ &#)=+! `_-+@*) -!+%)*% &^@%_ #%^&!) +&^)_!(-',

                // Unit 26 - Control
                'Control':
                'Ca(NO3)2 is in chemistry. Color Purple is #2E0854. 5**3 is exponent, While -5^2 is 25, 0-5^2 is -25. #bluesky&#me2 are tags, -3 is a result of 2-5. Range (1800..1899)==1844 is true while 1844===(1800..1899) is false & == means equivalent! ((1^5+x)^2=x^2+2x+1)! Note x ~ y means they_have_same_magnitude! PATH=%PATH% is sys variable. `~42` means `approximately 42` & `~$10` means `about_10_dollars`.(*This is comment*) @echo off is_in_batch, jdoe@example.net is an email. Notes of $ are $10,$50&$100! In DOS %1, %2, are_parameters.',

                // Unit 26 - Sentences
                'Sentences':
                'Note that () are used in chemistry e.g. HC(CH3)3. Color orange is #FFAA00. 5**3 is exponent, ((1^5+x)^2=x^2+2x+1)! #bluesky&#me2 are tags, -3 is a result of 2-5. Range (1800..1899)==1844 is true while 1844===(1800..1899) is false & == means equivalent! Note x ~ y means they_have_same_magnitude!, `~42` means `approximately 42` & `~$10` means `about_10_dollars`./*This is comment*/ @echo off is_in_batch, jdoe@example.net is an email. Notes of $ are $10,$50&$100! In DOS %1, %2, are_parameters. PATH=%PATH% is sys variable. While -5^2 is 25, 0-5^2 is -25.',

                // Unit 26 - Test
                'Test':
                'Accent ` is in Hawai`i!, #bluesky&#me2 are tags, (-x or -y) can be (-xy) & -3 is a result of 2-5. Range (1800..1899)==1844 is true while 1844===(1800..1899) is false & == means equivalent! Note x ~ y means they_have_same_magnitude!, `~42` means `approximately 42` & `~$10` means `about_10_dollars`./*This is comment*/ @echo off is_a_batch_command, jdoe@example.net is an email & user@host is in ssh. Color orange is #FFAA00. Notes of $ are $10,$50&$100! In DOS %1, %2, are_parameters. %VAR1% is an environment variable. While -5^2 is 25, 0-5^2 is -25, Also ((1^5+x)^2=x^2+2x+1)! 5**3 is exponent.'
            }
        },
        // Unit 27
        {
            'title': 'qwe[]\\\'zqwe{}|"z',

            'guide': '<img src="img/qwerty.jpg"/>' +
                     '<img src="img/rightlittlefinger.jpg"/>' +
                     '<p>' +
                     'Use the right littlefinger to type <b>[</b>, <b>]</b>, <b>{</b>, <b>}</b>, <b>\\</b> and <b>|</b>' +
                     '<p>Note: Set your keyboard layout to "US keyboard layout" in image above.' +
                     '</p>',

            'subunits': {
                // Unit 27 - qwe[]\'zqwe{}|"z
                'Grip':
                '\\"qq{ ez]}| we \'wz ["{[e z}qw \' e|]qz \\w \\{z eeqz" wwq|} \'][ \'] q}q \\z |"[zw e{ew" ew|zq [{] \\ \' }wzqe {eq| \' \\e}q" wz[zw ]q \'|{ we}q[ wezz \\ ]"][q \'ze"w q|{ez \\}w}" ew \'|[ ] \\q{q zwez{ }wz \'] qwz[e \\e"|q qq] \\w [}we| {z"ez \'z \'ew {w[qz }q|]" \\e"zq w \'z]| eew{ \\ q[}q[ \\w \'ew "z|ze }]q{} q" \' \\z ee{zw [|qw] "e[z{ e]z}q ww \\| \' q][e| ewwq" zqz \'{',

                // Unit 27 - Words
                'Words':
               'q{"ze []w} ][ewe} w|e] {]ee{| qzeq]e ]z{wz" \'z{"wq\\e "q|{zz{[e |"{ \\z{ qq|w} \'ze e|"w|q[ w|ew{q "|z \'{e w{| \\}q] q \'{zz \\q |"e[]{w |}e[qz{ }["]} w \\z}q \' w] \\"q} q|"z{[ \' |["]"wzz {|q \'z| e"}][]| "[wq{z} [{] \\[z ]q}wze \'z[{]e| \\|q \'{"[ w|{"|w\'{ \'q"]z[ w]z \']{ e"[zwq| \\] \'z[w {w] \\e}| "[w]\' \\ ["}z]{ ]w \\q} \'z}][ww" }[|{ \\ \'w"z \\e[{ }|[ \'{ }|]zz{[ |w{[wq \\}',

                // Unit 27 - Control
                'Control':
                'A [{"bracket"}] is either of two tall fore "[" | back-facing "]" punctuation marks commonly used to \\isolate\\ {a segment of "text" or "data"} from its "surroundings". Names for various "bracket symbols" are: { } - "braces", ["UK" | "US"], {curly|brackets}, [definite|brackets], \\{swirly|brackets}\\, \\{curly|braces}\\, [birdie|brackets], [French|brackets], [Scottish|brackets], {squirrelly|brackets}. The various [{bracket}] characters are "frequently" used in many \\programming-languages\\. In JavaScript "{}" symbols are referred to as "braces"',

                // Unit 27 - Sentences
                'Sentences':
                'Various [{bracket}] characters are used in \\{programming|languages}\\ as ||operators|| or for other "syntax-markup". In \\{C-like languages}\\, |{| and |}| are used to delimit a [code|block]. In C | C++ | Java and other \\{C-derived|languages}\\ as well as in \\{Scheme-influenced|languages}\\ that have adopted [{C/Java}] "syntax". The notation "[a,c)" is used to indicate an [interval] from {a} to {c} that is {inclusive} of "a" but [exclusive] of "c". That is, [5, 12) would be the [set] of all {real numbers} between "5" and "12", including [5] but not [12].',

                // Unit 27 - Test
                'Test':
                'In {some} [European|countries], the "notation" [5, 12[ is also used like the [{notation}] "[a,c)", to {indicate} an \\interval\\ from {a} to {c} that is [inclusive] of {a} but \\exclusive\\ of {c}. In [group|theory], the \\commutator\\ [g, h] is [commonly|defined] as [{g - 1 h - 1 g h}]. In [ring|theory], the \\commutator\\ "[a, b]" is defined as a "b - b a". Furthermore, in [ring|theory], [{braces}] denote the \\anticommutator\\ where {a, b} is defined as |a b + b a|. When "quoted" \\material\\ is in any way |altered|, the \\alterations\\ are [{enclosed}] in [square|brackets].'
            }
        },
        // Unit 28
        {
            'title': 'qwe;z,./qwe:z<>?',

            'guide': '<img src="img/qwerty.jpg"/>' +
                     '<img src="img/rightlittlefinger.jpg"/>' +
                     '<p>' +
                     'Use the right littlefinger to type <b><</b>, <b>></b> and <b>?</b>' +
                     '<p>Note: Set your keyboard layout to "US keyboard layout" in image above.' +
                     '</p>',

            'subunits': {
                // Unit 28 - qwe;z,./qwe:z<>?
                'Grip':
                'eqzzw ,;<eq >:.?/ wew;q ?./>z q:zew <,/>, q:;.e w?qzw z<e?; q<zqz e/.w> e:w,/ ;w?eq >z.ew z,<q: <.?e: ewwqz q,z/> ;zw>q :?z<w ,.qee /;ew. ?:qw> ,<;ez /qz<w weqqz .:>?z e;/,q wq>z/ ,zee< ?:.w; wew<; :eq>z z,.q/ ?.?,z e/:zw q;<wq e>e/< :?zw> e;,.z qqw;. ez,:w qe><q /zw?/ ;<q:, >zqwe we.z? w<,?> ee;wq .qzz/ :qez> <,?.: zew/;',

                // Unit 28 - Words
                'Words':
                'zew?,:e zw<:/w. qew>/w z>qw:< ,zqz/.: ,/:q<zw <zwq:, wz.:/, z</<?;w e<:/zq w?>zq:e <qzqe./? wq<ze/ wq:<?/ee< w:q?q w>?/;,e ze,w;qe qeq/:z /q./;w< :>w?/z<q w.eq;<q/?, >q.eww/ z,eq<,; e<:w.z? q,wwe?< e;ze/zq> /we;qz<, wz<q,/ :wezq>< z/eqw; eq/we,/ w>;wq<? ewz<z:, ez:/qz>;wee .ez;q. <wz>.we eq><ze/; e>eqz/< qe.ze/w z:/zeqw>? we?e/<, w:?;ww<,',

                // Unit 28 - Control
                'Control':
                'Are the <<less-than<< and >>greater-than>> mathematical <<symbols>> ? Do they denote an <inequality> between two values? Does the notation a < b means that a is less than b? Or does the notation a > b means that a is greater than b? Has < been found in <documents> dated as far back as the 1560s? Can <<typical>> usage of <> include 1/2 < 1 and -2 < 0 ? Can the double less-than sign <<  be used for an <approximation> ?, of the much-less-than sign?. All previous questions can be answered yes! In Bash and Perl <<EOF denotes the beginning of a document.',

                // Unit 28 - Sentences
                'Sentences':
                'In <C> and <C++>, does operator << represent a binary left shift? In the <C++> Standard Library, does operator <<, when applied on an <output> stream, acts as insertion operator? and <performs> an output operation on the <stream>? In Ruby, does the operator << acts as append <operator>? In <XPath> does the << operator returns <true> if the <left-operand> precedes the <right-operand>? In <PHP>, does the operator <<<OUTPUT is used to <denote> the <beginning> of a <heredoc> statement? In <Java>, <C>, and <C++>, is the operator >> the <right-shift> <operator>?',

                // Unit 28 - Test
                'Test':
                'The symbols < and > first appear in <<Artis Analyticae Praxis>> and <<Aequationes Algebraicas Resolvendas>>. Do <BASIC> and <C-family> languages (including <Java> and <C++>) use the operator > to mean ">>greater-than>>"? In <Lisp-family> languages, is ">" a function used to mean ">>greater than>>"? In <Coldfusion> and <Fortran>, operator, does .GT. means ">>greater-than>>"? Is the double greater-than sign >> used for an <approximation>? In <XPath> the >> does the operator return <true> if the left operand follows the <right-operand>?'
            }
        }



        ,
        // Unit 23
        {
            'title': 'Roman Pontiffs',

            'guide': '<p>' +
                     'Type the passages with the correct fingers as ' +
                     'practiced in the previous units. For special ' +
                     'symbols not covered in the previous units, it ' +
                     'is fine to look at the keyboard and type.' +
                     '</p>',

            'subunits': {
                // Unit 22 - Pope Clement XII
                'Clement XII':
                'Pope Clement XII (Latin: Clemens XII; 7 April 1652 - 6 February 1740), born Lorenzo Corsini, was head of the Catholic Church and ruler of the Papal States from 12 July 1730 to his death in 1740. Lorenzo Corsini was born in Florence in 1652 as the son of Bartolomeo Corsini. Corsini studied at the Jesuit Collegio Romano in Rome and also at the University of Pisa where he earned a doctorate in both civil law and canon law. The pope named five new saints during his reign with the most notable being Vincent de Paul. He also beatified eight others including his predecessor Pope Benedict XI. Clement XII died on 6 February 1740 at 9:30am due to complications from gout. His remains were transferred to his tomb in the Basilica of Saint John Lateran on 20 July 1742. Pope Clement XII\'s tomb is in the Capella Corsini of the Basilica of St. John Lateran and was completed by the sculptors Maini and Monaldi. His bust was completed by Filippo della Valle.'
                ,

                // Unit 23 - Clement XIII
                'Clement XIII':
                'Pope Clement XIII (Latin: Clemens XIII; 7 March 1693 - 2 February 1769), born Carlo della Torre di Rezzonico, was head of the Catholic Church and ruler of the Papal States from 6 July 1758 to his death in 1769. He was installed on 16 July 1758. His pontificate was overshadowed by the constant pressure to suppress the Society of Jesus but despite this, he championed their order and also proved to be their greatest defender at that time. He was also one of the few early popes who favoured dialogue with Old Catholic Protestants and to this effect hoped to mend the schism with the Catholic Church that existed in England and the low countries. Born to Giovanni Battista Rezzonico and Vittoria Barbarigo, his brother was Aurelio. He received a Jesuit education in Bologna and later studied at the University of Padua where he obtained his doctorate in canon law and civil law. From there, he travelled to Rome where he attended the Pontifical Academy of Ecclesiastical Nobles.',

                // Unit 24 - Pope Clement XIV
                'Clement XIV':
                'Pope Clement XIV (Latin: Clemens XIV; 31 October 1705 - 22 September 1774), born Giovanni Vincenzo Antonio Ganganelli, was head of the Catholic Church and ruler of the Papal States from 19 May 1769 to his death in 1774. He is the last pope to take the pontifical name of "Clement" upon his election. He is best known for his suppression of the Society of Jesus. He initially studied at Verucchio but later received his education from the Society of Jesus at Rimini from 1717. He also studied with the Piarists of Urbino. Ganganelli entered the Order of Friars Minor Conventual on 15 May 1723 in Forli and taking the name to Lorenzo Francesco. He did his novitiate in Urbino where his cousin Vincenzo was a friar. He was professed as a full member of that order on 18 May 1724. He was sent to the convents of Pesaro, Fano and Recanati from 1724 to 1728 where he did his theological studies. He continued his studies in Rome under Antonio Lucci and obtained his doctorate in theology in 1731.',

                // Unit 25 - Pope Pius VI
                'Pius VI':
                'Pope Pius VI (25 December 1717 - 29 August 1799), born Count Giovanni Angelo Braschi, was head of the Roman Catholic Church and ruler of the Papal States from 15 February 1775 to his death in 1799. Pope Pius completed his studies in the Jesuit college of Cesena and receiving his doctorate of both canon and civil law in 1734. It is perhaps due to Pius VI, that the Jesuits managed to escape dissolution in White Ruthenia and Silesia. In 1792, the pope considered the universal re-establishment of the Society of Jesus as a bulwark against the ideas of the French Revolution, but this did not happen. Pius VI condemned the French Revolution and the suppression of the Gallican Church that resulted from it. French troops commanded by Napoleon Bonaparte defeated the papal troops and occupied the Papal States in 1796. Pius was taken prisoner and transported to France. He died one year later in Valence. His reign of over two decades is the fourth-longest in papal history.',

                // Unit 26 - Pope Pius VII
                'Pius VII':
                'Pope Pius VII (14 August 1742 - 20 August 1823), born Barnaba Niccolo Maria Luigi Chiaramonti, was head of the Catholic Church and ruler of the Papal States from 14 March 1800 to his death in 1823. On 7 March 1801, Pius VII issued the brief "Catholicae fidei" that approved the existence of the Society of Jesus in Russia and appointed its first superior general as Franciszek Kareu. This was the first step in the restoration of the order. On 31 July 1814, he signed the papal bull Sollicitudo omnium ecclesiarum which universally restored the Society of Jesus. He appointed Tadeusz Brzozowski as the Superior General of the order. Pius VII reached his 80th birthday and his health was visibly declining. On 6 July 1823, he fractured his hip in a fall in the papal apartments. Pius VII succumbed to his injury on 20 August at 5 a.m. He was briefly interred in the Vatican grottoes but was later buried in a monument in Saint Peter\'s Basilica after his funeral on 25 August.',

                // Unit 27 - Pius XI
                'Pius XI':
                'Pope Pius XI (Italian: Pio XI), born Ambrogio Damiano Achille Ratti (Italian: [am\'bro:dgo da\'mja:no a\'kille \'ratti]; 31 May 1857 - 10 February 1939), was head of the Catholic Church from 6 February 1922 to his death in 1939. He was the first sovereign of Vatican City from its creation as an independent state on 11 February 1929. In 1928 he formed the Gregorian Consortium of universities in Rome administered by the Society of Jesus, fostering closer collaboration between their Gregorian University, Biblical Institute, and Oriental Institute. Pius XI also accepted the resignation of a cardinal from the cardinalate during his pontificate in 1927: the Jesuit Louis Billot. To denounce racism and anti-Semitism, Pius XI sought out the American Jesuit journalist John LaFarge and summoned him to Castel Gandolfo on 25 June 1938. Pius XI had been ill for some time when, he suffered two heart attacks within several hours. Pius XI died on 10 February 1939, at the age of 81.',

                // Unit 27 - Pope Paul III
                'Paul III':
                'Pope Paul III (Latin: Paulus III; 29 February 1468 - 10 November 1549), born Alessandro Farnese, was head of the Catholic Church and ruler of the Papal States from 13 October 1534 to his death in 1549. He came to the papal throne in an era following the sack of Rome in 1527 and rife with uncertainties in the Catholic Church following the Protestant Reformation. He recognized new Catholic religious orders and societies such as the Jesuits, the Barnabites, and the Congregation of the Oratory. In 1540, the Church officially recognized the new society forming about Ignatius of Loyola, which became the Society of Jesus. In 1542, a second stage in the process of Counter-Reformation was marked by the institution, or reorganization, of the Congregation of the Holy Office of the Inquisition. Arguably the most significant artistic work produced during Paul\'s reign was the Last Judgement by Michelangelo in the Sistine Chapel of the Vatican Palace.',

                // Unit 27 - Pope Julius III
                'Julius III':
                'Pope Julius III (Latin: Iulius III; 10 September 1487 - 23 March 1555), born Giovanni Maria Ciocchi del Monte, was head of the Catholic Church and ruler of the Papal States from 7 February 1550 to his death in 1555. After a career as a distinguished and effective diplomat, he was elected to the papacy as a compromise candidate after the death of Paul III. He was a friend of the Jesuits, to whom he granted a fresh confirmation in 1550; and through the papal bull, Dum sollicita of August 1552, he founded the Collegium Germanicum, and granted an annual income. During his pontificate, Catholicism was restored in England under Queen Mary in 1553. Julius sent Cardinal Reginald Pole as legate with powers that he could use at his discretion to help the restoration succeed. In February 1555, an envoy was dispatched from the English Parliament to Julius to inform him of the country\'s formal submission, but the pope died before the envoy reached Rome.',

                // Unit 27 - Pope Francis I
                'Francis I':
                'Pope Francis (Latin: Franciscus; Italian: Francesco; Spanish: Francisco; born Jorge Mario Bergoglio, 17 December 1936) is the head of the Catholic Church and sovereign of the Vatican City State. Francis is the first Jesuit pope, the first from the Americas, the first from the Southern Hemisphere, and the first pope from outside Europe since the Syrian Gregory III, who reigned in the 8th century. He is also the first Pope since Gregory XVI (1831-1846) to have been a priest of a religious order. Born in Buenos Aires, Argentina, Bergoglio was ordained a Catholic priest in 1969, and from 1973 to 1979 was Argentina\'s provincial superior of the Society of Jesus (Jesuits). He became the archbishop of Buenos Aires in 1998 and was created a cardinal in 2001 by Pope John Paul II. Following the resignation of Pope Benedict XVI on 28 February 2013, a papal conclave elected Bergoglio as his successor on 13 March. He chose Francis as his papal name in honor of Saint Francis of Assisi.',

                // Unit 27 - Pope Sixtus V
                'Sixtus V':
                'Pope Sixtus V or Xystus V (13 December 1521 - 27 August 1590), born Felice Piergentile, was head of the Catholic Church and ruler of the Papal States from 24 April 1585 to his death in 1590. As a youth, he joined the Franciscan order, where he displayed talents as a scholar and preacher, and enjoyed the patronage of Pius V, who made him a cardinal. As a cardinal, he was known as Cardinal Montalto. The terrible condition in which Pope Gregory XIII had left the ecclesiastical states called for prompt and stern measures. It was claimed that there were more heads on spikes across the Ponte Sant\'Angelo than melons for sale in the marketplace. And clergy and nuns were executed if they broke their vows of chastity. He regarded the Jesuits with disfavour and suspicion. He meditated radical changes to their constitution, but death prevented the execution of his purpose. Sixtus V died on 27 August 1590 from malarial fever. He was the last Pope to date to use the name Sixtus.',

                // Unit 27 - Pope Clement XI
                'Clement XI':
                'Pope Clement XI (Latin: Clemens XI; 23 July 1649 - 19 March 1721), born Giovanni Francesco Albani, was head of the Catholic Church and ruler of the Papal States from 23 November 1700 to his death in 1721. Giovanni Francesco Albani was born in 1649 in Urbino to a distinguished family of Albanian and Italian origin. Pope Alexander VIII elevated him to the cardinalate in 1690 despite his protests. After the death of Pope Innocent XII in 1700, a conclave was convoked to elect a successor. Albani was regarded as a fine diplomat known for his skills as a peacemaker and so was unanimously elected pope on 23 November 1700. During his reign as a pope the famous Illyricum Sacrum was commissioned, written by the Jesuit Daniele Farlati and Dom Jacopo Coleti. Another important decision of Clement XI was in regard to the Chinese Rites controversy: the Jesuit missionaries were forbidden to take part in honors paid to Confucius or the ancestors of the Emperors of China',

                //Unit 27 - Pope John Paul II
                'John Paul II':
                'Pope John Paul II (Latin: Ioannes Pauli II; Italian: Giovanni Paolo II; Polish: Jan Pawel II; born Karol Jozef Wojtyla; 18 May 1920 - 2 April 2005) was the head of the Catholic Church and sovereign of the Vatican City State from 1978 until his death in 2005. John Paul II significantly improved the Catholic Church\'s relations with Judaism, Islam, and the Eastern Orthodox Church. John Paul II was the second longest-serving pope in modern history after Pope Pius IX. Born in Poland, John Paul II was the first non-Italian pope since the 16th-century Pope Adrian VI. During his pontificate, Pope John Paul II made trips to 129 countries, travelling more than 1,100,000 kilometres (680,000 mi) while doing so. On 21 February 2001, Pope John Paul II created cardinal a Jesuit priest Avery Dulles, an internationally known author, lecturer, and theologian. On 4 July 2013, Pope Francis confirmed his approval of John Paul II\'s canonisation. He was canonised on 27 April 2014.',

                //Unit 27 - Pope Benedict XVI
                'Benedict XVI':
                'Pope Benedict XVI (Latin: Benedictus XVI; Italian: Benedetto XVI; German: Benedikt XVI.; born Joseph Aloisius Ratzinger, 16 April 1927) is a retired prelate of the Catholic Church who served as head of the Church and sovereign of the Vatican City State from 2005 until his resignation in 2013. Benedict\'s election as pope occurred in the 2005 papal conclave that followed the death of Pope John Paul II. Benedict chose to be known by the title "pope emeritus" upon his resignation. Pope Benedict XVI celebrated his first canonizations on 23 October 2005 in St. Peter\'s Square when he canonized Alberto Hurtado SJ, Josef Bilczewski, Zygmunt Gorazdowski and others. On 11 February 2013, the Vatican confirmed that Benedict XVI would resign the papacy on 28 February 2013 at the age of 85 years, as a result of his advanced age, becoming the first pope to resign since Gregory XII in 1415. At the age of 85 years he was the fourth-oldest person to hold the office of pope.'
            }
        },
        // Unit 24
        {
            'title': 'Jesuit Saints',

            'guide': '<p>' +
                     'Type the passages with the correct fingers as ' +
                     'practiced in the previous units. For special ' +
                     'symbols not covered in the previous units, it ' +
                     'is fine to look at the keyboard and type.' +
                     '</p>',

            'subunits': {
                // Unit 22 - St.Ignatius
                'Ignatius Loyola':
                'Ignatius of Loyola (born Inigo Lopez de Onaz y Loyola; Basque: Ignazio Loiolakoa; Spanish: Ignacio de Loyola; Latin: Ignatius de Loyola; c. 23 October 1491 - 31 July 1556), venerated as Saint Ignatius of Loyola, was a Spanish Basque Catholic priest and theologian, who co-founded the religious order called the Society of Jesus (Jesuits) and became its first Superior General at Paris in 1541. The Jesuit order served the Pope as missionaries, and they were bound by a fourth vow of special obedience to the sovereign pontiff in regard to the missions. They therefore emerged as an important force during the time of the Counter-Reformation. Ignatius is remembered as a talented spiritual director. He recorded his method in a celebrated treatise called the Spiritual Exercises, a simple set of meditations, prayers, and other mental exercises, first published in 1548. Ignatius was beatified in 1609, and then canonized, receiving the title of Saint on 12 March 1622. His feast day is celebrated on 31 July. He is the patron saint of the Basque provinces of Gipuzkoa and Biscay as well as the Society of Jesus, and was declared patron saint of all spiritual retreats by Pope Pius XI in 1922. Ignatius is also a foremost patron saint of soldiers.'
                ,

                // Unit 23 - Francis Xavier
                'Francis Xavier':
                'Francis Xavier (born Francisco de Jasso y Azpilicueta; Latin Franciscus Xaverius; Basque: Frantzisko Xabierkoa; Spanish: Francisco Javier; Portuguese: Francisco Xavier; April 7, 1506 - December 3, 1552), venerated as Saint Francis Xavier, was a Navarrese Catholic priest, missionary and saint who was the co-founder of the Society of Jesus. Born in Javier (Xavier in Old Spanish and in Navarro-Aragonese), Kingdom of Navarre (in present-day Spain), he was a companion of Ignatius of Loyola and one of the first seven Jesuits who took vows of poverty and chastity at Montmartre, Paris, in 1534. He led an extensive mission into Asia, mainly in the Portuguese Empire of the time and was influential in evangelization work, most notably in India. Although some sources claim that the Goa Inquisition was proposed by Francis Xavier, his letter to the king of Portugal, John III, asked for a special minister whose sole office would be to further Christianity in Goa. He also was the first Christian missionary to venture into Japan, Borneo, the Maluku Islands, and other areas. In those areas, struggling to learn the local languages and in the face of opposition, he had less success than he had enjoyed in India. Xavier was about to extend his missionary preaching to China when he died on Shangchuan Island. He was beatified by Pope Paul V on 25 October 1619 and canonized by Pope Gregory XV on 12 March 1622. In 1624 he was made co-patron of Navarre. Known as the "Apostle of the Indies" and "Apostle of Japan", he is considered to be one of the greatest missionaries since Paul the Apostle. In 1927, Pope Pius XI published the decree "Apostolicorum in Missionibus" naming Francis Xavier, along with Therese of Lisieux, co-patron of all foreign missions. He is now co-patron saint of Navarre with Fermin. The Day of Navarre in Navarre, Spain, marks the anniversary of Francis Xavier\'s death, on 3 December 1552.',

                // Unit 24 - Peter Faber
                'Peter Faber':
                'Saint Peter Faber SJ (French: Pierre Lefevre or Favre, Latin: Petrus Faver) (13 April 1506 - 1 August 1546) was the first Jesuit priest and theologian, who was also a co-founder of the Society of Jesus, along with Ignatius of Loyola and Francis Xavier. Pope Francis announced his canonization on 17 December 2013. Faber was born in 1506 to a peasant family in the village of Villaret, in the Duchy of Savoy (now Saint-Jean-de-Sixt in the French Department of Haute-Savoie). As a boy, he was a shepherd in the high pastures of the French Alps. He had little education, but a remarkable memory; he could hear a sermon in the morning and then repeat it verbatim in the afternoon for his friends. Two of his uncles were Carthusian priors. At first, he was entrusted to the care of a priest at Thones and later to a school in the neighboring village of La Roche-sur-Foron. In 1525, Faber went to Paris to pursue his studies. He was admitted to the College Sainte-Barbe, the oldest school in the University of Paris, where he shared his lodgings with Francis Xavier. There Faber\'s spiritual views began to develop, influenced by a combination of popular devotion, Christian humanism, and late medieval scholasticism. Faber and Xavier became close friends and both received the degree of Master of Arts on the same day in 1530. At the university, Faber also met Ignatius of Loyola and became one of his associates. He tutored Loyola in the philosophy of Aristotle, while Loyola tutored Faber in spiritual matters. Faber wrote of Loyola\'s counsel: "He gave me an understanding of my conscience and of the temptations and scruples I have had for so long without either understanding them or seeing the way by which I would be able to get peace." Xavier, Faber, and Loyola all became roommates at the University of Paris and are all recognized by the Jesuits as founders of the Society of Jesus.',

                // Unit 25 - Peter Canisius
                'Peter Canisius':
                'Peter Canisius SJ (Dutch: Pieter Kanis, 8 May 1521 - 21 December 1597) was a renowned Dutch Jesuit Catholic priest. He became known for his strong support for the Catholic faith during the Protestant Reformation in Germany, Austria, Bohemia, Moravia, Switzerland and the United Kingdom. The restoration of the Catholic Church in Germany after the Protestant Reformation is largely attributed to the work there of the Society of Jesus, which he led. He is venerated in the Catholic Church as a saint and as a Doctor of the Church. He was born in 1521 in Nijmegen in the Duchy of Guelders, which, until 1549, was part of the Habsburg Netherlands within the Holy Roman Empire and is now the Netherlands. His father was a wealthy burgermeister, Jacob Kanis. His mother, Aegidia van Houweningen, died shortly after Peter\'s birth. He was sent to study at the University of Cologne, where he earned a Master\'s degree in 1540, at the age of 19. While there, he met Peter Faber, one of the founders of the Society of Jesus. Through him, Canisius became the first Dutchman to join the newly founded Society of Jesus in 1543. In 1547 he attended several sessions of the Council of Trent. Canisius was an influential teacher and preacher, especially through his "German Catechism", a book which defined the basic principles of Catholicism in the German language and made them more accessible to readers in German-speaking countries. In 1591, at the age of 70, Canisius suffered a stroke which left him partially paralyzed, but he continued to preach and write with the aid of a secretary until his death in Fribourg.',

                // Unit 26 - Peter Canisius
                'Francis Borgia':
                'Francis Borgia, 4th Duke of Gandia S.J. (Valencian: Francesc de Borja, Spanish: Francisco de Borja) (1510-1572), venerated as Saint Francis Borgia, was a great-grandson of Pope Alexander VI, a Grandee of Spain, a Spanish Jesuit, and third Superior General of the Society of Jesus. He was canonized on 20 June 1670 by Pope Clement X. In September 1529, he married a Portuguese noblewoman in Madrid, Leonor de Castro Mello y Meneses. They had eight children: Carlos in 1530, Isabel in 1532, Juan in 1533, Alvaro circa 1535, Juana also circa 1535, Fernando in 1537, Dorotea in 1538, and Alfonso in 1539. Charles V appointed him Marquess of Lombay, master of the hounds, and equerry to the empress. In 1543 upon the death of his father, the 3rd Duke, Francis became the 4th Duke of Gandia. By then 33 years old, he had retired to his native place and devoted himself to religious activities. His successes during the period 1565-1572 have caused historians to describe Francis as the greatest General after Saint Ignatius. He founded the Collegium Romanum, which was to become the Gregorian University, advised kings and popes, and closely supervised all the affairs of the rapidly expanding order. Francis Borgia died on 30 September 1572, in Rome. He was beatified in Madrid on 23 November 1624, by Pope Urban VIII. He was canonized nearly 35 years later on 20 June 1670, by Pope Clement X. His liturgical feast was inserted into the General Roman Calendar in 1688 for celebration on 10 October, the date then free from other celebrations that was closest to that of his death.',

                // Unit 28 - John Francis Regis
                'Francis Regis':
                'Jean-Francois Regis, commonly known as Saint John Francis Regis and St. Regis, (born 31 January 1597 - 31 December 1640), was a French priest of the Society of Jesus, recognized as a saint by the Roman Catholic Church in 1737. Jean-Francois Regis was born 31 January 1597, in Fontcouverte, Aude, in the Languedoc region of southern France. His father, Jean Regis, had recently been ennobled as a result of service rendered during the Wars of the League. His mother, Marguerite de Cugunhan, was of a noble family. He was educated at the Jesuit College of Beziers. On 8 December 1616, in his nineteenth year, he entered the Jesuit novitiate at Toulouse and he took his vows two years later. After finishing his course in rhetoric at Cahors, Regis was sent to teach grammar at several colleges: Billom (1619-22), Puy-en-Velay (1625-27), and Auch (1627-28). While he was teaching, he also pursued his studies in philosophy at the scholasticate at Tournon. Noted for an intense love of preaching and teaching the Faith, as well as the desire to save souls, Regis began his study of theology at Toulouse in 1628. Less than two years later, in 1630, he was ordained a priest at 31. The following year, having completed his studies, Regis made his tertianship. Regis\'s labors reaped a harvest of conversions. However, his boldness - perceived as arrogance in some cases - led to a conflict with certain other priests, a period of tension with the local bishop, and even threats of violence from those whose vices he condemned. John Francis Regis was beatified by Pope Clement XI on 18 May 1716, and canonized by Pope Clement XII on 5 April 1737. John Francis Regis is the patron saint of lacemakers, medical social workers, and illegitimate children. In a 1997 letter to the Bishop of Viviers, Pope John Paul II commemorated the fourth centenary of St. John Francis Regis\' birth, honoring him as a "lofty figure of holiness" and an example for the Church in the modern world. Today, Regis\' name lives on across the world. There are lakes, mountains, hotels, apartment complexes, swimming pools, and streets with his namesake.',

                // Unit 29 - Paulo Miki
                'Paulo Miki':
                'Paulo Miki (c. 1562 - 5 February 1597) was a Roman Catholic Japanese Jesuit seminarian, martyr and saint, one of the Twenty-six Martyrs of Japan. Paulo Miki was born into a wealthy Japanese family. He was educated by the Jesuits in Azuchi and Takatsuki. He joined the Society of Jesus and became a well known and successful preacher - gaining numerous converts to Catholicism. The ruler of Japan, Toyotomi Hideyoshi, began persecuting Catholics for fear of the Jesuits\' influence and intentions, and possibly that of European visitors. Miki was arrested and jailed with his fellow Catholics, who were later forced to march 966 kilometers (600 miles) from Kyoto to Nagasaki; all the while singing the Te Deum. On arriving in Nagasaki - which today has the largest Catholic population in Japan - Miki had his chest pierced with a lance while tied to a cross on 5 February 1597. He preached his last sermon from the cross, and it is maintained that he forgave his executioners, stating that he himself was Japanese. Crucified alongside him were Joan Soan (de Goto) and Santiago Kisai, also of the Society of Jesus; along with twenty-three other clergy and laity, all of whom were canonized by Pope Pius IX in 1862.',

                // Unit 30 - Francis Jerome
                'Francis Jerome':
                'Francesco de Geronimo, also Francis Jerome (17 December 1642 - 11 May 1716) was an Italian Roman Catholic priest and a professed member of the Jesuits. He was an energetic pastor who dedicated himself to missions across Naples either in large locations or in rural areas where he was known for succinct and concise preaching that resonated with all people regardless of their social status. But from his love for the missions came a desire to be in the Far East for missions; he was pained when he was not allowed to join the Jesuit mission in Japan or India but continued to dedicate himself to preaching and teaching students. He is known to have written the "Diu vi Salvi Regina" which later was adopted as the national anthem of an independent Corsica in 1735. Francesco de Geronimo was born in Grottaglie on 17 December 1642 as the eldest of eleven children to Giovanni Leonardo di Geronimo and Gentilesca Gravina. He led a pious childhood and at age twelve held the position of a sacristan and catechist at a house of the Theatines near his home. The reception of his First Communion made him hunger ever more for the frequent reception of the Eucharist. In 1658 he entered the college at Taranto which was under the care of the Jesuits after his parents decided to send him there after noticing his talents. He received his ordination to the priesthood in Naples on 18 March 1666 from the Bishop of Pozzuoli Benito Sanchez de Herrera. He had to receive dimissorial letters from his archbishop (regarding studies) and a papal dispensation from Pope Alexander VII in order to be ordained under the age required. Not long after the Jesuit died, the Naples archdiocese petitioned the Congregation for Rites to begin the sainthood process; the Nola and Benevento dioceses made similar requests. On 2 May 1758 he was proclaimed to be Venerable after Pope Benedict XIV declared in a formal decree that the late Jesuit priest had practiced the theological and cardinal virtues in a heroic fashion. He would have been beatified soon afterwards but the storm surrounding the suppression of the order led to the suspension of the beatification process. Pope Pius VII approved two miracles attributed to him and beatified him on 2 May 1806 in Saint Peter\'s Basilica, while the confirmation of two more miracles saw Pope Gregory XVI canonize Francesco de Geronimo as a saint of the Roman Catholic Church on 26 May 1839.',

                // Unit 31 - Peter Claver
                'Peter Claver':
                'Peter Claver, (Spanish: Pedro Claver y Corbero, Catalan: Pere Claver i Corbero) (26 June 1580 - 8 September 1654) was a Spanish Jesuit priest and missionary born in Verdu (Catalonia, Spain) who, due to his life and work, became the patron saint of slaves, the Republic of Colombia, and ministry to African Americans. During the 40 years of his ministry in the New Kingdom of Granada, it is estimated he personally baptized around 300,000 people (in groups of 10) and heard the confessions of over 5,000 slaves per year. He is also patron saint for seafarers. He is considered a heroic example of what should be the Christian praxis of love and of the exercise of human rights. The Congress of the Republic of Colombia declared September 9 as the Human Rights national Day in his honor. Claver was born in 1580 into a devoutly Catholic and prosperous farming family in the Catalan village of Verdu, Urgell, located in the Province of Lleida, about 54 miles (87 km) from Barcelona. He was born 70 years after King Ferdinand of Spain set the colonial slavery culture into motion by authorizing the purchase of 250 African slaves in Lisbon for his territories in New Spain. After he had completed his studies, Claver entered the Society of Jesus in Tarragona at the age of 20. When he had completed the novitiate, he was sent to study philosophy at Palma, Mallorca. While there, he came to know the porter of the college, St. Alphonsus Rodriguez, a laybrother known for his holiness and gift of prophecy. Rodriguez felt that he had been told by God that Claver was to spend his life in service in the colonies of New Spain, and he frequently urged the young student to accept that calling. In the last years of his life Peter was too ill to leave his room. He lingered for four years, largely forgotten and neglected, physically abused and starved by an ex-slave who had been hired by the Superior of the house to care for him. He never complained about his treatment, accepting it as a just punishment for his sins. He died on 8 September 1654. He was canonized in 1888 by Pope Leo XIII, along with the holy Jesuit porter, Alphonsus Rodriguez. In 1896 Pope Leo also declared Claver the patron of missionary work among all African peoples. His body is preserved and venerated in the church of the Jesuit residence, now renamed in his honor.',

                // Unit 32 - Joseph Pignatelli
                'Joseph Pignatelli':
                'Joseph Mary Pignatelli (Spanish: Jose Maria Pignatelli) (1737-1811) was a Spanish priest who was the unofficial leader of the Jesuits in exile in Sardinia, after the suppression of the Society of Jesus. Supervising its restoration, he is considered second founder of the Society of Jesus. Pignatelli was born in Zaragoza, Spain, of Neapolitan descent and noble lineage. He did his early studies in the Jesuit College of Zaragoza, along with his brother, Nicolas. There he developed tuberculosis, which was to plague him his entire life. He entered the Society of Jesus at the age of 15 on 8 May 1753 in Tarragona, despite his family\'s opposition. When France took control of Corsica in 1770, the Jesuits were obliged to go to Genoa for shelter. The community, however, was dissolved upon the suppression of the entire Society by Pope Clement XIV in August 1773. A few years later, the newly elected Pope Pius VI granted permission for the surviving ex-Jesuits to reunite with the members of the Society of Jesus still functioning in the Russian empire. Pignatelli sought to go there, that he might join them, but for various reasons he was obliged to defer his departure. During this delay Pignatelli was permitted by Ferdinand, Duke of Parma (who had violently expelled them from his lands in 1768), to re-establish the Society in his duchy. In 1793, having obtained through empress Catherine II of Russia a few Jesuit fathers from Russia, along with some other Jesuits, the new establishment was made. On 6 July 1797, Pignatelli renewed his religious vows. In 1799 he was appointed master of novices for a new novitiate in Colorno, which had been authorized by the pope. During the exile of Pope Pius VII and the French occupation of the Papal States, the Society continued untouched, owing largely to the prudence of Pignatelli; he even managed to avoid any oaths of allegiance to Napoleon. He also secured the restoration of the Society in Sardinia in 1807. Pignatelli died in Rome, then under French occupation, on 15 November 1811, due to hemorrhaging resulting from his tuberculosis, which had begun the previous month. His remains rest today in a reliquary under the altar of the Chapel of the Passion in the Church of the Gesu in Rome. The cause for Pagnatelli\'s canonization was introduced under Pope Gregory XVI. He was beatified on 21 May 1933 by Pope Pius XI, and was canonized on 12 June 1954 by Pope Pius XII.',

                //Claude La Colombiere
                'Claude De La Colombiere':
                'Claude La Colombiere, S.J., was a Jesuit priest and the confessor of St. Margaret Mary Alacoque, V.H.M. His feast day is the day of his death, 15 February. He was a missionary and ascetical writer. He was born in 1641 in the city of Saint-Symphorien-d\'Ozon, the third child of the notary Bertrand La Colombiere and of Margaret Coindat. He attended a Jesuit school in Lyon for his secondary studies. In 1658, at the age of seventeen, Colombiere entered the novitiate of the Society of Jesus at Avignon. After professing the Fourth Vow of the Society, he became the spiritual director of the nuns of the Monastery of the Visitation Sisters. In this way he came to know Sr. Margaret Mary Alacoque. Alacoque had suffered greatly from the disbelief of the other religious sisters of her monastery, having experienced a series of private revelations from Christ in which she felt she was being called to promote devotion to his Sacred Heart. After speaking with her a number of times and after much prayer, as a result, he was convinced of the validity of her visions and became both her supporter and a zealous apostle of the devotion. He died on 15 February 1682, as a result of a severe hemorrhage. Colombiere was beatified by Pope Pius XI on 16 June 1929, and canonized by Pope John Paul II on 31 May 1992. His relics are preserved in the Jesuit Church around the corner from the convent of the Visitation sisters at Paray-le-Monial.',

                //John De Britto
                'John Britto':
                'John de Britto (also spelled Brito; Portuguese: Joao de Brito), also known as Arul Anandar, (born in Lisbon, Portugal on 1 March 1647 - died at Oriyur, Tamil Nadu, India on 4 February 1693) was a Portuguese Jesuit missionary and martyr, often called \'the Portuguese St Francis Xavier\' by Indian Catholics. He can be called John the Baptist of India. He joined the Jesuits in 1662, studying at the famous University of Coimbra. He travelled to the missions of Madurai, in Southern India, present-day Tamil Nadu, in 1673. He renamed himself Arul Anandar. The Madurai Mission was a bold attempt to establish an Indian Catholic Church that was relatively free of European cultural domination. As such, Britto learned the native languages, went about dressed in yellow cotton, and lived like a Sanyaasi, abstaining from every kind of animal food and from wine. St John de Britto tried to teach the Catholic faith in categories and concepts that would make sense to the people he taught. This method, proposed and practiced by Roberto de Nobili, met with remarkable success. Britto remained a strict vegan until the end of his life, rejecting meat, fish, eggs and alcohol, and living only on legumes, fruits and herbs. John de Britto\'s preaching led to the conversion of Thadiyathevan a Marava prince who had several wives. When Thadiyathevan was required to dismiss all his wives but one, a serious problem arose. One of the wives was a niece of the neighbouring king, the Sethupathi, the King of Ramnad (Ramanathapuram), who took up her quarrel and began a general persecution of Christians. Thence he was led to Oriyur, some 30 miles northward along the coast, where he was executed on 4 February 1693. Britto was beatified by Pope Pius IX on 21 August 1853. He was canonised by Pope Pius XII on 22 June 1947. St John de Britto\'s feast day is 4 February.',

                //Edmund Campion
                'Edmund Campion':
                'Edmund Campion, S.J., (born 24 January 1540 - 1 December 1581), was an English Catholic Jesuit priest and martyr. While conducting an underground ministry in officially Anglican England, Campion was arrested by priest hunters. Convicted of high treason, he was hanged, drawn and quartered at Tyburn. Born in London on 24 January 1540, he received his early education at Christ\'s Hospital school. He studied at St John\'s College, Oxford, where he received his B.A. degree in 1560 and a master\'s degree in 1564. In the year of 1571, Campion left Ireland in secret and escaped to Douai in the Low Countries (now France) where he was reconciled to the Catholic Church. He was to teach rhetoric, which was granted him by the University of Douai on 21 January 1573. He received minor orders after this and was ordained sub-deacon. Campion then travelled to Rome on foot, alone and in the guise of a pilgrim, to join the Jesuits. In April 1573, in Rome, he became the first novice accepted into the Society of Jesus by Mercurianus. In 1580, the Jesuit mission to England began. The mission was strictly forbidden. Campion finally entered England in the guise of a jewel merchant and at once began to preach. He was captured by a spy named George Eliot and taken to London. He was tried on 20 November 1581 on a charge of having conspired, in Rome and Reims, to raise a sedition in the realm and dethrone the Queen. Campion and his fellow defendants were condemned guilty of treason. After spending his last days in prayer he was dragged with two fellow priests to Tyburn where the three were hanged on 1 December 1581. Campion was 41 years of age. Edmund Campion was beatified by Pope Leo XIII on 9 December 1886. Edmund Campion was canonised nearly eighty-four years later in 1970 by Pope Paul VI as one of the Forty Martyrs of England and Wales with a common feast day of 4 May.',

                //Aloysius gonzaga
                'Aloysius gonzaga':
                'Aloysius de Gonzaga (Italian: Luigi Gonzaga; 9 March 1568 - 21 June 1591) was an Italian aristocrat who became a member of the Society of Jesus. While still a student at the Roman College, he died as a result of caring for the victims of a serious epidemic. He was beatified in 1605 and canonized in 1726. Gonzaga was born the eldest of seven children, at his family\'s castle in Castiglione delle Stiviere, between Brescia and Mantua in northern Italy in what was then part of the Duchy of Mantua, into the illustrious House of Gonzaga. In November 1585, Aloysius gave up all rights of inheritance, which was confirmed by the emperor. He went to Rome and, because of his noble birth, gained an audience with Pope Sixtus V. Following a brief stay at the Palazzo Aragona Gonzaga, the Roman home of his cousin, Cardinal Scipione Gonzaga, on 25 November 1585 he was accepted into the novitiate of the Society of Jesus in Rome. In 1591, a plague broke out in Rome. The Jesuits opened a hospital for the stricken, and Aloysius volunteered to work there. Aloysius began working with the sick, carrying the dying from the streets into a hospital founded by the Jesuits. he was allowed to care for the sick, but only at another hospital, called Our Lady of Consolation, where those with contagious diseases were not admitted. While there, Aloysius lifted a man out of his sickbed, tended to him, and brought him back to his bed. But the man was infected with the plague. Aloysius grew ill and was bedridden by 3 March 1591. He died just before midnight. As Fr. Tylenda tells the story, "When the two Jesuits came to his side, they noticed a change in his face and realized that their young Aloysius was dying. His eyes were fixed on the crucifix he held in his hands, and as he tried to pronounce the name of Jesus he died. In 1729, Pope Benedict XIII declared Aloysius de Gonzaga to be the patron saint of young students.',

                //Stanislus Kostka
                'Stanislaus Kostka':
                'Stanislaw Kostka S.J. (28 October 1550 - 15 August 1568) was a Polish novice of the Society of Jesus. He is venerated in the Catholic Church as Saint Stanislaus Kostka. He was born at Rostkowo, Przasnysz County, Poland, on 28 October 1550, and died at Rome during the night of 14-15 August 1568. He entered the Society of Jesus in Rome on his 17th birthday (28 October 1567). His father was a senator of the Kingdom of Poland and Lord of Zakroczym; his mother was Malgorzata Kryska from Drobni). On 25 July 1564, they arrived at Vienna with their tutor to attend the Jesuit college that had been opened four years before. The thought of joining the Society of Jesus had already entered the mind of the saintly young man. Stanislaus quickly grasped the situation and formed the plan of applying to the general of the Society at Rome. The distance was five hundred leagues, which had to be made on foot, without equipment or guide or any other resources but the precarious charity that might be received on the road. The prospective dangers and humiliations of such a journey, however, did not alarm his courage. On the evening of the feast of Saint Lawrence (10 August), Stanislaus felt a mortal weakness, made worse by a high fever, and clearly saw that his last hour had come. He wrote a letter to the Blessed Virgin begging her to call him to the skies there to celebrate with her the glorious anniversary of her Assumption (15 August). His confidence in the Blessed Virgin, which had already brought him many favours, was this time again rewarded; on 15 August, towards 4:00 in the morning, while he prayed to God, to the saints, and to the Virgin Mary, he died. The Holy See ratified his beatification in 1605; he was canonized in 1726. St. Stanislaus is a popular saint of Poland, and many religious institutions have chosen him as the protector of their novitiates.'
            }
        }
    ],

    // Label to be used to identify the main units
    'mainLabel': '6-7 split',

    // The message to be displayed to the user to make sure he really
    // wants to move to the main units
    'mainConfirmMessage':
        'You are about to choose the 6-7 split style to type the ' +
        'number keys. This means you are choosing to type the ' +
        'numbers 1 to 6 with the left hand and the numbers 7 to 0 ' +
        'with the right hand.\n\n' +
        'This is the traditional style of typing the number keys, ' +
        'and most ergonomic split keyboards support this style, i.e ' +
        'they have the 6 key on the left side of the split and 7 on ' +
        'the right side of the split.\n\n' +
        'It is recommended that you learn only one split style and ' +
        'stick with it. If you choose this style, there is no ' +
        'need to learn the 5-6 style later.\n\n' +
        'Do you want to proceed with learning to touch type the ' +
        'number keys with the 6-7 split style?',

    // The message to be displayed to the user to make sure he really
    // wants to move to the main units
    'alternateConfirmMessage':
        'You are about to choose the 5-6 split style to type the ' +
        'number keys. This means you are choosing to type the ' +
        'numbers 1 to 5 with the left hand and the numbers 6 to 0 ' +
        'with the right hand.\n\n' +
        'Note that most ergonomic split keyboards have the 6 key ' +
        'on the left side of the split. Also, most normal keyboards ' +
        'have the 6 key closer to the F key than it is to the J key ' +
        'Therefore, 6-7 split style is the recommended style to ' +
        'learn typing the number keys. However, it is perfectly ' +
        'fine to learn the 5-6 style if it is more convenient for ' +
        'your keyboard.\n\n' +
        'It is recommended that you learn only one split style and ' +
        'stick with it. If you choose this style, there is no ' +
        'need to learn the 6-7 style later.\n\n' +
        'Do you want to proceed with learning to touch type the ' +
        'number keys with the 5-6 split style?',

    // Label to be used to identify the alternate units
    'alternateLabel': '5-6 split',

    // Unit number where the alternate unit begins
    'alternateStart': 16,

    // 5-6 split style (6 with right hand)
    'alternate': [
        // Alt: Unit 16
        {
            'title': '47',

            'guide': '<img src="img/forefingers.jpg"/>' +
                     '<p>' +
                     'Use the left forefinger to type 4 and the right one ' +
                     'to type 7.' +
                     '</p>',

            'subunits': {
                // Alt: Unit 16 - Grip
                'Grip':
                'f4f4 j7j7 f4f4 j7j7 f4f4 j7j7; ' +
                '4f4f 7j7j 4f4f 7j7j 4f4f 7j7j; ' +
                'j4j4 f7f7 j4j4 f7f7 j4j4 f7f7; ' +
                '4j4j 7f7f 4j4j 7f7f 4j4j 7f7f; ' +
                'f4r7 j7u4 f4r7 j7u4 f4r7 j7u4; ' +
                'asdf4 ;lkj7 asdfr4 ;lkju7 asdf4r ;lkj7u ' +
                'a4r7 74u7 7747 74l4 447u4 4r74 47rl7 s4747k a4s7 ' +
                'r4as7 s4l7r s474r d47k4 k74l4 r4l74 a7447 447a 7477',

                // Alt: Unit 16 - Words
                'Words':
                '4 books, 7 sentences, 47 words, 4747 students, 74 cars, ' +
                '44 journals, 4 laptops, 47 bottles, 74 days, 44 years, ' +
                '74 cities, 744 buildings, 477 pens, 747 trains, ' +
                '474 buses',

                // Alt: Unit 16 - Control
                'Control':
                '4 47 474 4747 47474 474747 7 77 774 7744 77447 774474 ' +
                '7 74 747 7474 74747 747474 4 44 447 4477 44774 447747',

                // Alt: Unit 16 - Sentences
                'Sentences':
                'John has about 44 science books. ' +
                'There are 7 days in a week. ' +
                '47 candidates will be selected. ' +
                'I have 4 pens and 7 pencils. ' +
                "47 is a prime number but 74 isn't",

                // Alt: Unit 16 - Test
                'Test':
                '4 47 474 74 74 47 74 74 47 477 477 744 7447 477 477 74; ' +
                '4 books, 7 sentences, 47 words, 4747 students, 74 cars; ' +
                'John has about 44 science books. ' +
                'There are  days in a week. ' +
                '47 candidates will be selected.'
            }
        },

        // Alt: Unit 17
        {
            'title': '38',

            'guide': '<img src="img/middlefingers.jpg"/>' +
                     '<p>' +
                     'Use the left middle finger to type 3 and the right ' +
                     'one to type 8.' +
                     '</p>',

            'subunits': {
                // Alt: Unit 17 - Grip
                'Grip':
                'd3d3 k8k8 d3d3 k8k8 d3d3 k8k8; ' +
                '3d3d 8k8k 3d3d 8k8k 3d3d 8k8k; ' +
                'k3k3 d8d8 k3k3 d8d8 k3k3 d8d8; ' +
                '3k3k 8d8d 3k3k 8d8d 3k3k 8d8d; ' +
                'd3r8 k8u3 d3r8 k8u3 d3r8 k8u3; ' +
                'asdd3 ;lkk8 asddr3 ;lkku8 asdd3r ;lkk8u ' +
                'a3r8 83u8 8838 83l3 338u3 3r83 38rl8 s3838k a3s8 ' +
                'r3as8 s3l8r s383r d38k3 k83l3 r3l83 a8338 338a 8388',

                // Alt: Unit 17 - Words
                'Words':
                '3 pens, 8 pencils, 38 buses, 4834 items, 88 words, ' +
                '33 hens, 34 tests, 83 samples, 8343 roads, 83 sticks, ' +
                '434 villages, 843 seats, 88 constellations, 438 calls',

                // Alt: Unit 17 - Control
                'Control':
                '3 33 338 3388 33888 338884 8 83 838 8388 83884 838848 ' +
                '8 88 883 8833 88334 883348 3 38 388 3888 38883 388834',

                // Alt: Unit 17 - Sentences
                'Sentences':
                'The sum of 33 and 44 is 77. 33 is one less than 34. ' +
                '88 is one more than 87. 48 is a multiple of 3. ' +
                'There are 88 constellations.',

                // Alt: Unit 17 - Test
                'Test':
                '3 38 83 8334 8833 8834 3488 8834 3348 3348 338 883 884; ' +
                '3 pens, 34 tests, 4834 items, 88 words, 83 samples; ' +
                'The sum of 33 and 44 is 77. 48 is a multiple of 3. ' +
                'There are 88 constellations.'
            }
        },

        // Alt: Unit 18
        {
            'title': '56',

            'guide': '<img src="img/forefingers.jpg"/>' +
                     '<p>' +
                     'Use the left forefinger to type 5 and the right one ' +
                     'to type 6.' +
                     '</p>',

            'subunits': {
                // Alt: Unit 18 - Grip
                'Grip':
                'f5f5 j6j6 f5f5 j6j6 f5f5 j6j6; ' +
                '5f5f 6j6j 5f5f 6j6j 5f5f 6j6j; ' +
                'j5j5 f6f6 j5j5 f6f6 j5j5 f6f6; ' +
                '5j5j 6f6f 5j5j 6f6f 5j5j 6f6f; ' +
                'f5r6 j6u5 f5r6 j6u5 f5r6 j6u5; ' +
                'asff5 ;ljj6 asffr5 ;ljju6 asff5r ;ljj6u ' +
                'a5r6 65u6 6656 65l5 556u5 5r65 56rl6 s5656j a5s6 ' +
                'r5as6 s5l6r s565r f56j5 j65l5 r5l65 a6556 556a 6566',

                // Alt: Unit 18 - Words
                'Words':
                '5 horses, 6 dogs, 66 elephants, 56 pipes, 65 stones, ' +
                '665 eggs, 655 pages, 45 chapters, 68 questions, ' +
                '55 answers, 554 schools, 667 tricks, 58 pins, 586 bins',

                // Alt: Unit 18 - Control
                'Control':
                '5 55 556 5566 55664 556645 6 65 658 6588 65885 658856 ' +
                '6 68 685 6875 68755 687556 5 58 586 5866 58665 586657',

                // Alt: Unit 18 - Sentences
                'Sentences':
                "56 is an even number but 65 isn't. " +
                '656 is a multiple of 8. ' +
                '565 is one less than 566. 6566 is a multiple of 67. ' +
                'There are 366 days in a leap year.',

                // Alt: Unit 18 - Test
                'Test':
                '55 65 66 68 566 656 665 565 6655 558 485 6468 4588 455; ' +
                '5 horses, 6 days, 554 schools, 665 tricks, 55 answers; ' +
                '6566 is a multiple of 67. There are 366 days in a leap year.'
            }
        },

        // Alt: Unit 19
        {
            'title': '29',

            'guide': '<img src="img/ringfingers.jpg"/>' +
                     '<p>' +
                     'Use the left ring finger to type 2 and the right ' +
                     'one to type 9.' +
                     '</p>',

            'subunits': {
                // Alt: Unit 19 - Grip
                'Grip':
                's2s2 l9l9 s2s2 l9l9 s2s2 l9l9; ' +
                '2s2s 9l9l 2s2s 9l9l 2s2s 9l9l; ' +
                'l2l2 s9s9 l2l2 s9s9 l2l2 s9s9; ' +
                '2l2l 9s9s 2l2l 9s9s 2l2l 9s9s; ' +
                's2r9 l9u2 s2r9 l9u2 s2r9 l9u2; ' +
                'asss2 ;lll9 asssr2 ;lllu9 asss2r ;lll9u ' +
                'a2r9 92u9 9929 92l2 229u2 2r92 29rl9 s2929l a2s9 ' +
                'q2ks9 s2l9n s292o w29l2 o92l2 m2l92 a9229 229a 9299',

                // Alt: Unit 19 - Words
                'Words':
                '29 days, 299 lions, 292 buses, 267 numbers, 79 years, ' +
                '72 goals, 49 names, 82 bytes, 59 tables, 89 tables, ' +
                '25 cars, 297 sets, 269 mails, 629 books, 295 diaries',

                // Alt: Unit 19 - Control
                'Control':
                '2 24 249 2499 24992 249925 9 92 928 9287 92879 928792 ' +
                '9 97 976 9762 97622 976229 2 29 299 2992 29929 299292',

                // Alt: Unit 19 - Sentences
                'Sentences':
                "29 is a prime number but 92 isn't. 23 divides 92. " +
                '9 does not divide 92. 992 is 3 more than 989.',

                // Alt: Unit 19 - Test
                'Test':
                '24 29 265 79 29 99 52 89 72 59 2589 2479 9974 7929 7927; ' +
                '29 days, 629 books, 89 tables, 82 bytes, 297 sets; ' +
                '23 divides 92. 9 does not divide 92. 992 is 3 more than 989.'
            }
        },

        // Alt: Unit 20
        {
            'title': '10',

            'guide': '<img src="img/littlefingers.jpg"/>' +
                     '<p>' +
                     'Use the left little finger to type 1 and the right ' +
                     'one to type 0.' +
                     '</p>',

            'subunits': {
                // Alt: Unit 20 - Grip
                'Grip':
                'a1a1 q0q0 a1a1 q0q0 a1a1 q0q0; ' +
                '1a1a 0q0q 1a1a 0q0q 1a1a 0q0q; ' +
                'q1q1 a0a0 q1q1 a0a0 q1q1 a0a0; ' +
                '1q1q 0a0a 1q1q 0a0a 1q1q 0a0a; ' +
                'a1z0 p0q1 a1p0 p0u1 a1z0 q0p1; ' +
                'aaaa1 ;qqq0 aaaar1 ;p1qu0 a0ap1r ;1pq0u ' +
                'a1p0 01z0 0010 01q1 110u1 1r01 10rq0 a1010q a1a0 ' +
                'q1ka0 a1q0n a101o j10q1 o01q1 m1q01 a0110 110a 0100',

                // Alt: Unit 20 - Words
                'Words':
                '100 days, 101 tricks, 10 weeks, 11 books, 1001 notes, ' +
                '101 points, 130 trials, 80 tosses, 190 attempts, 21 pins, ' +
                '14 stories, 511 passengers, 100 bottles, 811 buildings',

                // Alt: Unit 20 - Control
                'Control':
                '1 10 101 1018 10180 101800 0 07 071 0719 07190 071900 ' +
                '0 04 041 0415 04158 041581 1 18 180 1801 18011 180110',

                // Alt: Unit 20 - Sentences
                'Sentences':
                'There are 12 months and 52 weeks in a year. Square of 101 ' +
                'is 10201. 11 and 101 are prime numbers. 11001001 is a ' +
                'multiple of 11.',

                // Alt: Unit 20 - Test
                'Test':
                '10 01 50 11 00 0 101 130 80 190 01 14 511 100 811 917; ' +
                '100 days, 101 tricks, 80 tosses, 190 attempts, ' +
                '1001 notes; Square of 101 is 10201. ' +
                '11 and 101 are prime numbers. ' +
                '11001001 is a multiple of 11.'
            }
        },
    ]
}
