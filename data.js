const wordData = [
  {
    word: "Appreciate",
    meaning: "感謝する、正しく評価する",
    etymology: "ap (〜へ) + preci (価値) + ate (動詞にする) = 価値を評価する",
    mnemonic: "アプリ教えてくれて感謝する",
    image: "https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Absolutely",
    meaning: "絶対に、完全に",
    etymology: "ab (離れて) + solv (解き放つ) + ute (状態) + ly = 完全に自由な",
    mnemonic: "アブ、そりゃルーツは完全に虫だ",
    image: "https://images.unsplash.com/photo-1494178270175-e96de2971df9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Eventually",
    meaning: "最終的には、結局",
    etymology: "e (外へ) + vent (来る) + ual (形容詞) + ly = 最終的に現れる",
    mnemonic: "イベント、ありで最終的には決まり",
    image: "https://images.unsplash.com/photo-1506784881475-0e408bbca84e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Awesome",
    meaning: "素晴らしい、最高の",
    etymology: "awe (畏れ、畏敬) + some (〜をもたらす) = 畏敬の念を抱かせるほどすごい",
    mnemonic: "王様、素晴らしい！",
    image: "https://images.unsplash.com/photo-1533134486753-c833f0ed4866?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Literally",
    meaning: "文字通りに、マジで",
    etymology: "liter (文字) + al (形容詞) + ly (副詞) = 文字の通りに",
    mnemonic: "リテラシーある人は文字通り受け取る",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead2708?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Recognize",
    meaning: "認識する、見覚えがある",
    etymology: "re (再び) + cogn (知る) + ize (動詞にする) = 前に知ったことを再び知る",
    mnemonic: "猫がいずこにいるか認識する",
    image: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Significant",
    meaning: "重要な、意義深い",
    etymology: "sign (しるし) + fic (作る) + ant (形容詞) = しるしをつけるほど重要な",
    mnemonic: "シグナル、カント（学者）にとって重要",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Figure out",
    meaning: "理解する、解決する",
    etymology: "figure (形、数字) + out (外へ) = 形を外に出して明らかにする",
    mnemonic: "フィギュア、アウトレットでどう買うか理解する",
    image: "https://images.unsplash.com/photo-1503694978374-8a2fb5a0b0b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Determine",
    meaning: "決定する",
    etymology: "de (完全に) + termin (限界、終わらせる) = 完全に区切りをつける",
    mnemonic: "出た！皆で決定する",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Essential",
    meaning: "不可欠な、本質的な",
    etymology: "esse (存在する) + ent (状態) + ial = 存在そのものに関わる",
    mnemonic: "エッセイ、知ることは不可欠",
    image: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Exactly",
    meaning: "その通り！、まさに！",
    etymology: "ex (外へ) + act (行動) + ly = ぴったり外に出る（思考と一致する）",
    mnemonic: "エグザイルのダンス、ぴったり息が合ってその通り！",
    image: "https://images.unsplash.com/photo-1543269865-cbf427effbad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Definitely",
    meaning: "絶対にそう！、もちろんです",
    etymology: "de (完全に) + fin (限界・境界) + ite + ly = 限界までハッキリと",
    mnemonic: "出た！フィニッシュライン、絶対に越えよう",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Totally",
    meaning: "完全に同意！、超わかる",
    etymology: "total (全体の) + ly = 全体的に・完全に",
    mnemonic: "トータルでおいくら？完全に予算内です同意！",
    image: "https://images.unsplash.com/photo-1573497620053-ea5300f94f21?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Gotcha",
    meaning: "わかった！、なるほどね",
    etymology: "got (得た) + you (あなたを) = 「I got you」の略。あなたの意図を掴んだ",
    mnemonic: "ガチャ！っと扉が開いて、完全に理解した",
    image: "https://images.unsplash.com/photo-1513128034602-7814ccaddd4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Indeed",
    meaning: "確かに、いかにも",
    etymology: "in (〜の中で) + deed (行い・事実) = 事実として",
    mnemonic: "インドでいい度胸だ、確かにそうだ",
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Makes sense",
    meaning: "なるほど、理にかなってる",
    etymology: "make (作る) + sense (感覚、意味) = 意味を成す",
    mnemonic: "負け戦（めいくせんす）、理由を聞いてなるほどね",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Fair enough",
    meaning: "なるほどね、一理ある（君が正しい）",
    etymology: "fair (妥当な) + enough (十分に) = 十分妥当だね",
    mnemonic: "フェアな（公平な）意見だね、なるほど",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Seriously?",
    meaning: "マジで！？、本気で！？",
    etymology: "serious (深刻な、マジメな) + ly = マジメに",
    mnemonic: "尻、明日（しりあす）筋肉痛？マジで！？",
    image: "https://images.unsplash.com/photo-1501139083538-0139583c060f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "I know right",
    meaning: "だよね！？、わかるー！",
    etymology: "I know (知ってる) + right? (でしょ？) = 私もそう思ってた！",
    mnemonic: "愛の（あいのう）ライト、だよね！と共感する",
    image: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "No way",
    meaning: "まさか！、ウソでしょ！",
    etymology: "no (無い) + way (道、方法) = そんな道（こと）はあり得ない",
    mnemonic: "脳（No）が揺れる（Way）ほど、まさか！",
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Catch up",
    meaning: "追いつく、近況を報告し合う",
    etymology: "catch (捕まえる) + up (完全に) = （時間的な）遅れを取り戻して完全に掴む",
    mnemonic: "ケチャップ（catch up）の消費量で遅れを取り戻す",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Show up",
    meaning: "姿を現す、やって来る",
    etymology: "show (見せる) + up (上に・現れて) = 姿を見せて現れる",
    mnemonic: "ショー（show）がアップ（up）してとうとう姿を現す",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Come up with",
    meaning: "（アイデアなど）を思いつく",
    etymology: "come up (上がってくる) + with (〜を伴って) = アイデアを伴って現れる",
    mnemonic: "神（Come）、アップ（up）でウィズ（with）スゴいアイデア思いつく",
    image: "https://images.unsplash.com/photo-1453928582365-b6ad33cbcf64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Look forward to",
    meaning: "〜を楽しみに待つ",
    etymology: "look (見る) + forward (前を) + to (〜へ向かって) = 未来を向いて待ち望む",
    mnemonic: "ルック（Look）前（forward）にして、楽しみで首が長くなる",
    image: "https://images.unsplash.com/photo-1499591934245-40b55745b905?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Hang out",
    meaning: "ぶらぶら過ごす、遊ぶ",
    etymology: "hang (ぶらさがる) + out (外で) = 気楽に外で暇をつぶす",
    mnemonic: "半額（Hang）アウトレット（out）でぶらぶら遊ぶ",
    image: "https://images.unsplash.com/photo-1533227260828-531695221113?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Turn out",
    meaning: "結果的に〜になる、判明する",
    etymology: "turn (ひっくり返る) + out (外へ) = 裏返って外に出てくる→結果が出る",
    mnemonic: "ターン（Turn）アウト（out）！結果的にこうなった！",
    image: "https://images.unsplash.com/photo-1456406644174-8ddd4cd52a06?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "End up",
    meaning: "結局〜になる",
    etymology: "end (終わる) + up (完全に) = 最終的にその状態に完全に行き着く",
    mnemonic: "エンド（End）アップ（up）、結局こうなる運命だった",
    image: "https://images.unsplash.com/photo-1497215842964-222b430dc094?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Pick up",
    meaning: "拾う、迎えに行く、習得する",
    etymology: "pick (つまむ) + up (上に) = 上につまみ上げる→迎えにいく、覚える",
    mnemonic: "ピノック（Pick）アップ（up）して！単語を拾ってすぐ覚える",
    image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Get along",
    meaning: "仲良くやる、うまくいく",
    etymology: "get (状態になる) + along (沿って) = 同じ道に沿って進む→仲良くする",
    mnemonic: "ゲート（Get）でアローン（along・一人）にならず仲良くやる",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Bring up",
    meaning: "（話題を）持ち出す、育てる",
    etymology: "bring (持ってくる) + up (上に) = 話題などを上に引き上げる",
    mnemonic: "ブリング（Bring）アップ（up）！隠していた話題をついに持ち出す",
    image: "https://images.unsplash.com/photo-1506869640319-baa1a29fd15e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Actually",
    meaning: "実は、っていうか",
    etymology: "actual (実際の) + ly (副詞) = （予想や建前ではなく）実際のところ",
    mnemonic: "悪事（Actu）あり！実はっていうか、本当の話だ",
    image: "https://images.unsplash.com/photo-1577563908411-50cb98976afe?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Basically",
    meaning: "要するに、基本的に",
    etymology: "base (基礎・土台) + ic (形容詞) + al + ly = 基礎・土台のレベルで要約すると",
    mnemonic: "米（べい）、敷くの？要するに寿司を作りたいんだね",
    image: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Anyway",
    meaning: "とにかく、それはそうと",
    etymology: "any (どんな) + way (道、方法) = どの道（方法）を選んだとしても（話を変える）",
    mnemonic: "兄上（あにうえ）！とにかく、それはそうと話を変えよう",
    image: "https://images.unsplash.com/photo-1541819662092-238b15dcbff4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Frankly",
    meaning: "ぶっちゃけ、率直に言って",
    etymology: "frank (率直な、隠し立てしない) + ly = 隠し立てせずに言うと",
    mnemonic: "フランクフルトを食いながら、ぶっちゃけ話をする",
    image: "https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "By the way",
    meaning: "ところで、ちなみに",
    etymology: "by (そばに) + the way (本道) = 本題の道から少し横にそれて",
    mnemonic: "倍（By）座（the）ウェイブ（Way）、ところで波乗りの話なんだけど",
    image: "https://images.unsplash.com/photo-1490212781483-e18e95c1aeab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Speaking of which",
    meaning: "そういえば、その話で思い出したけど",
    etymology: "speak (話す) + of (〜について) + which (今していた話) = 今の話から発展させて言うと",
    mnemonic: "スピーカーの（Speaking of）位置（which）、そういえば直しておいて",
    image: "https://images.unsplash.com/photo-1516280440502-861036f0ccb8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "On the other hand",
    meaning: "その一方で、逆に",
    etymology: "on the other hand (もう一方の手には) = 対比される別の側面を見せるとき",
    mnemonic: "恩（On）座（the）朝（other）半分（hand）、その一方で夜半分の恩もある",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "To be honest",
    meaning: "正直に言うと、ぶっちゃけると",
    etymology: "to be (〜になるために) + honest (正直な) = あなたに対して正直な状態でいると",
    mnemonic: "飛び跳ね（To be hone）スト？正直に言うと、それは疲れる",
    image: "https://images.unsplash.com/photo-1515378960530-7c0da6229b92?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "As a matter of fact",
    meaning: "実を言うと、実際のところ",
    etymology: "as (〜として) + a matter of (〜の事柄) + fact (事実) = 事実の事柄として",
    mnemonic: "朝（As a）また（matter）オム（of）ファクト（Fact）、実を言うと毎日オムレツの事実",
    image: "https://images.unsplash.com/photo-1506482782806-3d231ad2b724?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "At the end of the day",
    meaning: "最終的には、結局のところ",
    etymology: "at the end of the day (一日の終わりに) = 全てが終わって振り返ってみると",
    mnemonic: "アッと（At）ジエンド（the end）、結局はでっかい（day）1日だった",
    image: "https://images.unsplash.com/photo-1472806426350-603610d85659?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Overwhelmed",
    meaning: "いっぱいいっぱいで、圧倒されて",
    etymology: "over (越えて) + whelm (飲み込む) = 波などが頭の上を越えて飲み込む状態（キャパオーバー）",
    mnemonic: "オーバー（Over）ウェル（whelm）ダンに焼かれて、いっぱいいっぱいで焦げる",
    image: "https://images.unsplash.com/photo-1506505701-0819777174db?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Exhausted",
    meaning: "クタクタに疲れて",
    etymology: "ex (外に) + haust (水を汲む) = （体内のエネルギーを）完全に外に汲み出されて空っぽになった",
    mnemonic: "行く（Ex）像、すで（haust）に疲れ果ててクタクタだ",
    image: "https://images.unsplash.com/photo-1510344464525-45a767e725ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Thrilled",
    meaning: "ワクワクして、超うれしくて",
    etymology: "thrill (ゾクゾクさせる) = (嬉しさや興奮で)体が震えるほど嬉しい",
    mnemonic: "スリル（Thrill）満点で、超ワクワクする！",
    image: "https://images.unsplash.com/photo-1522026527552-09bbcf50b106?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Devastated",
    meaning: "打ちのめされて、ひどく落ち込んで",
    etymology: "de (完全に) + vast (何もない、空虚) + ate = 完全に空っぽ（廃墟）にされた（大泣きするほどのショック）",
    mnemonic: "デバ（Deva）フかかったステータス（stated）、完全に打ちのめされた",
    image: "https://images.unsplash.com/photo-1498622205843-3b0fac1dbec5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Frustrated",
    meaning: "イライラして、もどかしい",
    etymology: "frustra (無駄・失敗) + ate (にする) = 努力が無駄になってイライラする",
    mnemonic: "フラス（Frus）コ取れ（trate）ず、もどかしくてイライラする",
    image: "https://images.unsplash.com/photo-1517400508447-f8dd518b86db?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Stuffed",
    meaning: "お腹いっぱいで",
    etymology: "stuff (詰め込む) + ed = （胃の中に）食べ物をギュウギュウに詰め込まれた",
    mnemonic: "スタッフ（Stuff）のまかない、食べすぎてお腹いっぱいで動けない",
    image: "https://images.unsplash.com/photo-1512152272829-e3139592d56f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Starving",
    meaning: "お腹がペコペコで、餓死しそうで",
    etymology: "starve (飢え死にする) + ing = もはや餓死しそうなほどお腹が減っている",
    mnemonic: "スター（Star）がビン（ving）詰めの食卓で、お腹がペコペコだ",
    image: "https://images.unsplash.com/photo-1464454709131-ffd692591ee5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Relieved",
    meaning: "ホッとして、安心した",
    etymology: "re (再び) + lieve (軽くする) = 重荷が外れて（プレッシャーから解放されて）再び軽くなった",
    mnemonic: "リリーフ（Relief）投手が抑えて、ファンはホッと一安心",
    image: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Annoyed",
    meaning: "ムカついて、うっとうしい",
    etymology: "an (〜へ) + noyer (嫌悪感を与える) = 嫌な気分にさせられた状態",
    mnemonic: "あの（An）野（noy）郎！うっとうしくてムカつく！",
    image: "https://images.unsplash.com/photo-1513259972584-c5a47afb5e73?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Terrified",
    meaning: "ものすごく怖がって、怯えて",
    etymology: "terror (恐怖) + ify (〜にする) = 恐怖に覆われた状態（scaredよりずっと強い）",
    mnemonic: "テリ（Terri）ヤキが焦げてファイヤー（fied）！火事がものすごく怖い！",
    image: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "No-brainer",
    meaning: "考えるまでもない事、楽勝",
    etymology: "no (無い) + brain (脳) + er (もの) = 脳（思考力）を使う必要すらない簡単なこと",
    mnemonic: "脳（No）がぶれーなー（brainer）！考えるまでもなく即答だ",
    image: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Rip-off",
    meaning: "ぼったくり",
    etymology: "rip (引き裂く) + off (離れて) = （財布のお金を）ひったくるように無理やり奪うこと",
    mnemonic: "リップ（Rip）がオフ（off）れるほど高い！これ絶対ぼったくりだ",
    image: "https://images.unsplash.com/photo-1580519542036-ed47ec330281?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Chill out",
    meaning: "くつろぐ、落ち着く、遊ぶ",
    etymology: "chill (冷やす) + out (完全に) = 熱くなった心や熱を完全に冷ましてリラックスする",
    mnemonic: "散る（Chill）桜を見て、アウト（out）ドアでくつろぐ",
    image: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Ghost",
    meaning: "急に音信不通になる、無視する",
    etymology: "ghost (幽霊) = まるで幽霊のように突然姿を消して連絡が取れなくなること",
    mnemonic: "強引にスト（Ghost）ライクされて、突然音信不通になる",
    image: "https://images.unsplash.com/photo-1485628390555-1a7bd503f9fe?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Spill the tea",
    meaning: "噂話を暴露する、内緒話をする",
    etymology: "spill (こぼす) + the tea (お茶: TruthのTから) = 熱いお茶（最新の噂話や真実）をこぼす",
    mnemonic: "すっぴん（Spill）のT（the tea）シャツ姿で、こっそり噂話を暴露する",
    image: "https://images.unsplash.com/photo-1576092768241-dec231059fba?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Epic",
    meaning: "最高、超やばい、伝説級の",
    etymology: "epic (叙事詩) = 英雄が登場する長い詩のように壮大で伝説的なこと",
    mnemonic: "えっ、ピクッ（Epic）と動いた！この伝説級の作品、ホンマ最高！",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Bummer",
    meaning: "残念なこと、がっかり",
    etymology: "bum (怠け者、嫌な気分にさせる人) + er = がっかりさせる出来事",
    mnemonic: "バァ（Bu）っとマー（mmer）マレードこぼして、超がっかり",
    image: "https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Catchy",
    meaning: "覚えやすい、耳に残る",
    etymology: "catch (捕まえる) + y (形容詞) = （人の心や耳を）パッと捕まえるような",
    mnemonic: "カッチ（Catchy）カチに凍るほど、耳に残って覚えやすいメロディ",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Cheesy",
    meaning: "安っぽい、くさいセリフ",
    etymology: "cheese (チーズ) + y (形容詞) = チーズのようにクセが強くてくどい、安っぽい",
    mnemonic: "チーズ（Cheesy）たっぷりの、クサくて安っぽいロマンチックなセリフ",
    image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Low-key",
    meaning: "控えめに、密かに、実は",
    etymology: "low (低い) + key (音階、調子) = 音楽のキーが低く抑えられているように、目立たず控えめに",
    mnemonic: "牢（Low）の鍵（key）を、密かに控えめに開ける！実は脱走計画だ",
    image: "https://images.unsplash.com/photo-1504257432389-523431e1126f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Reach out",
    meaning: "（気軽に）連絡を取る、差し伸べる",
    etymology: "reach (手などを伸ばす) + out (外へ) = 手を差し伸べるように、少し離れた人に連絡を取る",
    mnemonic: "リーチ（Reach）アウトされて、ピンチの時に気軽に助けを求める",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Sync up",
    meaning: "情報共有する、すり合わせる",
    etymology: "synchronize (同期する) の略 + up (完全に) = チーム内の認識やスケジュールを完全に一致（同期）させる",
    mnemonic: "真空（Sync）パックでピッタリ、メンバーの意見をすり合わせる",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Bandwidth",
    meaning: "（人や時間の）余裕、対応能力",
    etymology: "band (帯域) + width (広さ) = 本来は通信帯域幅だが、転じて「人間が処理できる余裕・キャパシティ」",
    mnemonic: "バンドウ（Band）さんの家のイス（width）、これ以上作業を受ける「余裕・キャパ」が一切ない",
    image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Loop in",
    meaning: "情報共有（CC）の輪に入れる",
    etymology: "loop (輪っか) + in (〜の中へ) = 輪（情報の共有ネットワークやメールのCC）の中に入れる",
    mnemonic: "ルーペ（Loop）で引（in）き寄せ、彼も情報共有の輪に入れる",
    image: "https://images.unsplash.com/photo-1560264280-88b68371db39?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Touch base",
    meaning: "連絡を取り合う、状況を確認する",
    etymology: "touch (触れる) + base (野球のベース) = ランナーがベースを踏むように、軽く状況確認の連絡をすること",
    mnemonic: "タッチ、ベースで（Touch base）すれ違いざまに状況を確認し合う",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Ping",
    meaning: "（チャット等で）軽く連絡を入れる",
    etymology: "Ping (ネットワーク接続確認の信号音「ピン」) = 「ピン」と鳴らすようにSlackなどで軽く連絡を入れる",
    mnemonic: "ピンク（Ping）の電話（チャット）で、相手に軽く連絡する",
    image: "https://images.unsplash.com/photo-1522881451475-7b551fa9f122?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Wrap up",
    meaning: "（会議や仕事を）まとめる、終える",
    etymology: "wrap (包む) + up (完全に) = （散らかった）荷物を完全に包み込んできれいに片付ける・終える",
    mnemonic: "ラップ（Wrap）でアップル（up）を包んで、一日の仕事を終える",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Brainstorm",
    meaning: "ブレインストーミングする、アイデアを出し合う",
    etymology: "brain (脳) + storm (嵐) = 会議などで、脳内に嵐を巻き起こすように大量のアイデアを出し合うこと",
    mnemonic: "無礼（Brai）なスト（storm）ライキで自由にアイデアを出し合う",
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Deliverable",
    meaning: "成果物、納品物",
    etymology: "deliver (配達・納品する) + able (〜できるもの) = 納品可能なもの（最終的に出せる成果）",
    mnemonic: "デリバリー（Deliver）するブル（able）ドッグ、立派な成果物だ",
    image: "https://images.unsplash.com/photo-1507925922837-326f46636260?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Action item",
    meaning: "次やること、決定事項",
    etymology: "action (行動する) + item (項目) = 会議後に誰かが行動（Action）を起こすべきタスク項目",
    mnemonic: "アクション（Action）俳優がアイテム（item）使って「次やること」へ！",
    image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Gonna",
    meaning: "〜するつもり（going to）",
    etymology: "going to の短縮形。't' が欠落して 'gonna'（ゴナ）に変化。「これから〜に向かう」",
    mnemonic: "５（ゴ）時（ナ）に帰る予定だ",
    image: "https://images.unsplash.com/photo-1506784365847-bbad939e9335?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Wanna",
    meaning: "〜したい（want to）",
    etymology: "want to の短縮形。２つの 't' が同化し 'wanna'（ワナ）に。「欲する行先」",
    mnemonic: "罠（Wanna）を仕掛けて獲物を取りたい",
    image: "https://images.unsplash.com/photo-1494178270175-e96de2971df9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Gotta",
    meaning: "〜しなきゃいけない（got to / have got to）",
    etymology: "got to の短縮形。't' がラ行化（フラップT）して 'gotta'（ガラ/ガタ）に。",
    mnemonic: "ガラクタ（Gotta）は全部捨てなきゃいけない",
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Lemme",
    meaning: "私に〜させて（let me）",
    etymology: "let me の短縮形。't' が欠落し 'm' に同化して 'lemme'（レミ）に変化。",
    mnemonic: "冷眠（Lemme）機に入って、少し寝かせてくれ",
    image: "https://images.unsplash.com/photo-1511882150382-421056c89033?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Gimme",
    meaning: "私にちょうだい（give me）",
    etymology: "give me の短縮形。'v' が脱落し 'm' に同化して 'gimme'（ギミ）に変化。",
    mnemonic: "ギミ（Gimme）ックじゃなく本物をちょうだい",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Dunno",
    meaning: "知らない、分からない（don't know）",
    etymology: "don't know の短縮形。't' と 'k' が発音されず 'dunno'（ダノー/ダナ）に。",
    mnemonic: "ダ道（Dunno）への行き方なんて全く知らない",
    image: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Whatcha",
    meaning: "何してるの？何〜（What are you / What do you）",
    etymology: "What are you 't' と 'y' が同化し「チャ」の音に変化（ワッチャ）。",
    mnemonic: "わ！お茶（Whatcha）こぼして何してるの！？",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Kinda",
    meaning: "ちょっと、なんか〜みたいな（kind of）",
    etymology: "kind of の短縮形。'of' が曖昧な音になり連結して 'kinda'（カインダ）に。",
    mnemonic: "階段（Kinda）登るの、ちょっぴり疲れるね",
    image: "https://images.unsplash.com/photo-1554629947-334ff61d85dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Outta",
    meaning: "〜から外へ、ここを出る（out of）",
    etymology: "out of の短縮形。'f' が消え 't' がラ行化し 'outta'（アウタ/アウラ）に。",
    mnemonic: "会うた（Outta）びに、時間がなくなってここを出る",
    image: "https://images.unsplash.com/photo-1464454709131-ffd692591ee5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "A lotta",
    meaning: "たくさんの〜（a lot of）",
    etymology: "a lot of の短縮形。't' がラ行化し 'f' が消え 'a lotta'（アロッタ/アロラ）に。",
    mnemonic: "アロッタ（A lotta）！お宝がザクザク、本当にたくさんだ",
    image: "https://images.unsplash.com/photo-1513259972584-c5a47afb5e73?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Make up",
    meaning: "仲直りする、でっちあげる、化粧する",
    etymology: "make (作る) + up (完全に) = 壊れた関係や無い話を、ゼロから完全に作り上げる",
    mnemonic: "めいく（Make）アップ（up）！化粧して仲直りする",
    image: "https://images.unsplash.com/photo-1544928147-79a2dbc1f389?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Go off",
    meaning: "（アラームが）鳴る、爆発する、急に怒る",
    etymology: "go (進む) + off (離れて) = 正常な静寂から突然外れて、急激に作動する・爆発する",
    mnemonic: "郷（Go）がオフ（off）の日に、突然アラームが鳴って爆発する",
    image: "https://images.unsplash.com/photo-1496664444929-8c75efb9546f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Put off",
    meaning: "（予定などを）延期する",
    etymology: "put (置く) + off (離れて) = 手元にある予定を、手から離して遠くの日付へ置き直す",
    mnemonic: "プッ（Put）と吹いてオフ（off）！会議の予定を延期して遠ざける",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Take off",
    meaning: "離陸する、服を脱ぐ、急に人気が出る",
    etymology: "take (取る) + off (離れて) = 地面や体から、ポンッと力が加わって勢いよく分離する",
    mnemonic: "帝国（Take off）の最新ジェット機が、勢いよく離陸する",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Set up",
    meaning: "準備する、設定する、企てる",
    etymology: "set (据える) + up (完全に) = 必要なものをすべて基盤の上に据え付けて、準備万端にする",
    mnemonic: "セット（Set）アップ（up）完了！あとはシステムのスイッチを押すだけ",
    image: "https://images.unsplash.com/photo-1558402529-d2638a7023e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Give in",
    meaning: "降参する、屈する",
    etymology: "give (与える) + in (中に) = 自分の持っている主導権や頑固な意見を、相手の枠の中にポイッと与える",
    mnemonic: "もうギブ（Give）アップしてイン（in）テリアに隠れ、完全に屈する",
    image: "https://images.unsplash.com/photo-1518536636730-1011942d5516?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Look up",
    meaning: "（辞書やネットで）調べる、上を向く",
    etymology: "look (目を向ける) + up (上に・完全に終わるまで) = 視線を対象に向け尽くして、情報を探り当てる",
    mnemonic: "ルック（Look）アップ（up）、顔を上げて辞書を引き調べる",
    image: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Run into",
    meaning: "偶然出会う、衝突する",
    etymology: "run (走る) + into (中へ) = ドカンと偶然、相手の領域（視界）につき進んで入ってしまう",
    mnemonic: "乱（Run）入と（into）同時に、まさかの知り合いに偶然出会う",
    image: "https://images.unsplash.com/photo-1529156069898-49953eb1b5ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Stand out",
    meaning: "目立つ、ずば抜けている",
    etymology: "stand (立つ) + out (外に) = 周りの集団の中に埋もれず、ポンと枠の外に抜け出して立っている",
    mnemonic: "スタンド（Stand）がアウト（out）側に飛び出して、めっちゃ目立つ",
    image: "https://images.unsplash.com/photo-1504221507732-5246c045949b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Turn down",
    meaning: "拒絶する、断る、（音量・温度を）下げる",
    etymology: "turn (回す) + down (下に) = ラジオのツマミを下に回すように、要求や音量を「下」へ押し下げる",
    mnemonic: "ターン（Turn）してダウン（down）！華麗にオファーを拒絶する",
    image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Will",
    meaning: "どうしても〜する、絶対に〜する",
    etymology: "名詞の「意志（will）」から派生。「ただの未来」ではなく、「100%の強い思いで必ず実現させる」という断固たる決意。",
    mnemonic: "ウィル（Will）スミス、どうしても賞を取るという強い意志！",
    image: "https://images.unsplash.com/photo-1510251197878-a2e6d2cb590c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Would",
    meaning: "（条件が合えば）〜するだろう、控えめな意志",
    etymology: "will の過去形。時間を過去にズラすことで「現実から距離」を置き、フワッとした仮定や遠慮を生む。",
    mnemonic: "うどん（Would）なら食べるだろうけど、そばは遠慮するよ",
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Can",
    meaning: "潜在的な可能性、〜しうる",
    etymology: "「能力」だけでなく、「そのポテンシャル（可能性）が常に内蔵されている状態」を表す。",
    mnemonic: "カン（Can）ガルーは、潜在的に強烈なキックをしうる動物だ",
    image: "https://images.unsplash.com/photo-1522069169874-c58ced4e0da0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Could",
    meaning: "ひょっとしたら〜できるかもしれない",
    etymology: "canの過去形で、現実から一歩引いた「ひょっとしたら（実現度は低いが）可能かも」という控えめなニュアンス。",
    mnemonic: "食うど（Could）！ひょっとしたら全部食べ切れるかもしれない",
    image: "https://images.unsplash.com/photo-1544148103-0773bf10d330?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "May",
    meaning: "〜かもしれない（50%）、〜してもよい（許可）",
    etymology: "「神や目上の権威」が上から見下ろして、「〜してもよかろう」「ひょっとすると〜かも」と判断するイメージ。",
    mnemonic: "メイ（May）ちゃんの言うことなら、ひょっとすると正しいかもしれない",
    image: "https://images.unsplash.com/photo-1502472584811-0a2f2feb8968?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Might",
    meaning: "万が一〜かもしれない（さらに低い可能性）",
    etymology: "mayの過去形。may(50%)よりも現実からさらに遠ざかり、「30%以下の非常に低い可能性」を示す。",
    mnemonic: "舞妓（Migh）と（t）、万が一お座敷で会えるかもしれない",
    image: "https://images.unsplash.com/photo-1534008897995-27a23e859048?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Must",
    meaning: "〜に違いない、絶対に〜だ",
    etymology: "「絶対に逃れられない、内側から湧き上がる強烈なプレッシャー・強迫観念」を表す言葉。",
    mnemonic: "マズ（Must）い！圧倒的な圧力で、絶対に逃げられないに違いない",
    image: "https://images.unsplash.com/photo-1505569128503-49aa2bfeb372?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Should",
    meaning: "〜するはずだ、〜するのが当然だ",
    etymology: "「常識や道徳的に考えて、当然そうなる流れだよね」という当たり前の期待感。",
    mnemonic: "シュッ（Shou）とした（ld）彼なら、当然来るはずだ",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Used to",
    meaning: "昔はよく〜したものだ（今は違う）",
    etymology: "過去の習慣（Use）だが、裏には「今はもう絶対にやっていない」という強い対比のニュアンスが隠れている。",
    mnemonic: "融通（Used to）が利かない彼も、昔は柔軟だったものだ（今は違う）",
    image: "https://images.unsplash.com/photo-1473186578172-c141e6798e15?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Had better",
    meaning: "〜しないとヤバい、マズいことになる",
    etymology: "「〜した方が良い（提案）」と勘違いされがちだが、実は「そうしないと悪いペナルティが起きる」という警告・脅迫。",
    mnemonic: "ハト、ベタベタ（Had better）触らないとヤバい！怒られるぞ",
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "him -> 'im",
    meaning: "彼に (例: Tell him -> テリム)",
    etymology: "代名詞の「h」は息を吐く音なので、日常会話のスピードが上がると真っ先に脱落し、母音だけが前の単語と同化して残る。",
    mnemonic: "テル（Tell）イム（'im）！あのアイム（'im）ソーリーな彼に言ってくれ！",
    image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "her -> 'er",
    meaning: "彼女に (例: Ask her -> アスカー)",
    etymology: "himと同様「h」の音が抜けて前の単語の語尾と完全にリンキングし、「アー」という余韻だけが残る。",
    mnemonic: "アス（Ask）カー（'er）？あすか（Ask'er）さんに、彼女の事を聞いてみて",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "them -> 'em",
    meaning: "それらを (例: Get them -> ゲデム)",
    etymology: "themの「th」は舌を噛んで発音するため面倒がられ、省略されて「em（エム/ム）」になる。",
    mnemonic: "ゲ（Get）デム（'em）！早く手の届くところにある、そのデニム（them）を取って",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "you -> ya",
    meaning: "あなた (例: See you -> シーヤ)",
    etymology: "「ユー」と口を丸めて発音するのをサボり、「ヤ」や「チュ」と曖昧な音（シュワー音）で軽く発音される。",
    mnemonic: "シー（See）ヤ（ya）！深夜（シーヤ）にまた君に会おう",
    image: "https://images.unsplash.com/photo-1485686531765-ba63b07845a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "and -> 'n'",
    meaning: "〜と (例: You and I -> ユーァナイ)",
    etymology: "「アンド」の a と d が消滅し、前後の単語を接着する「ン」という鼻音だけが残る。",
    mnemonic: "ユ（You）ァナイ（'n' I）！湯あない（You and I）温泉や銭湯なんて絶対にない",
    image: "https://images.unsplash.com/photo-1544144433-d50aff500b91?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "because -> 'coz",
    meaning: "なぜなら (例: Because I... -> コザイ)",
    etymology: "重要度の低い接頭辞「be」が省略され、「コズ」や「カズ」の1シラブルに圧縮される。",
    mnemonic: "コズ（'coz）！その理由は、私が小豆（コズ）が好きだからだよ",
    image: "https://images.unsplash.com/photo-1502920514313-52581002a659?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "about -> 'bout",
    meaning: "〜について (例: How about -> ハウバウト)",
    etymology: "はじめの弱い母音「a」が発音されず消滅し、前にある単語の音に直接「bout」がくっつく。",
    mnemonic: "ハウ（How）バウト（'bout）！？じゃあ次のプロレスのバウト（試合）についてはどう思う？",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "it -> 't",
    meaning: "それを (例: Get it -> ゲリッ)",
    etymology: "文末に来るitは「イット」の「ト」を最後まで鳴らさず、息を飲み込むように「ッ」で終わる（ストップT）。",
    mnemonic: "ゲッ（Get）リッ（it）！うっかりお腹を下して、それを出しきる",
    image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "of -> 'a",
    meaning: "〜の (例: A cup of tea -> アカパ・ティー)",
    etymology: "of の「v」が消え、さらに「o」が軽いアの音になって前後の名詞を繋ぐだけの音になる。",
    mnemonic: "カパ（cup of）ティー！カッパ（カパ）がゆっくりとお茶を飲んでいる",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "to -> d'",
    meaning: "〜へ (例: Go to bed -> ゴーダベット)",
    etymology: "tの音がダ行やラ行（フラップT）に変わり、「o」の音も曖昧になるため、ただの舌打ちのような音に消滅する。",
    mnemonic: "ゴー（Go）ダ（to）ベッド！強奪（ゴーダ）されたホテルルームのベッドへ向かう",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "In",
    meaning: "〜の中に（空間・内側）",
    etymology: "コアイメージ：箱や部屋など、立体的な空間や枠の中に「すっぽり入っている、完全に包まれている」状態。",
    mnemonic: "イン（In）コが鳥カゴの中の、すっぽり『内側』に入っている",
    image: "https://images.unsplash.com/photo-1543329240-a11540fe387e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "On",
    meaning: "〜の上に（面・接触）",
    etymology: "コアイメージ：「上に乗る」のではなく、壁や天井に対してでも「ピタッと表面に接着・接触している」状態。",
    mnemonic: "オン（On）ボロの車が、壁にピタッと『接触』して止まっている",
    image: "https://images.unsplash.com/photo-1521747116042-5a810fda9664?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "At",
    meaning: "〜で、〜に（点・ポイント）",
    etymology: "コアイメージ：広がりを持たず、地図の上でたった一つの『点（ポイント）』をピシッと指差している状態。",
    mnemonic: "アッ（At）！と驚くほどピンポイントな『点』を指差す",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "For",
    meaning: "〜へ向かって（方向・目的）",
    etymology: "コアイメージ：目標に向かって一直線にエネルギーや気持ちが流れていく様。（そこにまだ到達はしていない）",
    mnemonic: "フォ（For）ークを投げて、狙った『目的』に向かって一直線",
    image: "https://images.unsplash.com/photo-1502014822147-1aedfb0676e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "To",
    meaning: "〜へ、〜に（到達点・矢印）",
    etymology: "コアイメージ：Forがただの「方向」なのに対し、Toは「必ずその到達点（ゴール）に矢印が届いて触れる」までを含む。",
    mnemonic: "父（To）の元へ、距離を越えて無事に『到達』する",
    image: "https://images.unsplash.com/photo-1512429665809-a1c68e147b2c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "With",
    meaning: "〜と一緒に、〜を持って（同伴）",
    etymology: "コアイメージ：２つのものが「つながって、同じ空間内で行動を共にしている」状態。道具を使用する時もこの感覚。",
    mnemonic: "ウィ（Wi）ルスをズ（th）っと持ったまま『一緒に』行動する",
    image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Of",
    meaning: "〜の（所属・属性・分離）",
    etymology: "コアイメージ：「A of B」は「Bという全体の中」からAがちぎれて飛び出してきた感覚。絶対に切り離せない本質的なくっつき。",
    mnemonic: "オフ（Of）ザケが過ぎる彼らの『一部』に自分もなる",
    image: "https://images.unsplash.com/photo-1499557354967-2b2d8910bcca?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Over",
    meaning: "〜を越えて、〜の上に（弧を描く）",
    etymology: "コアイメージ：何かの上をアーチ（弧）を描きながらポンッと飛び越える、または上からすっぽり覆い尽くしている状態。",
    mnemonic: "オーバー（Over）なアクションで、柵をポンと『飛び越える』",
    image: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Under",
    meaning: "〜の下に（隠れた状態・影響下）",
    etymology: "コアイメージ：上にある何かにスッポリと覆われて、上からは見えない真下の状態。転じて「支配下や影響下」にもなる。",
    mnemonic: "アンダー（Under）着を、服の『下』にスッポリ隠す",
    image: "https://images.unsplash.com/photo-1476304884326-cd2c88572c5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Off",
    meaning: "〜から離れて、外れて（分離）",
    etymology: "コアイメージ：On（ピタッと接触）の完全な逆。張り付いていた面からポロッと剥がれ落ちて急速に離れていく「分離」。",
    mnemonic: "オフ（Off）の日には、仕事から完全に『離れる』",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Get",
    meaning: "状態に到達する、手に入れる",
    etymology: "コアイメージ：「無い状態」から動き出して、ポンッと自分の領域内に結果を引き込み「持っている状態」へ到達する。",
    mnemonic: "ゲッ（Get）トだぜ！動いてボールを投げ、自分の手の中に収める",
    image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Have",
    meaning: "空間内に存在させている",
    etymology: "コアイメージ：「所有する」ではなく、物理的・心理的な自分のパーソナルスペースの中に「フワッと存在させている」状態。",
    mnemonic: "ハブ（Have）とマングースを、同じ空間に『存在させる』",
    image: "https://images.unsplash.com/photo-1534950947221-dc2346c726a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Make",
    meaning: "力を加えて別の状態に変える",
    etymology: "コアイメージ：「一から作る」だけでなく、物理的または心理的にギュッと圧力をかけて、対象を「全く別の状態へと押し込む」。",
    mnemonic: "メイク（Make）アップして、圧力をかけて顔を『作り変える』",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Take",
    meaning: "自らの意志で選び取る",
    etymology: "コアイメージ：getのように向こうから来るのを受け取るのではなく、「無数にある選択肢の中から自ら手を伸ばして掴み取る」。",
    mnemonic: "帝国（Take）の領土を、自らの意志で『奪い取る』",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Do",
    meaning: "行動を完結させる・やり切る",
    etymology: "コアイメージ：「単に行う」のではなく、頭の中で描いた行動を、１から１０に至るまで自力で「実際にやり切る・片付ける」。",
    mnemonic: "どゥ（Do）うにかして、この仕事を最後まで『やり切る』",
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Go",
    meaning: "中心から離れていく",
    etymology: "コアイメージ：「行く」ではなく「現在の視点や場所から、未体験の別の場所へ向かってフワッと離脱していく」イメージ。",
    mnemonic: "郷（Go）ひろみが、視界から遠くへ『離れていく』",
    image: "https://images.unsplash.com/photo-1476900543704-4312b78632f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Come",
    meaning: "中心（視点）へ近づいてくる",
    etymology: "コアイメージ：「来る」だけでなく、自分や会話相手がいる「本来あるべき視点の場所（中心）」へ向かって近づいてくるイメージ。",
    mnemonic: "カム（Come）カムエブリバディ、みんなこっちへ『近づいておいで』",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "See",
    meaning: "自然に視界に入ってくる",
    etymology: "コアイメージ：「目を開けていれば、向こうから勝手に映像が飛んできて自然と自分の目の中に入ってくる、だから受動的に気づく」。",
    mnemonic: "シィー（See）！静かにしていると、綺麗な鳥が自然と『視界に入ってくる』",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Look",
    meaning: "自ら視線を向ける",
    etymology: "コアイメージ：Seeの真逆。自分の目からレーザービームのように、特定の対象へ「自ら意識的に視線をピシッと当てる」。",
    mnemonic: "ルック（Look）ルックこんにちは！自らカメラへ『視線を向ける』",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Turn",
    meaning: "くるっと回転して状態が変化する",
    etymology: "コアイメージ：パタッとひっくり返ったり、くるりと向きを変えたりすることによって「全く別の状態や方向へ転換する」。",
    mnemonic: "ターン（Turn）！華麗に回転して、全く別の表情へと『変化する』",
    image: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },

  // --- 人・人間関係 ---
  {
    word: "Buddy",
    meaning: "親友・相棒（friendよりくだけた呼び方）",
    etymology: "「brother（兄弟）」の南部方言なまりが変化して生まれた語",
    mnemonic: "バディ（Buddy）システムといえば、常に相棒と行動を共にすること",
    image: "https://images.unsplash.com/photo-1529156069898-49953eb1b5ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Folks",
    meaning: "家族・両親（my folks = うちの親）",
    etymology: "folk（民族・仲間）の複数形。「自分の民族」= 最も身近な家族",
    mnemonic: "フォーク（fork）を並べて家族みんなで食卓を囲む",
    image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Roommate",
    meaning: "同居人、ルームメイト",
    etymology: "room（部屋）+ mate（仲間）の合成語。同じ空間を共有する仲間",
    mnemonic: "同じルーム（room）でメイト（mate）として暮らす人",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Neighbor",
    meaning: "隣人・近所の人",
    etymology: "neigh（近く）+ bor（住人）= 近くに住む人",
    mnemonic: "ネイバー（Neighbor）フッド＝近所。近所に住む人がネイバー",
    image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Coworker",
    meaning: "同僚（一緒に働く人）",
    etymology: "co（共に）+ worker（働く人）= 共に働く人。colleagueより口語的",
    mnemonic: "コ（co）ラボしながら働くワーカー（worker）＝同僚",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Crush",
    meaning: "片思いの相手・好きな人",
    etymology: "crush（押しつぶす）= 胸が押しつぶされるほどドキドキする相手",
    mnemonic: "クラッシュ（Crush）！胸がつぶれるほど好きな人",
    image: "https://images.unsplash.com/photo-1474552226712-ac0f0961a954?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Ex",
    meaning: "元カレ・元カノ（ex-boyfriend / ex-girlfriendの略）",
    etymology: "ラテン語 ex＝「前の・かつての」。ex-president（前大統領）と同じ用法",
    mnemonic: "バツ（×）印＝Ex。もう終わった関係にはバツがつく",
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Couple",
    meaning: "①カップル・夫婦 ②2〜3個（a couple of days＝2、3日）",
    etymology: "ラテン語 copula（結ぶ紐）= 二つを繋ぎ合わせたもの",
    mnemonic: "カップル（Couple）はカップ（cup）を二つ並べた二人組",
    image: "https://images.unsplash.com/photo-1494774157365-9e04c6720e47?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Stranger",
    meaning: "見知らぬ人・他人",
    etymology: "strange（外来の・異質な）+ er = 自分の世界の外から来た人",
    mnemonic: "「ストレンジャー・シングス」= 見知らぬ不思議な世界から来た人",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Date",
    meaning: "①デート ②連れ・デート相手（my date＝一緒に来た人）",
    etymology: "中世フランス語 date＝日付。「約束した日」→「会う約束」→「デート」へと意味が拡張",
    mnemonic: "日付（date）を決めて会う約束をするのがデート",
    image: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },

  // --- あいさつ・別れ ---
  {
    word: "What's up?",
    meaning: "調子どう？最近どう？（挨拶として使う）",
    etymology: "what（何が）+ is + up（起きている）= 直訳「何が起きてる？」が気軽な挨拶に転化",
    mnemonic: "WhatsAppのアプリ名の由来がこれ。「何が起きてる？」が挨拶になった",
    image: "https://images.unsplash.com/photo-1529156069898-49953eb1b5ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "How's it going?",
    meaning: "調子どう？元気？（How are you? より自然な口語）",
    etymology: "How（どんな具合に）+ is it（それは）+ going（進んでる）= 物事はどう進んでる？",
    mnemonic: "物事が順調にゴー（go）してるか聞く、日常で最もよく使われる挨拶",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "How have you been?",
    meaning: "最近どうしてた？（しばらく会ってない人への挨拶）",
    etymology: "How（どのように）+ have you been（ずっといた）= ここまでの間ずっとどんな状態だった？",
    mnemonic: "「ハウ、ハブ ユー ビーン？」久しぶりに会った人に「ずっとどうしてた？」",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Long time no see!",
    meaning: "久しぶり！",
    etymology: "中国語「好久不見」の直訳が英語に逆輸入された表現。文法的には不完全なまま世界中に定着",
    mnemonic: "長い（Long）時間（time）会ってない（no see）= 久しぶり！そのまま覚える",
    image: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Good to see you!",
    meaning: "会えて嬉しい！（再会時の温かい挨拶）",
    etymology: "It's good to see you. の省略形。「あなたを見ることができて良い」",
    mnemonic: "グッド（Good）にシーユー（see you）！会えてよかった！",
    image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Nice meeting you!",
    meaning: "お会いできてよかったです！（初対面の別れ際に使う）",
    etymology: "Nice to meet you（会う前）に対し、meeting you（動名詞）は「会ったこと」を振り返る。別れ際に使う",
    mnemonic: "「会う前」はmeet、「別れ際」はmeeting。この使い分けを知るだけでネイティブ感が出る",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "It was great seeing you!",
    meaning: "会えてよかった！（別れ際の締めの一言）",
    etymology: "It was great（素晴らしかった）+ seeing you（あなたに会うこと）= 今日会えたことが最高だった",
    mnemonic: "グレートな時間を過ごしたあと、最後にシーイングユー（seeing you）で締める",
    image: "https://images.unsplash.com/photo-1543269865-cbf427effbad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Take care!",
    meaning: "気をつけてね！またね！（温かみのある別れの挨拶）",
    etymology: "take（引き受ける）+ care（気遣い）= 自分自身の世話を自分でしてね",
    mnemonic: "テイクケア（Take care）、ケアを自分でテイクして元気でいてね",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Catch you later!",
    meaning: "またね！じゃあな！（カジュアルな別れ）",
    etymology: "catch（捕まえる）+ you（あなたを）+ later（後で）= 後でまたつかまえるよ",
    mnemonic: "「キャッチュレイター！」後でまたキャッチするよ、という軽い別れの言葉",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "See you around!",
    meaning: "またどこかで！じゃあね！（いつかまた会う含みを持たせた別れ）",
    etymology: "see（会う）+ you（あなたに）+ around（この辺・そのうち）= この辺でそのうちまた会おう",
    mnemonic: "「シーヤ アラウンド！」この周辺（around）でシー（see）しようね",
    image: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },

  // --- 日常的な基本動詞 ---
  {
    word: "Need",
    meaning: "必要とする（強い必要性）",
    etymology: "コアイメージ：「不足・欠乏」の状態から生まれた語。wantが「欲しい」なのに対し、needは「ないと困る」という切迫感がある",
    mnemonic: "ニード（Need）！膝（ニー）がド痛い、絶対に医者が必要だ",
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Want",
    meaning: "欲しい、〜したい（個人的な欲求）",
    etymology: "コアイメージ：needより軽い欲求。「なくても死なないが、あったら嬉しい」という個人的な望み",
    mnemonic: "ワント（Want）！王（ワン）様が欲しいものをト（と）りあえず全部欲しがる",
    image: "https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Try",
    meaning: "試みる、やってみる",
    etymology: "コアイメージ：成功するかどうかわからないが、とにかく「挑戦・試みる」という行為そのものを指す",
    mnemonic: "トライ（Try）アスロン！成功より挑戦すること自体が大事",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Tell",
    meaning: "伝える、話す（情報を相手に届ける）",
    etymology: "コアイメージ：sayが「声に出す」のに対し、tellは必ず「伝える相手がいる」。tell＋人＋内容 の形が基本",
    mnemonic: "テル（Tell）ミー！テルは必ず「誰かに」情報を届ける動詞",
    image: "https://images.unsplash.com/photo-1529156069898-49953eb1b5ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Ask",
    meaning: "尋ねる、頼む（質問と依頼の両方）",
    etymology: "コアイメージ：「質問する」と「お願いする」の両方をカバーする。ask a question（質問）/ ask a favor（お願い）",
    mnemonic: "アスク（Ask）！明日（あす）来てくれるよう頼む・聞く",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Feel",
    meaning: "感じる、〜な気がする",
    etymology: "コアイメージ：五感や感情で「体の内側から感じ取る」。think（頭で考える）に対し、feelは「心や体で感じる」",
    mnemonic: "フィール（Feel）！肌でリアルに感じ取ること。thinkは頭、feelは心",
    image: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Keep",
    meaning: "〜し続ける、保つ、持ち続ける",
    etymology: "コアイメージ：「現在の状態をそのまま維持し続ける」。keep going（続ける）/ keep in touch（連絡を保つ）",
    mnemonic: "キープ（Keep）！今の状態をそのまま維持し続けるイメージ",
    image: "https://images.unsplash.com/photo-1473186578172-c141e6798e15?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Mean",
    meaning: "〜という意味だ、〜のつもりだ",
    etymology: "コアイメージ：「言葉や行動の背後にある意図・意味」を示す。What do you mean?（どういう意味？）は最頻出",
    mnemonic: "ミーン（Mean）！「ミーン、どういう意味ですか？」会話で必ず使う",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Help",
    meaning: "助ける、手伝う",
    etymology: "コアイメージ：相手が「できない・困っている状態」から、手を貸して「できる状態」へ引き上げる",
    mnemonic: "ヘルプ（Help）！ゲームのヘルプ機能、困った時に助けてくれる",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Sound",
    meaning: "〜に聞こえる、〜のように思える（That sounds great!）",
    etymology: "コアイメージ：「耳に入ってくる音」から転じて、「〜という印象を与える・〜に聞こえる」という判断を表す",
    mnemonic: "サウンド（Sound）！「それ、いい感じに聞こえるね」= That sounds great!",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },

  // --- 食べ物・食事の基本名詞 ---
  {
    word: "Meal",
    meaning: "食事（朝・昼・夜を問わず1回の食事全体）",
    etymology: "古英語 mǣl（決まった時間）から。「時間を決めて食べる行為」が語源。foodが「食べ物」なのに対し、mealは「食事という行為・一食分」",
    mnemonic: "ミール（Meal）キット！1回分の食事セットがまさにミール",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Snack",
    meaning: "軽食、間食（食事と食事の間に食べるもの）",
    etymology: "オランダ語 snacken（噛む）から。食事（meal）より軽く、ちょこっと食べるもの全般を指す",
    mnemonic: "スナック（Snack）菓子！ポテチなど食事の合間につまむ軽食",
    image: "https://images.unsplash.com/photo-1509482560494-4126f8225994?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Appetizer",
    meaning: "前菜、食前につまむ料理",
    etymology: "appetite（食欲）+ izer（〜を起こすもの）= 食欲を刺激するもの",
    mnemonic: "アペタイザー（Appetizer）！食欲（appetite）を刺激する前菜",
    image: "https://images.unsplash.com/photo-1541014741259-de529411b96a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Leftovers",
    meaning: "残り物、食べ残し（必ず複数形で使う）",
    etymology: "left over（残された）の名詞化。食事で食べきれずに「残されたもの」",
    mnemonic: "レフトオーバー（Leftovers）！レフト（left）側に残ったご飯が翌日の残り物",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Bite",
    meaning: "一口（Can I have a bite? = 一口もらえる？）",
    etymology: "bite（噛む）の名詞形。「一回噛む量」= 一口。Let's grab a bite.（軽く何か食べよう）も超頻出",
    mnemonic: "バイト（Bite）！噛む（bite）動作一回分が「一口」。バイトで稼いで一口食べる",
    image: "https://images.unsplash.com/photo-1464347744102-11db6282f854?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Portion",
    meaning: "一人前の量、盛り付けの量",
    etymology: "ラテン語 portio（分け前）から。全体から「一人分として切り取られた量」",
    mnemonic: "ポーション（Portion）！RPGの回復薬も一回分の量。一人前の分量がポーション",
    image: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Takeout",
    meaning: "テイクアウト、持ち帰り料理（名詞として使う）",
    etymology: "take out（外へ持ち出す）の名詞形。Let's get takeout.（テイクアウトにしよう）が日常頻出",
    mnemonic: "テイクアウト（Takeout）！お店から外（out）へテイク（take）して帰る食事",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Recipe",
    meaning: "レシピ、作り方",
    etymology: "ラテン語 recipe（受け取れ）= 医師が薬の処方を「受け取れ」と命令した処方箋が語源。転じて料理の手順書に",
    mnemonic: "レシピ（Recipe）！料理の処方箋。受け取って（receive）その通りに作る",
    image: "https://images.unsplash.com/photo-1466637574441-749b8f19452f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Ingredient",
    meaning: "材料、食材",
    etymology: "ラテン語 ingredi（中に入る）から。「料理の中に入るもの」= 材料・食材",
    mnemonic: "イングリディエント（Ingredient）！イン（in）して中に入る材料",
    image: "https://images.unsplash.com/photo-1542010589005-d1eacc3918f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Craving",
    meaning: "無性に食べたいもの、強烈な食欲（I'm craving pizza. = ピザが無性に食べたい）",
    etymology: "crave（切望する）+ ing。「抑えられないほど強烈に欲しがる」気持ちを表す。日本語に正確な訳がない",
    mnemonic: "クレイビング（Craving）！クレイジーなほど食べたい衝動。I'm craving〜で即使える",
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },

  // --- 感情・状態の形容詞 ---
  {
    word: "Overwhelmed",
    meaning: "圧倒されて、いっぱいいっぱいで",
    etymology: "over（越えて）+ whelm（飲み込む）= 波が頭を越えて飲み込む状態。tiredより深刻な「キャパオーバー」",
    mnemonic: "オーバー（over）ウェルム（whelm）！キャパオーバーで波に飲まれる感覚",
    image: "https://images.unsplash.com/photo-1541199249251-f713e6145474?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Anxious",
    meaning: "不安で、心配で（じわじわした緊張感）",
    etymology: "ラテン語 anxius（締め付けられた）から。胸がキュッと締め付けられるような不安感。worriedより内側からの緊張",
    mnemonic: "アンシャス（Anxious）！暗（アン）射（シャ）スの気分、じわじわ不安が広がる",
    image: "https://images.unsplash.com/photo-1517960413843-0aee8e2b3285?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Awkward",
    meaning: "気まずい、ぎこちない",
    etymology: "古ノルド語 afugr（反対向きの）から。「何かがうまく噛み合わない」違和感・気まずさ",
    mnemonic: "オークワード（Awkward）！「お、くわ？」と変な間が生まれる気まずい沈黙",
    image: "https://images.unsplash.com/photo-1493836512294-502baa1986e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Confused",
    meaning: "混乱して、わけがわからなくて",
    etymology: "con（完全に）+ fuse（混ぜる）= 完全にごちゃ混ぜにされた状態。情報や状況が整理できない",
    mnemonic: "コンフューズド（Confused）！コンロで（con）ヒューズ（fuse）が飛んで頭が混乱",
    image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Jealous",
    meaning: "嫉妬して、羨ましくて",
    etymology: "ギリシャ語 zelos（熱意・競争心）から。「他人が持っているものを自分も欲しい」という羨望・嫉妬",
    mnemonic: "ジェラス（Jealous）！ジェラート（gelato）を持ってる人が羨ましくて嫉妬する",
    image: "https://images.unsplash.com/photo-1474552226712-ac0f0961a954?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Guilty",
    meaning: "罪悪感がある、後ろめたい",
    etymology: "古英語 gylt（罪・過ち）から。「自分が悪いことをした」という内側からの罪悪感",
    mnemonic: "ギルティ（Guilty）！法廷で「ギルティ（有罪）！」と言われる罪悪感",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Proud",
    meaning: "誇りに思って、自慢に思って",
    etymology: "古フランス語 prud（勇敢な・優れた）から。自分や他者の成果を「誇りに思う」ポジティブな感情",
    mnemonic: "プラウド（Proud）！プラス（plus）oud（大きな）気持ち。子供の成長を誇りに思う親",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Homesick",
    meaning: "ホームシックで、故郷が恋しくて",
    etymology: "home（家・故郷）+ sick（病気の）= 故郷を離れて「心が病む」状態",
    mnemonic: "ホームシック（Homesick）！ホーム（home）を離れてシック（sick）になる気持ち",
    image: "https://images.unsplash.com/photo-1499591934245-40b55745b905?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Burned out",
    meaning: "燃え尽きて、極度の疲労で",
    etymology: "burn out（燃え尽きる）= ろうそくが燃え尽きるように、エネルギーが完全に尽きた状態。exhaustedより慢性的",
    mnemonic: "バーンドアウト（Burned out）！ろうそくが燃え尽きてもう何も残っていない状態",
    image: "https://images.unsplash.com/photo-1517960413843-0aee8e2b3285?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Content",
    meaning: "満足して、穏やかに幸せで（静かな満足感）",
    etymology: "ラテン語 contentus（満たされた）から。happyが「テンション高め」なのに対し、contentは「静かで穏やかな満足感」",
    mnemonic: "コンテント（Content）！コンテンツ（content）が充実していて、穏やかに満足している状態",
    image: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },

  // --- 場所・街の基本名詞 ---
  {
    word: "Neighborhood",
    meaning: "近所、地域（家の周辺エリア全体）",
    etymology: "neighbor（隣人）+ hood（集団・状態）= 隣人たちが集まって形成するエリア",
    mnemonic: "ネイバー（neighbor）フッド（hood）！近所のギャング団の縄張りがネイバーフッド",
    image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Suburb",
    meaning: "郊外（都市の外側の住宅地エリア）",
    etymology: "sub（下・外側）+ urb（都市）= 都市の外側に広がる住宅地帯",
    mnemonic: "サバーブ（Suburb）！サブ（sub）の都市（urb）、都心の外側の住宅地",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Block",
    meaning: "ブロック（交差点から交差点までの1区画）",
    etymology: "block（塊）= 道路で四方を囲まれた一区画。「2 blocks away」= 交差点2つ分先",
    mnemonic: "ブロック（Block）塀で囲まれた1区画。道案内で「2 blocks ahead」とよく使う",
    image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Spot",
    meaning: "場所、お気に入りの場所（特定のポイント）",
    etymology: "spot（点・染み）= 地図上の一点を指す。「a great spot」= 素敵な場所、お気に入りの穴場",
    mnemonic: "スポット（Spot）ライトが当たるような、特別なお気に入りの場所",
    image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Intersection",
    meaning: "交差点",
    etymology: "inter（間）+ sect（切る）+ ion = 道と道が交わって切り合う場所",
    mnemonic: "インターセクション（Intersection）！インター（inter）でセクション（sect）が交差する点",
    image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Landmark",
    meaning: "目印になる建物・場所",
    etymology: "land（土地）+ mark（印）= 土地の目印になるもの。道案内で「turn left at the landmark」",
    mnemonic: "ランドマーク（Landmark）！横浜ランドマークタワーのように目立つ目印の建物",
    image: "https://images.unsplash.com/photo-1485738422979-f5c462d49f74?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Venue",
    meaning: "会場、開催場所",
    etymology: "フランス語 venir（来る）から。「人が来る場所」= イベントや集まりの開催場所",
    mnemonic: "ベニュー（Venue）！ベニス（Venice）のような華やかな会場に人が集まる",
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Commute",
    meaning: "通勤・通学（の移動）",
    etymology: "com（完全に）+ mute（変える）= 毎日往復して場所を変えること。名詞・動詞両方で使う",
    mnemonic: "コミュート（Commute）！コミュニティ（community）への毎日の通勤移動",
    image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Shortcut",
    meaning: "近道、ショートカット",
    etymology: "short（短い）+ cut（切る）= 遠回りを切り捨てた短い道",
    mnemonic: "ショートカット（Shortcut）！髪をショート（short）にカット（cut）して近道する",
    image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Hangout",
    meaning: "たまり場、よく行く場所（名詞）",
    etymology: "hang out（ぶらぶら過ごす）の名詞形。「うちらのたまり場」のように特定のグループが集まる場所",
    mnemonic: "ハングアウト（Hangout）！仲間とハング（hang）アウト（out）するいつもの場所",
    image: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },

  // --- お金・買い物の基本動詞 ---
  {
    word: "Afford",
    meaning: "（金銭的に）余裕がある、買える",
    etymology: "古英語 geforthian（前進させる）から。「お金が十分に前に進める状態」= 買える余裕がある",
    mnemonic: "アフォード（Afford）！アフォー（a few）ドル余裕があって買える状態",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Spend",
    meaning: "（お金・時間を）使う、費やす",
    etymology: "ラテン語 expendere（量って支払う）から。お金や時間を「消費して減らす」イメージ",
    mnemonic: "スペンド（Spend）！スペース（space）にお金を費やして、どんどん減っていく",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Save",
    meaning: "（お金を）貯める、節約する",
    etymology: "ラテン語 salvare（安全にする）から。お金を「安全な場所に確保する」= 貯金・節約",
    mnemonic: "セーブ（Save）！ゲームのセーブのようにお金を安全に保存・貯金する",
    image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Charge",
    meaning: "請求する、チャージする",
    etymology: "ラテン語 carricare（荷を積む）から。「負担を積む」→ 費用を課す・請求する",
    mnemonic: "チャージ（Charge）！カードにチャージ＝お金を積み込む・請求される",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Owe",
    meaning: "（お金・恩を）借りている、〜に借りがある",
    etymology: "古英語 agan（所有する）から転じて「誰かに返すべきものを持っている」状態",
    mnemonic: "オウ（Owe）！「おう、借りてるよ」I owe you one.（一つ借りたよ）で頻出",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Tip",
    meaning: "チップを渡す（名詞・動詞両方で使う）",
    etymology: "18世紀の俗語 tip（軽く触れる）から。サービスへの感謝として「少額をそっと渡す」行為",
    mnemonic: "ティップ（Tip）！アメリカでは飲食店で15〜20%のチップが常識",
    image: "https://images.unsplash.com/photo-1559526324-593bc073d938?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Refund",
    meaning: "返金する、払い戻す",
    etymology: "re（戻す）+ fund（資金）= 支払ったお金を元の持ち主に戻す",
    mnemonic: "リファンド（Refund）！リ（re）ターンしたファンド（fund）= 返金",
    image: "https://images.unsplash.com/photo-1556742031-c6961e8560b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Split",
    meaning: "（割り勘で）分ける、折半する",
    etymology: "オランダ語 splitten（裂く）から。「費用を真っ二つに裂いて分ける」= 割り勘",
    mnemonic: "スプリット（Split）！バナナスプリットのように代金をパカッと分ける割り勘",
    image: "https://images.unsplash.com/photo-1554224154-26032ffc0d07?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Bargain",
    meaning: "値切る、交渉する（名詞で「お得な買い物」）",
    etymology: "古フランス語 bargaignier（取引する）から。売り手と買い手が価格を「交渉し合う」行為",
    mnemonic: "バーゲン（Bargain）！バーゲンセールで値切って交渉するお得な買い物",
    image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    word: "Invest",
    meaning: "投資する、（時間・お金を）注ぎ込む",
    etymology: "ラテン語 investire（衣をまとわせる）から。「資金を何かに着せる」= 将来の利益のためにお金を入れる",
    mnemonic: "インベスト（Invest）！ベスト（vest）を着るように資金を将来に投資する",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }
];

export default wordData;
