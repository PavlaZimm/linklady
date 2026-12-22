import type { Guide } from './editorial-guides'

// Praktické články pro LinkLady. Popsané funkce jsou možnosti řešení na míru,
// nikoli automaticky potvrzené funkce autorčina lokálního nástroje.
export const aiGuides: Guide[] = [
  {
    "slug": "claude-opus-5-6",
    "title": "Claude Opus 5.6: cena, výkon a Claude Code",
    "description": "Co umí Claude Opus 5.6, kolik stojí API a jak si na vlastním projektu ověřit, zda se vyplatí přechod z Opus 5.5.",
    "topic": "AI",
    "date": "2026-12-22",
    "heroImage": "/blog/claude-opus-5-6.webp",
    "heroAlt": "Ilustrační schéma práce modelu Claude Opus 5.6: zadání, změny kódu a ověření výsledku.",
    "ctaLabel": "Chci probrat vývoj vlastní aplikace",
    "intro": "Anthropic 21. prosince 2026 představil Claude Opus 5.6 a Sonnet 5.6. U Opusu jde o výraznější posun u složitých úkolů: práce s rozsáhlým kódem, vizualizace, čtení dokumentů i kontrola vlastních výstupů. Cena API se vůči Opusu 5.5 nezměnila. Pokud Claude používáte na vývoj webových aplikací, stojí za to vědět, co novinka řeší lépe a které části existujícího projektu při přechodu zkontrolovat.",
    "sections": [
      {
        "id": "claude-opus-5-6-1",
        "title": "Cena a parametry Claude Opus 5.6",
        "paragraphs": [
          "Při jednom požadavku s 50 000 vstupními a 10 000 účtovanými výstupními tokeny vychází základní cena na 0,40 USD. Jde o výpočet z ceníku, nikoli naměřenou cenu úlohy. Další volání, nástroje a cache mohou konečnou spotřebu změnit. Cena API se také nerovná limitům předplatného Claude Code."
        ],
        "links": [
          {
            "href": "https://platform.claude.com/docs/en/models/opus-5-6/overview",
            "label": "Anthropic: parametry a cena Opus 5.6"
          }
        ],
        "table": {
          "headers": [
            "Parametr",
            "Claude Opus 5.6"
          ],
          "rows": [
            [
              "Datum vydání",
              "21. 12. 2026"
            ],
            [
              "Kontext",
              "1 milion tokenů"
            ],
            [
              "Maximální výstup",
              "128 tisíc tokenů"
            ],
            [
              "Cena vstupu v API",
              "4 USD / milion tokenů"
            ],
            [
              "Cena výstupu v API",
              "20 USD / milion tokenů"
            ],
            [
              "Identifikátor API",
              "claude-opus-5-6"
            ],
            [
              "Přemýšlení",
              "Adaptivní, stále zapnuté"
            ]
          ]
        }
      },
      {
        "id": "claude-opus-5-6-2",
        "title": "Je Opus 5.6 lepší než 5.5?",
        "paragraphs": [
          "V hodnocení FrontierCode 2.0 zveřejněném Anthropicem dosáhl Opus 5.6 výsledku 57,6 %, zatímco 5.5 měl 47,3 %. V Terminal-Bench 4.1 jsou výsledky 73,0 % a 69,2 %. Velký rozdíl je i v BenchCAD 2.1 s nástroji: 91,4 % oproti 65,3 %. Testy nejsou zárukou výsledku v konkrétním projektu; liší se nastavení náročnosti a podmínky hodnocení."
        ],
        "links": [
          {
            "href": "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6",
            "label": "Anthropic: oficiální oznámení a výsledky testů"
          }
        ]
      },
      {
        "id": "claude-opus-5-6-3",
        "title": "Kde bych Opus 5.6 použila při vývoji webu",
        "paragraphs": [
          "Určitě při práci, kde chyba může znamenat hodiny oprav. Například když potřebujete předělat přihlášení v existující aplikaci, ale nesmíte rozbít obnovu hesla, přístup k datům ani přihlášení starších uživatelů. Místo požadavku „oprav přihlášení“ mu dejte konkrétní scénáře, pravidla a testy.",
          "Druhým příkladem je úprava většího webu. Nechte model nejprve projít související soubory, zjistit, jak jsou vykreslovány články, a navrhnout nejmenší bezpečnou změnu. Teprve potom má smysl upravovat šablony. Při kontrole výsledku sledujte i mobil, ne jen to, zda build prošel.",
          "Praktické zadání pro Claude Code: „Projdi stávající implementaci této funkce. Nejprve popiš skutečnou příčinu problému a dotčené soubory. Navrhni minimální opravu, zachovej veřejné URL a existující data. Ověř funkčnost automatickými testy i při běžném použití. Neprováděj nasazení bez mého potvrzení.“"
        ],
        "links": [
          {
            "href": "/vibecoding",
            "label": "Vibecoding: tvorba webu pomocí AI"
          }
        ]
      },
      {
        "id": "claude-opus-5-6-4",
        "title": "Na co dát pozor při přechodu na API",
        "paragraphs": [
          "Pokud vyvíjíte vlastní aplikaci, nejde vždy jen o přepsání názvu modelu. Přemýšlení nelze vypnout; jeho rozsah lze řídit parametrem effort. Staré nastavení vzorkování nebo předvyplněná odpověď asistenta mohou způsobit chybu. U JSON výstupů je třeba počítat i s nekompletními výsledky. Dokumentace také uvádí požadavek na 30denní uchovávání dat u Opusu 5.6, pokud organizace nemá způsobilost pro výjimku s nulovým uchováváním. To zkontrolujte hlavně před zpracováním zákaznických dat."
        ],
        "links": [
          {
            "href": "https://platform.claude.com/docs/en/models/opus-5-6/migration-guide",
            "label": "Anthropic: migrační návod Opus 5.6"
          },
          {
            "href": "https://platform.claude.com/docs/en/models/opus-5-6/overview",
            "label": "Anthropic: požadavky na uchovávání dat"
          }
        ]
      },
      {
        "id": "claude-opus-5-6-5",
        "title": "Je potřeba používat Opus na všechno?",
        "paragraphs": [
          "Nemyslím si. U menšího úkolu s jasným zadáním dává smysl začít Sonnetem. Opus bych nasadila na komplikované analýzy, složitější změny a závěrečnou kontrolu důležitých částí. Úspěch projektu totiž neurčuje jen model, ale kvalita zadání, použité nástroje a skutečné ověření výsledku."
        ]
      }
    ],
    "related": [
      {
        "href": "/blog/claude-sonnet-5-6",
        "label": "Claude Sonnet 5.6: cena a srovnání s Opusem"
      },
      {
        "href": "/blog/gemini-helium",
        "label": "Gemini Helium: kdy se vyplatí nový model od Googlu?"
      },
      {
        "href": "/sluzby/webove-aplikace",
        "label": "Vývoj webových aplikací na míru"
      }
    ]
  },
  {
    "slug": "claude-sonnet-5-6",
    "title": "Claude Sonnet 5.6: cena a srovnání s Opusem",
    "description": "Claude Sonnet 5.6 je dostupný zdarma. Porovnání ceny, výkonu a využití oproti Opus 5.6 v programování a automatizaci.",
    "topic": "AI",
    "date": "2026-12-22",
    "heroImage": "/blog/claude-sonnet-5-6.webp",
    "heroAlt": "Ilustrační schéma srovnání nákladů na vstupní a výstupní tokeny modelů Sonnet 5.6 a Opus 5.6.",
    "ctaLabel": "Chci probrat využití AI ve firmě",
    "intro": "Claude Sonnet 5.6 je nový model Anthropicu z 21. prosince 2026. Stal se výchozím modelem bezplatného Claude a je dostupný i v placených tarifech. Pro každodenní práci, například zpracování podkladů, úpravu článků, menší opravy kódu a opakované automatizace, může být zajímavější než dražší Opus. Především tehdy, když máte úlohu dobře ohraničenou.",
    "sections": [
      {
        "id": "claude-sonnet-5-6-1",
        "title": "Sonnet 5.6 vs. Opus 5.6: ceny a parametry",
        "paragraphs": [
          "Sonnet má poloviční základní cenu za token, ale celková cena záleží na skutečné spotřebě. Například při 100 000 vstupních a 20 000 účtovaných výstupních tokenech stojí samotné zpracování 0,40 USD u Sonnetu a 0,80 USD u Opusu. Nezapočítáváme další nástroje ani případná opakování."
        ],
        "links": [
          {
            "href": "https://platform.claude.com/docs/en/models/sonnet-5-6/overview",
            "label": "Anthropic: parametry a cena Sonnet 5.6"
          }
        ],
        "table": {
          "headers": [
            "Parametr",
            "Sonnet 5.6",
            "Opus 5.6"
          ],
          "rows": [
            [
              "API vstup / milion tokenů",
              "2 USD",
              "4 USD"
            ],
            [
              "API výstup / milion tokenů",
              "10 USD",
              "20 USD"
            ],
            [
              "Kontext",
              "1 milion",
              "1 milion"
            ],
            [
              "Maximální výstup",
              "128 tisíc",
              "128 tisíc"
            ],
            [
              "Relativní odezva podle dokumentace",
              "Rychlá",
              "Střední"
            ],
            [
              "Výchozí model Claude Free",
              "Ano",
              "Ne"
            ]
          ]
        }
      },
      {
        "id": "claude-sonnet-5-6-2",
        "title": "Co říkají výsledky testů",
        "paragraphs": [
          "V hodnocení FrontierCode 2.0 zveřejnil Anthropic zlepšení z 42,2 % u Sonnetu 5.5 na 52,1 % u 5.6. U BenchCAD 2.1 s nástroji stoupl výsledek z 60,9 % na 82,0 %. Není ovšem lepší úplně ve všem: v Terminal-Bench 4.1 má Sonnet 5.6 výsledek 67,9 %, předchůdce 68,8 %. Nový model má tedy smysl otestovat na vlastní práci, ne jej automaticky považovat za nejlepší v každé situaci."
        ],
        "links": [
          {
            "href": "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6",
            "label": "Anthropic: oficiální oznámení a výsledky testů"
          }
        ]
      },
      {
        "id": "claude-sonnet-5-6-3",
        "title": "Kdy používat Sonnet a kdy Opus",
        "paragraphs": [
          "Představte si e-shop, kde potřebujete připravit 500 podkladů k produktům. Sonnet může podle přesně určené šablony zpracovat popisy, vypsat chybějící údaje a sjednotit strukturu. Na několika vzorcích nejdřív ověřte, že nevymýšlí parametry. Následně řešte pouze výjimky.",
          "U práce s webem bych Sonnetu dala například opravu rozbitého tlačítka nebo přidání jednoduché tabulky do zavedené šablony. Opus bych zapojila tehdy, když se úprava dotýká více systémů a je obtížné odhadnout následky.",
          "U redakční práce zase může Sonnet připravovat první text z ověřených podkladů. Člověk nebo zkušenější model pak kontroluje fakta, pokrytí dotazu a styl. Automatizace není důvod vydávat obsah bez kontroly."
        ]
      },
      {
        "id": "claude-sonnet-5-6-4",
        "title": "Důležitá změna pro automatizace s JSON",
        "paragraphs": [
          "Sonnet 5.6 má vždy aktivní adaptivní přemýšlení. Pokud jste dříve používali vypnuté přemýšlení, přechod vyžaduje úpravu nastavení. Navíc strukturovaná odpověď může skončit s HTTP 200 a kódem schema_enforcement_failed, aniž by obsahovala platný JSON odpovídající vašemu schématu. Neposílejte proto takový výstup přímo do databáze nebo do fakturačního systému.",
          "Při výměně modelu doporučuji:"
        ],
        "bullets": [
          "1. Nechat běžet starou verzi v produkci a novou zkoušet vedle ní.",
          "2. Ověřit stejný vzorek skutečných úloh, včetně neúplných vstupních dat.",
          "3. Kontrolovat stav ukončení a schéma před zpracováním odpovědi.",
          "4. Nastavit omezený počet opakování, nikoli nekonečnou smyčku.",
          "5. Porovnat skutečnou cenu za správně dokončenou úlohu."
        ],
        "links": [
          {
            "href": "https://platform.claude.com/docs/en/models/sonnet-5-6/migration-guide",
            "label": "Anthropic: migrační návod Sonnet 5.6"
          }
        ]
      },
      {
        "id": "claude-sonnet-5-6-5",
        "title": "Jak Sonnet 5.6 vyzkoušet zdarma",
        "paragraphs": [
          "Otevřete Claude a zkontrolujte zvolený model. Sonnet 5.6 je podle oznámení výchozí pro bezplatný tarif. Limity používání nadále platí. Pro první porovnání zkuste stejný přesný úkol, který jste dřív řešili v Sonnetu 5.5, a sledujte nejen délku odpovědi, ale počet oprav, které musíte udělat ručně."
        ],
        "links": [
          {
            "href": "https://claude.ai/",
            "label": "Vyzkoušet Claude"
          },
          {
            "href": "/automatizace",
            "label": "Automatizace pro malé firmy"
          }
        ]
      }
    ],
    "related": [
      {
        "href": "/blog/claude-opus-5-6",
        "label": "Claude Opus 5.6: cena, výkon a Claude Code"
      },
      {
        "href": "/blog/gemini-helium",
        "label": "Gemini Helium: kdy se vyplatí nový model od Googlu?"
      },
      {
        "href": "/sluzby/ai-automatizace",
        "label": "AI automatizace pro firmy"
      }
    ]
  },
  {
    "slug": "claude-3d-builds",
    "title": "Claude 3D Builds: tvorba a tisk 3D modelů",
    "description": "Jak funguje Claude 3D Builds, jak navrhnout editovatelný model, kde funkci najít a jak exportovat STL, 3MF nebo STEP pro 3D tisk.",
    "topic": "AI",
    "date": "2026-12-22",
    "heroImage": "/blog/claude-3d-builds.webp",
    "heroAlt": "Ilustrační schéma návrhu organizéru z náčrtu přes prostorový model až k exportu pro 3D tisk.",
    "ctaLabel": "Chci probrat využití AI ve firmě",
    "intro": "Máte doma zásuvku, do které se nevejdou běžné organizéry? Nebo potřebujete vytvořit vlastní stojánek na vizitky? Od 21. prosince 2026 nabízí Claude funkci 3D Builds v beta verzi. Dokáže z vašeho popisu, fotografie, náčrtu nebo podporovaného souboru vytvořit editovatelný 3D návrh. V prostředí Claude jej můžete upravovat a připravovat pro další zpracování. Nejedná se jen o obrázek předmětu. Výsledkem je návrh, s nímž lze dál pracovat, včetně výstupu pro 3D tisk či kompatibilní CAD software. Funkce má zatím omezení a pro díly, na kterých závisí bezpečnost, nenahrazuje skutečné odborné posouzení a fyzické testy.",
    "sections": [
      {
        "id": "claude-3d-builds-1",
        "title": "Kde Claude 3D Builds najdu a kolik stojí?",
        "paragraphs": [
          "Anthropic funkci zařadil do beta verze placených tarifů Pro, Max a Ultra. Dostupná je na webu, v desktopové i mobilní aplikaci. Jeden návrh spotřebuje více z dostupného limitu než běžná konverzace. Na iOS a Safari jsou podle nápovědy potřeba verze 26.2 nebo novější. V nastavení Claude v části Capabilities povolte Cloud code execution and file creation (v novějším rozhraní Create and edit files)."
        ],
        "links": [
          {
            "href": "https://claude.com/changelog/design-3d-parts-in-claude",
            "label": "Anthropic: oznámení Claude 3D Builds"
          }
        ]
      },
      {
        "id": "claude-3d-builds-2",
        "title": "Jak vytvořit první 3D model",
        "paragraphs": [],
        "bullets": [
          "1. Otevřete Claude a požádejte o použití 3D Builds. Alternativně otevřete knihovnu či Artifacts a zvolte nový 3D Build.",
          "2. Popište předmět a připojte rozměry. U obrázku přidejte měřítko, protože samotná fotografie skutečné rozměry neurčí.",
          "3. Prohlédněte návrh a upravte požadované části. Zkontrolujte, že změna jednoho rozměru neovlivní související části nežádoucím způsobem.",
          "4. Pokud potřebujete díly vytisknout, otevřete část Build it a zkontrolujte jednotlivé součásti. Export otevřete ve sliceru, který připravuje data pro tiskárnu; ověřte měřítko, rozměry a vhodnou orientaci."
        ]
      },
      {
        "id": "claude-3d-builds-3",
        "title": "Jaké formáty lze exportovat",
        "paragraphs": [
          "STEP export nepřenáší historii konstrukčních kroků. Model založený na polygonové síti, například některé skeny, do STEP exportovat nelze."
        ],
        "links": [
          {
            "href": "https://support.claude.com/en/articles/19151300-get-started-with-claude-3d-builds",
            "label": "Claude Help Center: ovládání a export modelů"
          }
        ],
        "table": {
          "headers": [
            "Formát",
            "Kdy ho zvolit"
          ],
          "rows": [
            [
              "STL",
              "Jednoduchá geometrie pro běžné programy a slicery"
            ],
            [
              "3MF",
              "Tiskový projekt včetně podporovaných informací o barvách a nastavení"
            ],
            [
              "STEP",
              "Další úpravy tvarů v CAD softwaru"
            ]
          ]
        }
      },
      {
        "id": "claude-3d-builds-4",
        "title": "Praktický prompt: organizér na vizitky",
        "paragraphs": [
          "„Použij 3D Builds. Navrhni jednoduchý stolní organizér na vizitky o rozměru 90 × 50 mm. Chci dvě přihrádky, aby se daly vizitky snadno vyjmout. Vnější rozměry předmětu nesmí překročit 120 × 80 × 50 mm. Použiji běžnou domácí 3D tiskárnu a PLA. Ukaž rozměry, díly i export do 3MF. Nejasnosti označ a nezaokrouhluj skutečné vnitřní rozměry bez mého souhlasu.“",
          "Jde o návrh zadání na vyzkoušení, nikoli o již otestovaný výrobek. Než spustíte tisk celého modelu, můžete prověřit rozměry na menším vzorku."
        ]
      },
      {
        "id": "claude-3d-builds-5",
        "title": "Co zvládne simulace a kde končí možnosti AI",
        "paragraphs": [
          "3D Builds umožňuje zkoumat chování objektu a orientačně vyhodnotit namáhání součástí. To může pomoci odhalit problém při návrhu; výsledek však není bezpečnostní certifikace. Materiál, přesnost výroby, způsob tisku a reálné zatížení se mohou od simulace lišit. U nosných, elektrických nebo jinak bezpečnostně důležitých výrobků se nespoléhejte jen na AI.",
          "Funkci bych zatím viděla především jako nástroj na rychlé prototypy: organizéry, dekorace, nenosné krytky nebo vizualizaci nápadu ještě před objednávkou výroby. Proč je to zajímavé i mimo 3D tisk? Vyzkoušíte několik variant a lépe popíšete podklady výrobci nebo designérovi."
        ],
        "links": [
          {
            "href": "https://claude.com/resources/articles/claude-3d-builds",
            "label": "Anthropic: představení 3D Builds"
          }
        ]
      }
    ],
    "related": [
      {
        "href": "/blog/claude-opus-5-6",
        "label": "Claude Opus 5.6: cena, výkon a Claude Code"
      },
      {
        "href": "/blog/canva-cora",
        "label": "Canva Cora: AI pro tvorbu vizuálů"
      },
      {
        "href": "/sluzby/ai-automatizace",
        "label": "AI automatizace pro firmy"
      }
    ]
  },
  {
    "slug": "gemini-helium",
    "title": "Gemini Helium: kdy se vyplatí nový model od Googlu?",
    "description": "Co umí Gemini Helium, kolik stojí přes API a jak si na vlastních datech ověřit, jestli se pro automatizaci vyplatí.",
    "topic": "AI",
    "date": "2026-12-19",
    "ctaLabel": "Chci probrat automatizaci pro svou firmu",
    "intro": "Google 18. prosince představil Gemini Helium. Je určený pro úkoly, které potřebujete zvládat rychle a opakovaně: třeba vytáhnout údaje z dokumentů, roztřídit poptávky nebo upravit kód. Je dostupný v Gemini API i v Google AI Studio. Pokud už podobný model používáte, je dobré porovnat nejen cenu, ale i to, kolik výsledků ještě musíte opravit ručně.",
    "sections": [
      {
        "id": "dostupnost",
        "title": "Kde si Gemini Helium vyzkoušet",
        "paragraphs": [
          "V Google AI Studio si můžete vybrat přímo model gemini-helium. V aplikaci Gemini Google na bezplatných účtech vybírá Helium automaticky podle dotazu, takže ho nemusíte vidět jako samostatnou volbu."
        ],
        "links": [
          {
            "href": "https://aistudio.google.com/prompts/new_chat?model=gemini-helium",
            "label": "Vyzkoušet Gemini Helium v Google AI Studio"
          },
          {
            "href": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/",
            "label": "Oficiální oznámení Googlu z 18. prosince"
          }
        ]
      },
      {
        "id": "mene-tokenu",
        "title": "Co znamená o 40 % méně tokenů",
        "paragraphs": [
          "V testu Googlu dosáhlo Helium při výchozím nastavení stejného skóre jako Gemini 4 Hydrogen a spotřebovalo o více než 40 % méně výstupních tokenů. To není příslib o 40 % nižší faktury. Platíte i za vstup a úsporu může snížit třeba to, že některé výstupy musíte opravit nebo celý požadavek zopakovat."
        ],
        "links": [
          {
            "href": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/",
            "label": "Google: srovnání Helia a Hydrogenu"
          }
        ]
      },
      {
        "id": "cena-api",
        "title": "Kolik stojí Gemini Helium přes API",
        "paragraphs": [
          "V placeném standardním tarifu stojí milion vstupních tokenů 1,50 USD a milion výstupních 7,50 USD. Do výstupu Google počítá také tokeny spotřebované při uvažování modelu.",
          "Pro představu: tisíc zpracovaných poptávek po 2 000 vstupních a 500 účtovaných výstupních tokenech vyjde na 6,75 USD za samotné tokeny. Je to modelový příklad bez dalších služeb a opakovaných pokusů."
        ],
        "links": [
          {
            "href": "https://aistudio.google.com/docs/pricing#gemini-helium",
            "label": "Oficiální ceník Gemini API pro Helium"
          }
        ]
      },
      {
        "id": "prvni-test",
        "title": "Kde bych Helium zkusila jako první",
        "paragraphs": [
          "Začala bych tříděním poptávek. Dejte původnímu modelu i Heliu stejných 30 anonymizovaných zpráv a nechte je vypsat typ požadavku, termín a údaje, které chybí. Vedle rychlosti a ceny si poznamenejte, kolik výsledků jste museli ručně opravit. Levnější model má smysl jen tehdy, když vám nepřidá práci jinde.",
          "Pokud vaše řešení vyžaduje zpracování přes evropský koncový bod Google Cloud, Helium ho podle vývojářské dokumentace aktuálně nepodporuje. Google pro tento případ uvádí Hydrogen nebo Neon."
        ],
        "links": [
          {
            "href": "https://docs.cloud.google.com/gemini/platform/models/guides/gemini-helium",
            "label": "Google Cloud: vývojářský průvodce a podporované regiony"
          }
        ]
      }
    ],
    "related": [
      {"href": "/blog/claude-sonnet-5-6", "label": "Claude Sonnet 5.6: cena a srovnání s Opusem"},
      {
        "href": "/blog/gemini-titanium",
        "label": "Gemini Titanium: co znamená pro bezpečnost webů"
      },
      {
        "href": "/blog/search-console-ai-overviews-kliky-api",
        "label": "Jak měřit kliknutí z Google AI Overviews a AI Mode"
      }
    ]
  },
  {
    "slug": "search-console-ai-overviews-kliky-api",
    "title": "Jak měřit kliknutí z Google AI Overviews a AI Mode",
    "description": "Search Console API umí měřit kliknutí z AI Overviews a AI Mode. Jak nastavit report, co ukáže GA4 a jak poznat, kterým stránkám se věnovat.",
    "topic": "SEO",
    "date": "2026-12-18",
    "heroImage": "/blog/search-console-ai-overviews-kliky-api.webp",
    "heroAlt": "Schéma toku dat z AI výsledků Googlu přes Search Console do reportu stránek.",
    "ctaLabel": "Chci probrat reporting pro svůj web",
    "intro": "V Search Console vám přibývají zobrazení z AI, ale nevíte, jestli z nich někdo opravdu chodí na web? Od 9. prosince 2026 můžete kliknutí z AI Overviews a AI Mode stáhnout i přes Search Console API. Hodí se to, když sledujete víc webů nebo nechcete každý týden ručně exportovat report. Ukážu, které údaje se dají použít při úpravách webu a kde by vás mohly svést ke špatnému závěru.",
    "sections": [
      {
        "id": "kde-data-najdete",
        "title": "Kde najdete kliknutí z AI výsledků Googlu",
        "paragraphs": [
          "Pokud sledujete jeden web, začněte přímo v Search Console. Otevřete přehled výkonu generativní AI ve Vyhledávání a přepněte tabulku na stránky. Uvidíte, ze kterých URL si uživatelé web otevřeli a které se v AI výsledcích spíš jen zobrazují. Pokud přehled nevidíte, podle Googlu bývá nejčastějším důvodem málo zobrazení. Samo o sobě to neznamená chybu měření ani nulovou viditelnost.",
          "Od 10. prosince 2026 najdete obdobný přehled stránek i v Google Analytics 4, pokud máte Search Console propojenou s webovým datovým streamem. Jsou to pořád data z vyhledávání Googlu: kliknutí, zobrazení a míra prokliku (CTR). Kliknutí z tohoto přehledu není totéž co návštěva nebo nákup změřený v GA4."
        ],
        "links": [
          {
            "href": "https://support.google.com/webmasters/answer/16984139",
            "label": "Google: přehled generativní AI v Search Console"
          },
          {
            "href": "https://support.google.com/analytics/answer/19061024",
            "label": "Google: přehled generativní AI v GA4"
          },
          {
            "href": "https://support.google.com/analytics/answer/9164320?hl=en",
            "label": "Google Analytics: oznámení z 10. prosince 2026"
          }
        ]
      },
      {
        "id": "api-generative-ai",
        "title": "Jak stáhnout AI kliknutí přes Search Console API",
        "paragraphs": [
          "Na začátku prosince byly nové metriky nejdřív v samotné Search Console. Starší návody proto správně popisovaly ruční export jako řešení. Oznámení z 9. prosince situaci změnilo: stejný přehled lze stáhnout přes API.",
          "V existujícím volání searchanalytics.query přidejte do těla požadavku parametr „scope“ s hodnotou „generativeAi“. Pro textové vyhledávání nastavte „type“ na „web“ a pro porovnání vstupních stránek použijte „dimensions“ s hodnotou [„page“]. Vlastní dashboard pak může načítat údaje automaticky; stávající sběr běžného výkonu měnit nemusíte.",
          "Pro první kontrolu zvolte celé období, třeba 1.–30. listopadu 2026. Data jsou podle Googlu dostupná od 18. května 2026. API v tomto režimu podporuje „web“, „webMultimodal“ a „discover“. Pokud web v daném období neměl žádná zobrazení z příslušných AI funkcí, API nevrátí žádné řádky. Chybu přístupu ale nevyhodnocujte jako nulu."
        ],
        "table": {
          "headers": [
            "Co nastavit",
            "Hodnota pro první přehled"
          ],
          "rows": [
            [
              "Období (startDate / endDate)",
              "2026-11-01 až 2026-11-30"
            ],
            [
              "Typ vyhledávání (type)",
              "web"
            ],
            [
              "Rozsah (scope)",
              "generativeAi"
            ],
            [
              "Členění (dimensions)",
              "page"
            ]
          ]
        },
        "links": [
          {
            "href": "https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms",
            "label": "Google Search Central: oznámení a vzor požadavku na API"
          },
          {
            "href": "https://linki.cz/search-console-ai-kliky-api/",
            "label": "Linki: původní test před zpřístupněním metrik v API"
          }
        ]
      },
      {
        "id": "co-report-neukaze",
        "title": "Co v reportu nenajdete",
        "paragraphs": [
          "Nedostanete seznam konkrétních dotazů ani průměrnou pozici. V textovém přehledu nečekejte ani samostatný součet pro AI Overviews a druhý pro AI Mode. Nejste tu v reportu ChatGPT, Perplexity ani aplikace Gemini. Data z pokusných funkcí Search Labs Google nezahrnuje.",
          "Kliknutí z AI funkcí už jsou součástí celkového výkonu vyhledávání. V reportu je proto ukazujte jako podmnožinu, ne jako další návštěvy, které k celkovým kliknutím přičtete. Chcete-li spočítat podíl AI na kliknutích, porovnejte shodné období, typ vyhledávání, zemi a úroveň členění."
        ],
        "links": [
          {
            "href": "https://support.google.com/webmasters/answer/16984139",
            "label": "Google: jaké funkce a údaje přehled zahrnuje"
          }
        ]
      },
      {
        "id": "jak-rozhodnout",
        "title": "Co podle dat upravit na webu",
        "paragraphs": [
          "Začala bych stránkami, které mají opakovaně hodně zobrazení v AI, ale málo kliknutí. Nejprve si položte otázku, jestli má člověk po přečtení odpovědi vůbec důvod stránku otevřít. Jednoduchá odpověď typu „kdy je otevřeno“ může jeho potřebu vyřešit přímo v Googlu. Smysl má doplnit to, co mu pomůže s dalším krokem, třeba přehled výjimek, aktuální ceník s datem ověření nebo srovnání variant.",
          "Příklad: 2 000 zobrazení a 10 kliknutí znamená CTR 0,5 %. To ještě neříká, že stránka potřebuje nový titulek nebo že jí AI vzala návštěvnost. Nejdřív se podívejte na stejnou URL v celkovém výkonu vyhledávání, srovnejte stejná období a prověřte sezónu. Když se AI zobrazení zvyšují a celková zobrazení i kliknutí na téže stránce klesají, je to podnět k bližší kontrole, ne důkaz příčiny.",
          "Do týdenního přehledu bych dala jen URL, zobrazení, kliknutí, CTR a srovnání s minulým obdobím. Nejdřív si vyberte jednu stránku, u které data ukazují opakovaný rozdíl. Udělejte věcnou úpravu, zapište si datum a výsledek vyhodnoťte až s odstupem. Tak zjistíte víc než hromadným přepisováním článků po prvním výkyvu."
        ],
        "links": [
          {
            "href": "https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops",
            "label": "Google: jak rozlišit příčiny poklesu návštěvnosti"
          }
        ]
      }
    ],
    "related": [
      {
        "href": "/blog/seo-optimalizace-webu",
        "label": "Jak připravit web pro Google i AI vyhledávání"
      },
      {
        "href": "/blog/jak-psat-texty-eeat-ai",
        "label": "Jak psát užitečný obsah s pomocí AI"
      }
    ]
  },
  {
    "slug": "gemini-titanium",
    "title": "Gemini Titanium: co znamená pro bezpečnost webů",
    "description": "Google představil Gemini Titanium pro kyberobranu. Zjistěte, kdo k němu má přístup a co zkontrolovat na webu vytvořeném s pomocí AI.",
    "topic": "AI",
    "date": "2026-12-17",
    "heroImage": "/blog/gemini-titanium.webp",
    "heroAlt": "Tři oblasti kontroly webové aplikace: účty, platby a klíče k API.",
    "intro": "Google DeepMind představil Gemini Titanium 16. prosince 2026 jako model pro kybernetickou obranu. Pomáhá bezpečnostním týmům hledat slabiny v softwaru, posuzovat hlášení a navrhovat opravy. Přístup mají schválení partneři Googlu. Jestli vám AI pomohla postavit e-shop nebo klientskou aplikaci, na Titanium čekat nemusíte. Hodně práce udělá už kontrola toho, co který účet smí vidět a měnit.",
    "sections": [
      {
        "id": "dostupnost",
        "title": "Kdo může Gemini Titanium používat",
        "paragraphs": [
          "Google poskytuje přímý přístup schváleným organizacím v programu Fairwind Beacon. Patří mezi ně například provozovatelé kritické infrastruktury a oprávnění poskytovatelé bezpečnostního výzkumu. K 17. prosinci 2026 nejde o veřejnou volbu v běžném Gemini. Samotné předplatné Gemini vám přístup k Titaniu nezajistí.",
          "Google ve svém oznámení uvádí, že během 48hodinového programu pět výzkumníků a výzkumných skupin s pomocí modelu našlo a nahlásilo přes 100 dříve neznámých zranitelností. Nálezy podle firmy procházejí koordinovaným zveřejňováním. Číslo popisuje konkrétní zkoušku Googlu; neříká, s jakou spolehlivostí by model našel chyby na vašem webu."
        ],
        "links": [
          {
            "href": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/",
            "label": "Google DeepMind: oznámení Gemini Titanium"
          },
          {
            "href": "https://deepmind.google/fairwind-program/?hl=cs",
            "label": "Google DeepMind: podmínky programu Fairwind"
          }
        ]
      },
      {
        "id": "kontrola-webu",
        "title": "Co zkontrolovat na vlastním webu už teď",
        "paragraphs": [
          "Představte si e-shop, kde testovací objednávka projde a přijde potvrzovací e-mail. Tím máte ověřeno, že nákup funguje. Pořád ale potřebujete ověřit, že každý zákazník vidí jen svoje objednávky a že o stavu „zaplaceno“ rozhoduje potvrzení platební brány. Zkoušejte to v neveřejné kopii webu s testovacími účty a platbami nanečisto."
        ],
        "bullets": [
          "Přístupy: Sepište, co smí návštěvník, přihlášený zákazník a správce. Ověřte, že pravidla hlídá server. Samotné skrytí tlačítka v prohlížeči nestačí.",
          "Platby: V testovacím režimu projděte nedokončenou i úspěšnou platbu. Ověřte, že se stav objednávky změní až po potvrzení od platební brány.",
          "API klíče a aktualizace: Klíče k placeným službám držte na serveru. Požádejte správce webu o kontrolu verzí knihoven a seznam bezpečnostních aktualizací, které je potřeba nasadit."
        ]
      },
      {
        "id": "kde-zacit",
        "title": "Jak kontrolu zopakovat po každé změně",
        "paragraphs": [
          "Začněte jedním scénářem z vlastního webu, třeba platbou. Napište, co přesně se má stát při úspěchu a co při nedokončené platbě. Až budete mít oba výsledky ověřené, máte konkrétní kontrolu, kterou můžete zopakovat po každé změně objednávkového procesu.",
          "Pro podrobnější kontrolu se dá použít standard OWASP ASVS, který popisuje bezpečnostní požadavky na webové aplikace. Jak bezpečnost zařadit do samotného vývoje, popisuje rámec bezpečného vývoje od NIST."
        ],
        "links": [
          {
            "href": "https://asvs.owasp.org/",
            "label": "OWASP: požadavky na bezpečnost webových aplikací (ASVS)"
          },
          {
            "href": "https://csrc.nist.gov/pubs/sp/800/218/final",
            "label": "NIST: rámec pro bezpečný vývoj softwaru (SSDF)"
          }
        ]
      }
    ],
    "related": [
      {"href": "/blog/claude-opus-5-6", "label": "Claude Opus 5.6: cena, výkon a Claude Code"},
      {
        "href": "/vibecoding",
        "label": "Jak funguje vibe coding"
      },
      {
        "href": "/blog/jak-vytvorit-webovou-aplikaci",
        "label": "Jak vytvořit webovou aplikaci krok za krokem"
      }
    ]
  },
  {
    slug: 'nano-banana-3',
    title: 'Nano Banana 3: úprava jednoho objektu na obrázku v Gemini',
    description: 'Co umí Nano Banana 3 od Googlu: výběr a úprava jednoho objektu, vrstvy, průhledné pozadí a barvy podle HEX kódu. Kde ho najdete a na co si dát pozor.',
    topic: 'AI',
    date: '2026-12-09',
    heroImage: '/blog/nano-banana-3.webp',
    heroAlt: 'Ilustrační schéma úpravy obrázku s AI: výběr jednoho objektu, změna barvy podle HEX kódu a rozložení do vrstev v barvách LinkLady.',
    ctaLabel: 'Chci zapojit AI do tvorby obsahu',
    intro: 'Necháte si v Gemini vygenerovat obrázek k příspěvku a skoro všechno sedí. Jen hrnek v ruce má špatnou barvu a nápis na ceduli je s chybou. Dosud to obvykle znamenalo generovat znovu a doufat, že se nerozbije zbytek scény. Google 8. 12. 2026 vydal Nano Banana 3, který míří právě na tenhle problém: vyberete jednu věc na obrázku a změníte jen ji.',
    sections: [
      {
        id: 'co-je-nano-banana-3',
        title: 'Co je Nano Banana 3 a čím se liší od předchozích verzí',
        paragraphs: [
          'Nano Banana je přezdívka obrazového modelu v Gemini, tedy části, která kreslí a upravuje obrázky. Verze Pro vyšla v listopadu 2025 a soustředila se hlavně na kvalitu a čitelný text v obrázcích. Trojka posouvá důraz jinam: od generování celého obrázku k přesným úpravám po malých krocích.',
          'Google ho ve svém oznámení označuje za svůj nejpřesnější obrazový model. Prakticky to znamená, že model lépe rozpozná jednotlivé objekty na obrázku a umí s nimi pracovat zvlášť.',
        ],
      },
      {
        id: 'uprava-jednoho-objektu',
        title: 'Úprava jednoho objektu bez překreslení celé scény',
        paragraphs: [
          'V podporovaných aplikacích, například v Gemini, označíte objekt, který chcete změnit: klepnete na něj, obtáhnete ho tahem prstu nebo ho popíšete slovy. Model pak upraví jen vybranou část a zbytek scény nechá být. Gemini k tomu dostalo nové editační prostředí, které objekty na obrázku samo najde a nabídne k výběru.',
          'Už nemusíte generovat celý obrázek znovu jen proto, že se vám nelíbí jedna drobnost. A to je pro tvorbu obsahu zásadní. Oprava jedné drobnosti už nemusí znamenat další várku pokusů.',
        ],
      },
      {
        id: 'co-dalsiho-umi',
        title: 'Co dalšího Nano Banana 3 přináší',
        paragraphs: [
          'Kromě výběru objektů Google uvádí několik funkcí, které se hodí hlavně při práci na webu a sociálních sítích:',
        ],
        bullets: [
          'Rozložení obrázku do vrstev: pozadí, objekty a text zvlášť. Model doplní i to, co bylo za objektem schované.',
          'Průhledné pozadí: samolepky, ikony a loga, případně odstranění pozadí z hotového obrázku.',
          'Barvy podle HEX kódu a styl písma podle názvu fontu, což se hodí pro barvy značky.',
          'Export do SVG s upravitelným textem, zatím v API a v nástroji Google Flow.',
          'Stejná postava nebo produkt napříč více obrázky a jednotný styl podle několika referenčních obrázků.',
          'Úpravy v několika krocích za sebou, při kterých se předchozí změny neztrácejí.',
          'Lepší text v obrázcích včetně překladu nápisů v hotové grafice.',
          'Výstup v rozlišení 1K a 2K s možností zvětšení až na 4K a 8K.',
        ],
        links: [{ href: 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/', label: 'Google: oznámení Nano Banana 3' }],
      },
      {
        id: 'kde-ho-najdete',
        title: 'Kde Nano Banana 3 najdete a kolik stojí',
        paragraphs: [
          'Google model zpřístupňuje postupně po celém světě od 8. 12. 2026. Pokud ho ve svém účtu ještě nevidíte, nejspíš na vás zatím nedošla řada. Některé funkce jsou podle Googlu v určitých produktech jen pro uživatele od 18 let.',
        ],
        table: {
          headers: ['Kde', 'Pro koho', 'Poznámka'],
          rows: [
            ['Aplikace Gemini, Vyhledávání Google, Gemini Notebook', 'Všichni', 'Základní cesta, jak si model vyzkoušet zdarma'],
            ['Google Dokumenty, Prezentace, Disk a aplikace Google Pics', 'Předplatitelé Google AI Pro a Ultra', 'Úpravy obrázků přímo v dokumentech'],
            ['Google Flow, Adobe, Figma Weave, Comfy', 'Tvůrci a grafici', 'Ve Flow export do SVG, pro AI Pro a Ultra další nástroje'],
            ['Gemini API, Google AI Studio, Antigravity', 'Vývojáři', 'Placený přístup, podle zpráv od 0,034 USD za obrázek v rozlišení 1K'],
          ],
        },
      },
      {
        id: 'k-cemu-se-hodi',
        title: 'K čemu se hodí na webu a v marketingu',
        paragraphs: [
          'Hodí se hlavně tam, kde jeden obrázek potřebujete v několika variantách nebo kde často opravujete drobnosti. Pár situací, ve kterých má smysl ho vyzkoušet:',
        ],
        bullets: [
          'Grafika k příspěvkům a článkům: oprava jednoho detailu místo nového generování.',
          'Barvy podle značky: přebarvení objektu přesně podle HEX kódu z brand manuálu.',
          'Ikony a ilustrace na web s průhledným pozadím, bez další práce v grafickém programu.',
          'Jazykové verze: přeložení nápisů v hotové grafice pro českou a německou verzi webu.',
          'Série příspěvků se stejnou postavou nebo produktem, aby obrázky působily jednotně.',
        ],
      },
      {
        id: 'na-co-si-dat-pozor',
        title: 'Na co si dát pozor',
        paragraphs: [
          'Každý obrázek vytvořený nebo upravený tímto modelem nese neviditelný vodoznak SynthID a údaje C2PA Content Credentials. Původ obrázku se dá ověřit v Gemini, ve Vyhledávání Google nebo v nástroji SynthID Detector. Počítejte s tím, že úprava pomocí AI je dohledatelná.',
          'U fotek skutečných produktů měňte jen to, co odpovídá realitě. Přebarvit hrnek na barvu, kterou ve skutečnosti neprodáváte, je cesta k reklamacím a nedůvěře. A i když Google slibuje úpravy bez zásahu do zbytku scény, výsledek vždy zkontrolujte celý, hlavně okraje upraveného objektu a text.',
        ],
        links: [
          { href: '/blog/jak-psat-texty-eeat-ai', label: 'Jak psát texty na web s AI podle E-E-A-T' },
          { href: '/blog/automaticka-sprava-socialnich-siti', label: 'Automatická správa sociálních sítí: co zvládne AI a co ne' },
        ],
      },
      {
        id: 'zdroje',
        title: 'Odkud jsou informace v článku',
        paragraphs: [
          'Funkce a dostupnost jsem 9. 12. 2026 ověřila v oficiálním oznámení Googlu. Cenu za použití přes API uvádějí technologické weby, Google ji v oznámení nezmiňuje. Model se zpřístupňuje postupně, takže se dostupnost v Česku může během prvních týdnů měnit.',
        ],
        links: [
          { href: 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/', label: 'Google: Nano Banana 3 brings precise creative control to your images' },
          { href: 'https://techcrunch.com/2026/12/08/googles-new-image-model-nano-banana-3-brings-non-destructive-editing-chops-with-support-for-layers/', label: 'TechCrunch: Nano Banana 3 adds layers' },
          { href: 'https://thenextweb.com/news/google-nano-banana-3-image-model-layers-object-editing', label: 'The Next Web: Nano Banana 3 lets you edit one object' },
        ],
      },
    ],
    related: [
      { href: '/blog/canva-cora', label: 'Canva Cora: AI asistent, který připraví celý projekt' },
      { href: '/blog/automaticka-sprava-socialnich-siti', label: 'Automatická správa sociálních sítí: co zvládne AI a co ne' },
      { href: '/sluzby/ai-automatizace', label: 'AI a automatizace pro firmy' },
    ],
  },
  {
    slug: 'canva-cora',
    title: 'Canva Cora: AI asistent, který připraví celý projekt',
    description: 'Co je Canva Cora, nový AI asistent v Canvě od 8. 12. 2026: celý projekt z jednoho zadání, upravitelné výstupy a práce se značkou. Dostupnost a limity.',
    topic: 'AI',
    date: '2026-12-09',
    heroImage: '/blog/canva-cora.webp',
    heroAlt: 'Ilustrační schéma práce AI asistenta: jeden brief, návrh od AI a balíček upravitelných výstupů k semináři v barvách LinkLady.',
    ctaLabel: 'Chci probrat AI v marketingu',
    intro: 'Připravujete seminář. Potřebujete prezentaci, pracovní list, pozvánku a příspěvky na sítě, takže v Canvě otevřete čtyři prázdné návrhy a skládáte je jeden po druhém. Canva 8. 12. 2026 představila Coru, AI asistenta, kterému místo toho zadáte jeden dobře připravený brief. Cora z něj podle Canvy připraví první verzi celého balíčku a všechno zůstane upravitelné.',
    sections: [
      {
        id: 'co-je-cora',
        title: 'Co je Canva Cora',
        paragraphs: [
          'Cora je nová generace Canva AI a v účtech uživatelů ji nahrazuje. Na rozdíl od běžného generátoru obrázků nebo textů pracuje jako jeden AI agent napříč celou Canvou a umí převzít celý kreativní projekt.',
          'Podstatné je, že výstupy nejsou obrázky „natvrdo“. Všechno, co Cora vytvoří, je běžný návrh v Canvě. Kterýkoli prvek můžete upravit ručně, nebo o úpravu požádat Coru. Starší konverzace s Canva AI se při prvním otevření Cory propojí.',
        ],
      },
      {
        id: 'co-cora-umi',
        title: 'Co Cora umí',
        paragraphs: [
          'Podle Canvy a prvních zpráv z oznámení zvládne Cora tohle:',
        ],
        bullets: [
          'Připravit dokumenty, prezentace, tabulky, grafy, plakáty i webové stránky.',
          'Navrhovat podle zvoleného stylu, podle staršího návrhu nebo podle vaší značky.',
          'Čerpat z propojených aplikací: Slack, Salesforce, Gmail a Notion.',
          'Pracovat dál v cloudu Canvy, i když zavřete notebook a děláte něco jiného.',
          'Přizvat do rozpracovaného projektu kolegy, kteří na něm můžou dál stavět.',
        ],
      },
      {
        id: 'proc-me-to-zajima',
        title: 'Proč mě to zajímá: od úkolů k celým projektům',
        paragraphs: [
          'Posouváme se od zadávání jednotlivých úkolů k zadávání celých projektů. A to je velký rozdíl. Dosud jste AI v Canvě žádali o jeden obrázek, jeden text nebo jednu prezentaci a výsledky pak ručně skládali dohromady. Cora má celý projekt držet pohromadě.',
          'Tohle bych opravdu vyzkoušela. Výsledek bude podle mě stát hlavně na zadání. Následující brief je modelový příklad, nikoli výstup z vlastního testu:',
        ],
        table: {
          headers: ['Co do briefu napsat', 'Příklad pro seminář'],
          rows: [
            ['Cíl', 'Půldenní seminář o SEO pro malé firmy, chci naplnit 20 míst'],
            ['Pro koho', 'Majitelé živností a malých e-shopů, bez technických znalostí'],
            ['Výstupy', 'Prezentace na 20 snímků, pracovní list A4, pozvánka, 3 příspěvky na Facebook a LinkedIn'],
            ['Značka a tón', 'Moje barvy a písmo z brand kitu, srozumitelně a bez žargonu'],
            ['Termín a podklady', 'Datum, místo, cena a osnova semináře v bodech'],
          ],
        },
      },
      {
        id: 'dostupnost-a-tarify',
        title: 'Dostupnost a tarify: zdarma i v placené Canvě',
        paragraphs: [
          'Cora je dostupná v bezplatném i v placených tarifech. AI nástroje v Canvě se dělí na úrovně Standard, Premium a Ultra, které čerpají ze společného měsíčního limitu. Jeho velikost závisí na tarifu a náročnější úlohy ho spotřebují rychleji. Úroveň Ultra je jen v placených tarifech. Kolik práce s Corou se do jednotlivých limitů vejde, Canva zatím nezveřejnila.',
          'Coru najdete na úvodní stránce Canvy nebo pod tlačítkem C vlevo nahoře v editoru. Canva ji podle svého oznámení zpřístupňuje postupně po celém světě a přístup bude během následujících týdnů rozšiřovat. Pokud ji ve svém účtu ještě nevidíte, můžete se přímo v Canvě přihlásit do čekací listiny. Některé zprávy uvádějí, že spuštění začalo jen v několika zemích, takže v Česku může chvíli trvat.',
        ],
        links: [{ href: 'https://www.canva.com/pricing/', label: 'Canva: tarify a AI limity' }],
      },
      {
        id: 'proc-canva-ai-prestavela',
        title: 'Proč Canva svou AI postavila znovu',
        paragraphs: [
          'Cora navazuje na Canva AI 2.0 z dubna 2026, která skládala práci z více než desítky specializovaných agentů a opírala se o drahé modely třetích stran. Provozní ředitel Canvy Cliff Obrecht pro Fortune přiznal, že kvalita tehdy nebyla dostatečná a firma spuštění uspěchala.',
          'Cora proto běží na vlastních modelech Canvy a pracuje přímo s jejím interním formátem návrhů. Canva tvrdí, že je provoz o 90 % levnější než u dubnové verze. Jde o údaj samotné Canvy, nezávisle zatím ověřený není.',
        ],
      },
      {
        id: 'na-co-si-dat-pozor',
        title: 'Na co si dát pozor',
        bullets: [
          'Berte výstup jako první verzi. Fakta, ceny, data a texty vždy zkontrolujte, u češtiny zvlášť pečlivě.',
          'Promyslete, k čemu Coru připojíte. Propojení s Gmailem nebo Notionem znamená, že k těmto datům získá přístup.',
          'Zkontrolujte nastavení soukromí. Canva uvádí, že obsah zákazníků nepoužije ke zlepšování AI, pokud to nastavení nepovolí. Business a Enterprise mají správu AI pro celou organizaci.',
          'Počítejte s omezenými právy. Výtvory jsou vaše, ale na AI návrhy nemusíte mít výhradní práva a Canva nezaručuje, že výstup lze bez rizika použít, hlavně když se podobá existujícím dílům.',
        ],
        paragraphs: [
          'AI asistent přípravu zrychlí, ale za to, co nakonec zveřejníte nebo pošlete klientům, odpovídáte vy. Před ostrým použitím proto myslete na tohle:',
        ],
        links: [
          { href: '/ai-agent', label: 'AI agent: jak funguje a kdy ho využít' },
          { href: '/blog/jak-psat-texty-eeat-ai', label: 'Jak psát texty na web s AI podle E-E-A-T' },
        ],
      },
      {
        id: 'zdroje',
        title: 'Odkud jsou informace v článku',
        paragraphs: [
          'Funkce, přístup, ochranu soukromí a práva k výstupům jsem 9. 12. 2026 ověřila na produktové stránce Cory a v jejích častých dotazech, tarify na ceníku Canvy. Údaje o nákladech a pozadí přestavby pocházejí z rozhovorů Canvy s TechCrunch a Fortune. Cora se zpřístupňuje postupně a Canva limity pro jednotlivé tarify zatím neupřesnila, takže se údaje mohou v dalších týdnech změnit.',
        ],
        links: [
          { href: 'https://www.canva.com/canva-cora/', label: 'Canva: Cora a časté dotazy' },
          { href: 'https://techcrunch.com/2026/12/08/canva-launches-cora-a-new-ai-assistant-after-layoffs-and-slowing-growth/', label: 'TechCrunch: Canva launches Cora' },
          { href: 'https://fortune.com/2026/12/08/canva-jumped-the-gun-ai-cora-relaunch/', label: 'Fortune: Canva rebuilds its AI strategy around Cora' },
          { href: 'https://siliconangle.com/2026/12/08/canva-unveils-cora-rebuilding-its-agentic-ai-platform-from-the-ground-up/', label: 'SiliconANGLE: Canva unveils Cora' },
        ],
      },
    ],
    related: [
      { href: '/blog/claude-3d-builds', label: 'Claude 3D Builds: tvorba a tisk 3D modelů' },
      { href: '/blog/nano-banana-3', label: 'Nano Banana 3: úprava jednoho objektu na obrázku v Gemini' },
      { href: '/blog/automaticka-sprava-socialnich-siti', label: 'Automatická správa sociálních sítí: co zvládne AI a co ne' },
      { href: '/sluzby/ai-automatizace', label: 'AI a automatizace pro firmy' },
    ],
  },
  {
    slug: 'automaticky-strih-videa',
    title: 'Automatický střih videa: vlastní nástroj a možnosti využití',
    description: 'Jak stavím video-studio s Google Antigravity a Remotion skills: střih videa ze složky, použité nástroje a plán automatického publikování.',
    topic: 'AI',
    date: '2026-11-22',
    intro: 'Natočím záběry, přesunu je do složky a dál už chci nechat pracovat počítač. Na MacBooku proto stavím video-studio pomocí Google Antigravity a nainstalovaných skills. Střih teď zkouším a ladím, automatické publikování mám v plánu jako další krok. Tady ukážu, jak jsem se k tomu dostala a co používám.',
    heroImage: '/blog/automaticky-strih-videa.webp',
    heroAlt: 'Ilustrační schéma automatického střihu: zdrojové video, zpracování a krátká videa pro sociální sítě v barvách LinkLady.',
    ctaLabel: 'Chci automatizovat střih svých videí',
    sections: [
      {
        id: 'proc-vlastni-nastroj',
        title: 'Proč jsem si vytvořila vlastní nástroj na střih videa',
        paragraphs: [
          'Při natáčení mě baví hledat dobré záběry. Méně už mě láká pokaždé opakovat stejné kroky při jejich zpracování. Tak vznikl nápad na vlastní video-studio: nahraju materiál do složky a připravený postup se postará o rutinní část střihu. Zatím si ho stavím a zkouším na vlastním počítači. Není to aplikace, kterou si dnes může kdokoliv stáhnout.',
          'A proč právě Google Antigravity? Mám ji dostupnou v rámci placeného Google tarifu a skoro jsem ji nepoužívala. Tak jsem si řekla: místo pořizování dalšího nástroje zkusím nejdřív pořádně využít ten, který už mám. To ovšem neznamená, že je Antigravity zdarma pro všechny; dostupnost závisí na tarifu a další služby mohou být placené.',
          'Automatizace mi má ubrat opakované klikání, ne rozhodovat o každém záběru místo mě. I když počítač připraví sestřih, chci si zkontrolovat návaznost scén, hudbu a to, jestli celé video divákovi něco říká.',
        ],
      },
      {
        id: 'moje-video-studio',
        title: 'Konkrétní technologie: video-studio, FFmpeg, Remotion a skills',
        paragraphs: [
          'Základem mého pracovního postupu je vlastní hlavní skill video-studio. Má řídit výrobu od prozkoumání složky se zdrojovými videi přes přípravu scénáře až po zpracování, animace, titulky a kontrolu podle Brand Kitu. Ve svém návrhu používám FFmpeg pro práci s reálnými klipy, Remotion pro programované video kompozice a počítám i s edge-tts pro český hlasový doprovod.',
          'Nainstalovala jsem si také balík 13 Remotion skills. Některé řeší titulky, jiné animované mapy nebo export. V tabulce jsou ty, které mám zachycené na screenshotu. Ne všechny už jsem stihla vyzkoušet na hotovém videu.',
        ],
        table: {
          headers: ['Skill nebo technologie', 'K čemu má sloužit'],
          rows: [
            ['video-studio', 'Vlastní hlavní produkční postup ze složky až po kontrolu výstupu'],
            ['FFmpeg', 'Střih a zpracování skutečných video souborů'],
            ['Remotion', 'Animace, grafika a skládání video kompozic'],
            ['edge-tts', 'Případný český hlasový doprovod'],
            ['remotion-best-practices', 'Pravidla a postupy pro tvorbu videí'],
            ['remotion-create', 'Zakládání video projektů a kompozic'],
            ['remotion-captions', 'Dynamické titulky se zvýrazňováním slov'],
            ['remotion-maps', 'Cestovatelské mapy, trasy a body zájmu'],
            ['remotion-multimedia', 'Práce se zvukem, hudbou, fotografiemi a videi'],
            ['remotion-markup', 'Grafické karty, texty a informační boxy'],
            ['remotion-render', 'Export MP4 videa a PNG obrázků'],
          ],
        },
      },
      {
        id: 'video-ze-slozky-az-na-site',
        title: 'Co chci automatizovat: natočení, složka, sestřih a nakonec publikování',
        paragraphs: [
          'Chci se dostat do bodu, kdy po natáčení jen přesunu soubory do složky. Video-studio podle připraveného postupu sestříhá záběry a já zkontroluji výsledek. Právě tenhle krok teď v Antigravity stavím a testuji na vlastním materiálu.',
          'Až bude střih spolehlivý, chtěla bych navázat automatickým nahráváním na sociální sítě. To ještě hotové nemám. Předtím musím vyřešit kontrolu videa, přístup k účtům, možnosti publikování přes oficiální API a také to, co se stane, když nahrání selže.',
        ],
        bullets: [
          '1. Natočím záběry a uložím je do připravené složky.',
          '2. Můj nástroj má z materiálu připravit sestřih a potřebné výstupy.',
          '3. Zkontroluji obraz, zvuk, případné titulky, hudbu a výsledek.',
          '4. V další fázi přidám schvalování, plánování a publikování tam, kde to platforma podporuje.',
        ],
        links: [{ href: '/blog/automaticka-sprava-socialnich-siti', label: 'Navazující téma: automatická správa sociálních sítí' }],
      },
      {
        id: 'co-je-automaticky-strih',
        title: 'Co znamená automatický střih videa a jak do něj vstupuje AI',
        paragraphs: [
          'Automatický střih videa je proces, ve kterém software provede předem definované úpravy za vás. Může pracovat podle jasných pravidel, například požadovaného formátu nebo délky záběrů. Umělá inteligence přidává možnosti analýzy zvuku, řeči či obrazového obsahu. Nejde ale o totéž: automatizace může fungovat i bez AI.',
          'Příkladem existujícího řešení je funkce Auto Cut v CapCutu. Podle jeho oficiální dokumentace dokáže sestřih navrhnout podle řeči, scénáře nebo hudebního rytmu. Funkce se může lišit podle zařízení, regionu a verze aplikace. U vlastního nástroje lze naopak určit, které kroky se mají skutečně provádět a které zůstanou ruční.',
        ],
        links: [{ href: 'https://www.capcut.com/cs-cz/help/auto-cut-in-capcut', label: 'Zdroj: oficiální popis funkce Auto Cut v CapCutu' }],
      },
      {
        id: 'postup-zpracovani',
        title: 'Jak může vypadat automatické zpracování videa',
        paragraphs: [
          'Než začnu cokoliv programovat, sepíšu si běžný postup: odkud přichází video, co se s ním opakuje, jak má vypadat výsledek a kdo ho schválí. Teprve potom vybírám vhodné nástroje. To je důležité zejména u lidí, kteří pravidelně připravují Reels, Shorts, rozhovory nebo jednoduché firemní reportáže.',
          'Modelový pracovní postup může mít čtyři kroky. Nejde o výčet již ověřených funkcí mého současného programu; konkrétní automatické kroky se vždy odvíjejí od zadání a zkoušky na reálném materiálu.',
        ],
        bullets: [
          '1. Vstup: načtení videa, zadání cílového formátu a požadované délky.',
          '2. Zpracování: aplikace provede vybrané opakované operace nebo navrhne místa střihu.',
          '3. Kontrola: člověk posoudí návaznost, zvuk, titulky, hudbu i případné chyby.',
          '4. Export: vznikne soubor pro zvolený kanál nebo další dokončení v editoru.',
        ],
      },
      {
        id: 'co-lze-automatizovat',
        title: 'Které části střihu se vyplatí automatizovat',
        paragraphs: [
          'Každý typ videa potřebuje jiný proces. U mluveného videa mohou být užitečné pauzy a titulky, u cestovatelského videa zase formát a pořadí klipů. Následující tabulka ukazuje možné funkce automatizace, nikoli seznam všeho, co už můj lokální nástroj umí.',
        ],
        table: {
          headers: ['Činnost', 'Co může software udělat', 'Co je potřeba zkontrolovat'],
          rows: [
            ['Pauzy a ticho', 'Označit nebo odstranit vybrané úseky', 'Zda střih nepůsobí nepřirozeně'],
            ['Rozdělení záznamu', 'Vytvořit klipy podle pravidel či detekovaných scén', 'Návaznost a význam jednotlivých záběrů'],
            ['Titulky', 'Připravit přepis nebo časování textu', 'Jména, češtinu a správnost údajů'],
            ['Formát videa', 'Připravit svislé nebo vodorovné rozměry', 'Ořez obličejů a důležitého obsahu'],
            ['Export', 'Nastavit rozlišení a pojmenování souboru', 'Kvalitu, zvuk a velikost výsledku'],
          ],
        },
      },
      {
        id: 'hotovy-editor-nebo-vlastni-reseni',
        title: 'Hotový AI video editor, nebo vlastní automatizace?',
        paragraphs: [
          'Pokud upravujete pár videí měsíčně, pravděpodobně bude rychlejší použít hotový editor. Na trhu jsou například CapCut, Descript či nástroje zaměřené na výběr krátkých klipů. Vlastní řešení začne dávat smysl v okamžiku, kdy se opakují stejné kroky, formáty nebo pravidla a dostupné programy vás nutí k ručním obcházení.',
        ],
        table: {
          headers: ['Otázka', 'Hotový editor', 'Automatizace na míru'],
          rows: [
            ['Začátek práce', 'Obvykle rychlé spuštění', 'Nejdřív analýza postupu a test'],
            ['Přizpůsobení', 'Podle nabídky funkcí', 'Podle konkrétních pravidel'],
            ['Pořizovací náklady', 'Tarif nebo licence podle nástroje', 'Individuální vývoj a případný provoz'],
            ['Opakované zpracování', 'Podle možností konkrétní aplikace', 'Možnost navrhnout vlastní dávkový postup'],
            ['Kontrola výstupu', 'Stále potřebná', 'Stále potřebná'],
          ],
        },
      },
      {
        id: 'vyuziti',
        title: 'Kde může automatický střih pomoci',
        paragraphs: [
          'Praktické využití vidím hlavně tam, kde vznikají podobná videa pravidelně. Představte si malý e-shop, který několikrát týdně natáčí produkty, nebo firmu, která z delšího rozhovoru připravuje krátké ukázky. V takovém případě stojí za to ověřit, kolik času spotřebují opakované operace a zda se vyplatí jejich zjednodušení.',
        ],
        bullets: [
          'Reels a TikTok: příprava formátu a opakovatelných výstupů pro krátká videa.',
          'YouTube Shorts: rozdělení delšího materiálu na klipy pro další editaci.',
          'Podcasty a rozhovory: pomoc s pauzami, přepisem a výběrem pasáží.',
          'Cestovatelská videa: sjednocení exportu a práce s větším množstvím záběrů.',
          'Firemní videa: pravidelný formát se stejnou strukturou a grafickými prvky.',
        ],
        links: [{ href: '/blog/automaticka-sprava-socialnich-siti', label: 'Jak na střih navazuje automatizace správy sociálních sítí' }],
      },
      {
        id: 'technologie-a-dovednosti',
        title: 'Jaké dovednosti při vývoji využívám',
        paragraphs: [
          'Při návrhu automatizace se opírám o zkušenosti s vývojem webových aplikací, prací s daty a online marketingem. Vlastní projekt mi umožňuje vyzkoušet Google Antigravity a Remotion skills, které jsem chtěla lépe využít. Pro klienta ale technologie vybírám podle vstupních souborů, zabezpečení, možností nástrojů a nákladů na provoz.',
        ],
        bullets: [
          'Vývoj vlastních nástrojů a webových aplikací.',
          'AI nástroje pro práci s obsahem a textem.',
          'Make.com a navazování automatizačních kroků.',
          'Datové workflow, kontrola výstupů a propojení nástrojů.',
          'SEO, obsahový marketing a příprava videí pro sociální sítě.',
        ],
        links: [{ href: '/sluzby/ai-automatizace', label: 'AI automatizace a vlastní nástroje na míru' }, { href: '/sluzby/webove-aplikace', label: 'Vývoj webových aplikací' }],
      },
      {
        id: 'bezpecnost-a-limity',
        title: 'Na co dát pozor před automatizací',
        paragraphs: [
          'Video často obsahuje tváře, hlasy nebo interní firemní materiály. Před nasazením proto řeším, zda se soubory zpracovávají lokálně, nebo se posílají do externí služby, jak dlouho se uchovávají a kdo k nim má přístup. U hudby, obrázků a použitých záběrů je potřeba ošetřit také licence a práva k publikování.',
          'Automatizace by měla mít možnost náhledu, opravy a bezpečného opakování zpracování. Výsledek nemusí být pokaždé stejně dobrý. Proto raději nejdřív vyzkouším konkrétní typ materiálu, než slibovat procenta úspory, která ještě nejsou změřená.',
        ],
      },
      {
        id: 'jak-probiha-spoluprace',
        title: 'Jak bych vám automatizaci střihu vytvořila',
        paragraphs: [
          'Začala bych krátkou ukázkou vašeho současného postupu a několika zdrojovými videi. Společně určíme, co má zůstat pod lidskou kontrolou a které kroky se opakují. Pak navrhnu nejmenší funkční řešení, otestujeme ho a teprve podle výsledků rozhodneme, zda má smysl rozšíření.',
          'Nemusí vzniknout další velká aplikace. Někdy stačí menší nástroj pro počítač, jindy propojení stávajícího editoru s automatizačním postupem. Cenu a způsob předání stanovím až podle skutečného zadání.',
        ],
        bullets: [
          'Pošlete mi typ videí, jejich přibližný počet a formát požadovaného výstupu.',
          'Popište jeden opakující se krok, který vám bere nejvíc času.',
          'Navrhnu možnosti automatizace a otestujeme je na vzorku.',
          'Připravím nástroj nebo workflow na míru a domluvíme jeho údržbu.',
        ],
        links: [{ href: '/kontakt', label: 'Poptat vlastní nástroj na automatický střih videa' }],
      },
      {
        id: 'faq',
        title: 'Časté otázky k automatickému střihu videa',
        paragraphs: [
          'Umí AI sestříhat celé video bez kontroly? U některých jednoduchých formátů může připravit použitelný první sestřih. Důležité scény, význam sdělení, licence a správnost titulků je ale vhodné ověřit.',
          'Musím nahrávat videa do cloudu? Nemusíte vždy. Záleží na použité technologii. U citlivého materiálu stojí za to posoudit lokální zpracování a pravidla ukládání souborů.',
          'Vytvoříte mi podobný nástroj? Ano, mohu navrhnout a vyvinout automatizaci na míru podle konkrétního typu videí. Nejprve ověříme technickou proveditelnost a rozsah.',
        ],
        links: [{ href: '/kontakt', label: 'Napište mi, jaká videa zpracováváte' }],
      },
    ],
    related: [
      { href: '/sluzby/ai-automatizace', label: 'Automatizace pracovních postupů pomocí AI' },
      { href: '/sluzby/webove-aplikace', label: 'Vývoj vlastních aplikací' },
      { href: '/blog/automaticka-sprava-socialnich-siti', label: 'Automatická správa sociálních sítí' },
    ],
  },
  {
    slug: 'automaticka-sprava-socialnich-siti',
    title: 'Automatická správa sociálních sítí: co zvládne AI a co ne',
    description: 'Jak automatizovat příspěvky na Instagram, Facebook a další sítě? Srovnání plánovačů, AI nástrojů a automatizace na míru včetně ukázky workflow.',
    topic: 'AI',
    date: '2026-11-22',
    intro: 'Video je sestříhané. Jenže práce nekončí: ještě napsat popisek, vybrat správný formát, naplánovat zveřejnění a zkontrolovat výsledek. Co z toho může udělat automatizace? Porovnám hotové plánovače s vlastním řešením a ukážu, proč chci střih časem propojit i s publikováním.',
    heroImage: '/blog/automaticka-sprava-socialnich-siti.webp',
    heroAlt: 'Ilustrační schéma správy sociálních sítí: návrhy příspěvků, schválení a publikační kalendář v barvách LinkLady.',
    ctaLabel: 'Chci vlastní automatizaci sociálních sítí',
    sections: [
      {
        id: 'co-znamena-automaticka-sprava',
        title: 'Co je automatická správa sociálních sítí',
        paragraphs: [
          'Pro někoho znamená automatická správa jen naplánovat deset hotových příspěvků. Jiný by chtěl vložit nový článek na web a za chvíli mít připravené texty pro Instagram, Facebook i LinkedIn. To už je jiná práce. S plánováním většinou pomůže hotový nástroj, u přípravy obsahu ze zdrojů firmy je často potřeba propojit víc systémů.',
          'AI například připraví tři různé popisky k jednomu videu. Automatizace je uloží do kalendáře, označí jako návrhy a předá ke schválení. Člověk pak zkontroluje fakta, tón značky i použitý obrázek. Samotné zveřejnění se může spustit až po schválení nebo podle předem dohodnutých pravidel.',
        ],
      },
      {
        id: 'co-automatizovat',
        title: 'Které činnosti lze automatizovat a co ponechat člověku',
        paragraphs: [
          'Ne všechno bych nechala na automatu. Přesun souboru nebo plánování termínu je jiná věc než rozhodnutí, co má firma svým zákazníkům říkat. V tabulce je vidět, co může běžet podle pravidel a u čeho se vyplatí lidská kontrola.',
        ],
        table: {
          headers: ['Krok', 'Možná automatizace', 'Důležitá kontrola'],
          rows: [
            ['Nápady na obsah', 'Shromáždění témat z vlastního webu a podkladů', 'Relevance pro zákazníky a cíle firmy'],
            ['Text příspěvku', 'AI návrh různých variant pro jednotlivé sítě', 'Fakta, značka, tón a případné sliby'],
            ['Obrázek nebo video', 'Příprava podkladu a rozměrů pro kanál', 'Licence, titulky a vizuální kvalita'],
            ['Schvalování', 'Předání návrhu odpovědné osobě', 'Kdo smí dát souhlas se zveřejněním'],
            ['Publikace', 'Naplánování přes podporované rozhraní', 'Oprávnění účtu, formát a stav odeslání'],
            ['Reporting', 'Stažení dostupných metrik do přehledu', 'Správné období a význam ukazatelů'],
          ],
        },
      },
      {
        id: 'planovac-nebo-vlastni-nastroj',
        title: 'Stačí Meta Business Suite, Buffer nebo je potřeba vlastní systém?',
        paragraphs: [
          'Pokud spravujete hlavně Facebook a Instagram a potřebujete pouze plánovat příspěvky, nejdřív bych prověřila Meta Business Suite. Pro obsah rozdělený mezi více sítí lze zvážit například Buffer, který kombinuje přípravu příspěvků, kalendář, analytiku a AI asistenta. Konkrétní funkce se mění podle kanálu a tarifu.',
          'Vlastní automatizaci bych nestavěla jen proto, abych vytvořila další kalendář. Má hodnotu, pokud opakovaně kopírujete stejné podklady, schvaluje více lidí, čerpáte data z interního systému nebo potřebujete návaznost na články, produktový katalog či firemní dashboard.',
        ],
        table: {
          headers: ['Situace', 'První rozumná volba', 'Kdy uvažovat o vývoji'],
          rows: [
            ['Pár příspěvků týdně na Facebook a Instagram', 'Meta Business Suite', 'Až při potřebě dalších propojení'],
            ['Více sítí a plánovací kalendář', 'Buffer nebo podobný plánovač', 'Když workflow přesahuje jeho možnosti'],
            ['Obsah vzniká z článků, e-shopu či databáze', 'Ověřit hotové integrace', 'Když chybí potřebná logika a schvalování'],
            ['Více klientů a vlastní postup agentury', 'Týmový plánovač a šablony', 'Pro konkrétní kontrolní či datovou nadstavbu'],
          ],
        },
        links: [{ href: 'https://buffer.com/', label: 'Zdroj: oficiální přehled funkcí Bufferu' }, { href: 'https://www.facebook.com/business/tools/meta-business-suite', label: 'Meta Business Suite: informace od provozovatele' }],
      },
      {
        id: 'modelovy-priklad',
        title: 'Modelový příklad: z nového článku vzniknou tři příspěvky',
        paragraphs: [
          'Představte si menší firmu, která na web každý týden publikuje jeden odborný článek. Dnes z něj správce ručně vybírá důležité informace, přepisuje text pro každou síť, dohledává fotografii, posílá návrh ke schválení a pak vše znovu vkládá do plánovače.',
          'Navržená automatizace může hlídat nový článek, vytvořit návrh krátkého příspěvku pro Facebook, výstižný text k obrázku na Instagram a odbornější verzi pro LinkedIn. Všechny návrhy se uloží do přehledu a čekají na schválení. Teprve schválené položky se předají podporovanému publikačnímu nástroji. Jde o příklad možného řešení, nikoli o již hotovou realizaci pro klienta.',
          'Přesně tímto směrem chci pokračovat i u svého video-studia. V Antigravity teď řeším střih videí ze složky pomocí vlastního skillu a Remotion skills. Až bude fungovat spolehlivě, přijde na řadu napojení na sociální sítě. Publikování zatím automatické nemám.',
        ],
        bullets: [
          '1. Nový článek na webu spustí přípravu návrhů.',
          '2. AI vytvoří různé texty pro jednotlivé sítě z ověřeného podkladu.',
          '3. Správce upraví fakta, vizuály, odkazy a příspěvky schválí.',
          '4. Plánovač zveřejní obsah podle nastaveného kalendáře, pokud to daný kanál umožňuje.',
          '5. Výsledek se uloží do přehledu pro další vyhodnocení.',
        ],
        links: [{ href: '/blog/automaticky-strih-videa', label: 'Jak do tohoto procesu zapojit i automatický střih videa' }],
      },
      {
        id: 'co-ai-nenahradi',
        title: 'Co bych AI nesvěřila bez kontroly',
        paragraphs: [
          'Automatická publikace chybných informací může poškodit značku rychleji než pozdě dodaný příspěvek. U zdravotních, právních, finančních nebo citlivých sdělení je potřeba zvlášť pečlivé posouzení. Také odpovědi zákazníkům, práce s osobními údaji a řešení krizové komunikace vyžadují jasná pravidla a možnost zásahu člověka.',
          'Před propojením účtů doporučuji prověřit jejich oprávnění, oficiální API a podmínky dané platformy. Ne každý typ příspěvku lze automaticky publikovat na každé síti. Nástroj musí poznat chybu, zobrazit stav zpracování a nevydávat nepovedenou publikaci za úspěch.',
        ],
      },
      {
        id: 'kolik-stoji-sprava',
        title: 'Kolik stojí automatizace správy sociálních sítí',
        paragraphs: [
          'Cenu neurčuje samotný počet sociálních sítí. Záleží především na tom, zda stačí nastavit existující plánovač, propojit několik služeb nebo vyvinout samostatný systém. Do nákladů může vstupovat licence plánovacího nástroje, spotřeba AI služeb, hosting, správa přístupů a průběžná údržba.',
          'U vlastní automatizace má smysl začít jedním procesem a ověřit ho. Například přípravou návrhů z článku včetně schválení, bez automatického publikování. Po prvních testech lze bezpečně rozhodnout, zda rozšíření přinese dostatečnou hodnotu. Konkrétní rozpočet připravím po probrání zadání, bez neověřených příslibů ušetřených hodin.',
        ],
      },
      {
        id: 'skills',
        title: 'Co do projektu přináším jako LinkLady',
        paragraphs: [
          'Jsem zvyklá řešit současně obsah, technické propojení i to, proč má příspěvek vůbec vzniknout. Díky zkušenostem s weby a SEO mohu začít už u zdroje obsahu a navrhnout postup, který ho využije vícekrát. Technickou část propojuji s možností schvalovat a měřit výsledky.',
        ],
        bullets: [
          'Vývoj webových aplikací, interních přehledů a automatizačních nástrojů.',
          'Make.com, AI nástroje, zpracování dat a propojení systémů.',
          'SEO, analýza obsahu a podklady pro smysluplný publikační plán.',
          'Příprava a střih videí jako součást obsahového workflow.',
          'Testování oprávnění, chybových stavů a srozumitelný způsob předání.',
        ],
        links: [{ href: '/sluzby/ai-automatizace', label: 'AI automatizace pro firmu' }, { href: '/sluzby/webove-aplikace', label: 'Vývoj aplikací a interních systémů' }],
      },
      {
        id: 'jak-bych-postupovala',
        title: 'Jak bych vám automatického správce sociálních sítí vytvořila',
        paragraphs: [
          'Nejdřív bych chtěla vidět, kde dnes obsah připravujete a kde se zdržujete. Stačí ukázka jedné obsahové série, seznam kanálů a člověk, který má příspěvky schvalovat. Potom navrhnu, co lze převzít z hotových řešení a co je lepší doprogramovat.',
          'Začala bych pilotem s jedním vstupním zdrojem, jedním schvalovacím krokem a omezeným počtem publikací. Pokud workflow funguje a lidé ho chtějí používat, můžeme přidat další kanály, šablony nebo dashboard. Cílem není robot, který bezhlavě publikuje, ale systém, který vám vrací čas a drží kvalitu pod kontrolou.',
        ],
        bullets: [
          'Pošlete kanály, které spravujete, a ukázku současného postupu.',
          'Vybereme jednu rutinu, kterou má smysl automatizovat jako první.',
          'Připravím návrh, otestuji napojení a nastavíme kontrolu před publikací.',
          'Předám funkční řešení a domluvíme potřebné úpravy i údržbu.',
        ],
        links: [{ href: '/kontakt', label: 'Poptat automatizaci správy sociálních sítí na míru' }],
      },
      {
        id: 'faq',
        title: 'Časté otázky k AI správě sociálních sítí',
        paragraphs: [
          'Může AI sama spravovat Instagram a Facebook? AI může pomáhat s přípravou obsahu a v kombinaci s dalšími systémy i s plánováním. Dostupnost automatické publikace závisí na typu účtu, konkrétním kanálu a oprávněních. Obsah doporučuji předem schvalovat.',
          'Nahradí automatizace social media manažera? Spíše mu uvolní ruce od rutiny. Strategie, komunikace s publikem, ověřování faktů a odpovědnost za značku zůstávají na člověku.',
          'Musím si koupit nový software? Ne vždy. Pokud vám stačí funkce existujícího plánovače, začneme u něj. Vlastní aplikaci má smysl navrhovat až ve chvíli, kdy má jasný přínos.',
        ],
      },
    ],
    related: [
      { href: '/sluzby/ai-automatizace', label: 'AI automatizace a integrace' },
      { href: '/sluzby/webove-aplikace', label: 'Vlastní aplikace na míru' },
      { href: '/blog/automaticky-strih-videa', label: 'Automatický střih videa a tvorba krátkých klipů' },
    ],
  },
];
