/* ============================================================
   UT box ── 掲載データ
   ------------------------------------------------------------
   ★ 追加・修正はこのファイルだけ触ればOKです。
     HTML / CSS を編集する必要はありません。

   書き方のルール
     ・1件 ＝ { } のかたまり。 , （カンマ）で区切ります。
     ・行末のカンマを消さないように注意してください。
     ・値は " " で囲みます。" を文中で使いたいときは ' に置き換えを。
     ・不要な行は 先頭に // を付ければ非表示にできます。
   ============================================================ */

window.UTBOX_DATA = {

  /* ----------------------------------------------------------
     1. サイト分析レポート（トップページのバナー）
     ----------------------------------------------------------
     id    … 通し番号。バナー左上に出る小さな文字（半角推奨）
     title … サイト名 / 案件名
     note  … 一行メモ（業種・目的など）
     date  … 分析日（表記は自由）
     file  … reports フォルダ内の HTML ファイル名
             ※ HTML を reports/ に入れて、同じ名前をここに書く
     ---------------------------------------------------------- */
  reports: [
    {
      id:    "01",
      title: "みらいキャリアサポート",
      note:  "就労支援 / コーポレート",
      date:  "2026.03",
      file:  "reports/miraics.html"
    },
    {
      id:    "02",
      title: "みらい CareWorks",
      note:  "福祉事業 / コーポレート",
      date:  "2026.03",
      file:  "reports/miraicw.html"
    },
    {
      id:    "03",
      title: "みらいメディキッズ",
      note:  "児童発達支援",
      date:  "2026.04",
      file:  "reports/miraimedikids.html"
    },
    {
      id:    "04",
      title: "みらいメディケア",
      note:  "訪問看護",
      date:  "2026.04",
      file:  "reports/miraimedicare.html"
    },
    {
      id:    "05",
      title: "みらい ONE TEAM",
      note:  "採用 / 求人",
      date:  "2026.04",
      file:  "reports/mirai-oneteam.html"
    },
    {
      id:    "06",
      title: "デモサイト site06",
      note:  "士業 / プロフェッショナルサービス",
      date:  "2026.05",
      file:  "reports/site06.html"
    },
    {
      id:    "07",
      title: "デモサイト site07",
      note:  "飲食",
      date:  "2026.05",
      file:  "reports/site07.html"
    },
    {
      id:    "08",
      title: "デモサイト site08",
      note:  "医療",
      date:  "2026.05",
      file:  "reports/site08.html"
    },
    {
      id:    "09",
      title: "デモサイト site09",
      note:  "レジャー",
      date:  "2026.05",
      file:  "reports/site09.html"
    },
    {
      id:    "10",
      title: "デモサイト site10",
      note:  "レジャー / noindex 要確認",
      date:  "2026.05",
      file:  "reports/site10.html"
    },
    {
      id:    "—",
      title: "横断サマリー / 標準テンプレート要件",
      note:  "全サイト共通の指摘まとめ",
      date:  "2026.05",
      file:  "reports/summary.html"
    },
    {
      id:    "—",
      title: "Web 制作チェックリスト",
      note:  "公開前の確認用",
      date:  "随時更新",
      file:  "reports/web-production-checklist.html"
    }
  ],


  /* ----------------------------------------------------------
     2. Web 百葉箱（Web サイトギャラリー）
     ----------------------------------------------------------
     category … 見出し
     items    … その中のリンク
       name … 表示名
       url  … リンク先（https:// から書く）
       note … 一行メモ（省略可。"" にすれば非表示）
     ---------------------------------------------------------- */
  web: [
    {
      category: "Web デザイン・UI/UX デザイン",
      items: [
        { name: "SANKOU!",         url: "https://sankoudesign.com/",        note: "国内・カテゴリ検索が速い" },
        { name: "MUUUUU.ORG",      url: "https://muuuuu.org/",              note: "縦長ページ中心" },
        { name: "I/O 3000",        url: "https://io3000.com/",              note: "サムネ一覧が軽い" },
        { name: "Web Design Clip", url: "https://www.webdesignclip.com/",   note: "レスポンシブ確認向き" },
        { name: "Awwwards",        url: "https://www.awwwards.com/",        note: "海外・演出の参考" }
      ]
    },
    {
      category: "CMS（WordPress）",
      items: [
        { name: "WordPress 日本語サイト",       url: "https://ja.wordpress.org/",                      note: "本体・翻訳" },
        { name: "ブロックエディターハンドブック", url: "https://developer.wordpress.org/block-editor/",  note: "ブロック開発の一次資料" },
        { name: "テーマハンドブック",           url: "https://developer.wordpress.org/themes/",        note: "theme.json / テンプレート階層" },
        { name: "プラグインディレクトリ",        url: "https://ja.wordpress.org/plugins/",              note: "配布プラグイン検索" },
        { name: "Blocksy ドキュメント",         url: "https://creativethemes.com/blocksy/docs/",       note: "親テーマ仕様" }
      ]
    },
    {
      category: "Web お役立ち情報",
      items: [
        { name: "MDN Web Docs", url: "https://developer.mozilla.org/ja/",   note: "HTML/CSS/JS の辞書" },
        { name: "Can I use",    url: "https://caniuse.com/",                note: "ブラウザ対応の確認" },
        { name: "ICS MEDIA",    url: "https://ics.media/",                  note: "実装解説・検証記事" },
        { name: "コリス",       url: "https://coliss.com/",                 note: "情報の拾い読み用" },
        { name: "Web 担当者Forum", url: "https://webtan.impress.co.jp/",    note: "運用・集客まわり" }
      ]
    }
  ],


  /* ----------------------------------------------------------
     3. デザイン百葉箱（デザインギャラリー）
     ---------------------------------------------------------- */
  design: [
    {
      category: "グラフィックデザイン",
      items: [
        { name: "Behance",    url: "https://www.behance.net/",  note: "作品単位で追える" },
        { name: "Dribbble",   url: "https://dribbble.com/",     note: "配色・小物の参考" },
        { name: "Pinterest",  url: "https://www.pinterest.jp/", note: "ボードで案件別に整理" },
        { name: "JAGDA",      url: "https://www.jagda.or.jp/",  note: "国内グラフィックの動向" },
        { name: "ロゴストック", url: "https://logostock.jp/",    note: "ロゴ事例" }
      ]
    },
    {
      category: "エディトリアルデザイン",
      items: [
        { name: "Issuu",              url: "https://issuu.com/",             note: "誌面をそのまま閲覧" },
        { name: "Behance / Editorial", url: "https://www.behance.net/search/projects/editorial%20design", note: "誌面事例の検索結果" },
        { name: "グラフィック社",      url: "https://www.graphicsha.co.jp/",  note: "書籍から探す" },
        { name: "誠文堂新光社",        url: "https://www.seibundo-shinkosha.net/", note: "デザイン系書籍" },
        { name: "MdN",                url: "https://www.mdn.co.jp/",         note: "特集・作例" }
      ]
    }
  ]

};
