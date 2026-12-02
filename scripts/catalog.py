"""ITALIAN BOUTIQUE catalogue — from Instagram @italian_boutique2 (fitting-room reels 13 Nov – 2 Dec 2026). Ukrainian only.
Their reels have no captions → no prices or sizes are invented (price None → «Ціну уточнюйте»; sizes via Direct).
Photos: reel cover <code>_0 + frames <code>_f1/f2/f4 (scripts/frames.py, NF=5). Names describe the item.
"""

RATIO = 2 / 3

CATS = [
    ("outer", "Пуховики та куртки", "Зима з хутром і без", "DgZtpztojuT_0"),
    ("knit", "Светри та костюми", "Трикотаж преміум-класу", "DgZ3aanolWo_0"),
]

FABRICS = {"down": "Пуховик", "jacket": "Куртка", "knit": "Трикотаж", "set": "Костюм"}


def ph(code):
    return [f"{code}_0", f"{code}_f2", f"{code}_f4", f"{code}_f1"]


def one(slug, cat, fabric, name, colors, lead, date, new=False, details=()):
    return dict(slug=slug, cat=cat, fabric=fabric, name=name, price=None, sizes=[], colors=colors, lead=lead,
                details=list(details), source=colors[0][3][0].rsplit("_", 1)[0], date=date, new=new)


PRODUCTS = [
    # ── Пуховики та куртки ──
    one("puhovyk-hutro-oversize", "outer", "down", "Пуховик oversize з хутряним капюшоном",
        [("beige", "Бежевий", "#cbb79b", ph("DgZtpztojuT")), ("olive", "Оливковий", "#7a7a5e", ph("DgXdmrmIDmv"))],
        "Об'ємний пуховик oversize з розкішним хутряним капюшоном і в'язаними манжетами.", "2026-12-01", True),
    one("puhovyk-hutryanyi-komir", "outer", "down", "Пуховик з довгим хутряним коміром",
        [("choco", "Шоколад", "#4b3329", ph("DgZ3NHyIvAM")), ("cocoa", "Какао", "#5a4337", ph("DgXdwxXIBYP")), ("grey", "Графіт", "#55565a", ph("DgXcpgkI5Ps"))],
        "Тепла куртка-пуховик із довгим пухнастим хутряним коміром по всій довжині застібки.", "2026-12-01", True),
    one("kurtka-hutro-poyas", "outer", "jacket", "Куртка з хутряною обробкою",
        [("grey", "Сіра", "#6f6c6a", ph("DgMqtXrIAHK")), ("pink", "Пудрова", "#e7c8cc", ph("DgKy2wso6lm")),
         ("black", "Чорна", "#1d1d1f", ph("DgIq5NLIpLy")), ("cocoa", "Шоколад", "#4a382e", ph("DgIkPAuI8fx"))],
        "Укорочена куртка з об'ємним хутряним коміром і кулісою по низу — кілька кольорів у наявності.", "2026-11-24", True),
    one("kurtka-pesets-poyas", "outer", "jacket", "Куртка з хутряними вставками та поясом",
        [("ice", "Крижано-блакитна", "#b6c3cc", ph("DgIiU7wI_e-"))],
        "Подовжена куртка з хутряними вставками і поясом на талії.", "2026-11-20"),
    one("puhovyk-hlyanets", "outer", "down", "Глянцевий пуховик з капюшоном",
        [("black", "Чорний", "#151515", ph("DgSNqCPI-0t")), ("navy", "Темно-синій", "#1e2638", ph("DgQcGRPIXMT"))],
        "Короткий об'ємний пуховик з глянцевим блиском і капюшоном.", "2026-11-28", True),
    one("puhovyk-poyas-shokolad", "outer", "down", "Пуховик з поясом",
        [("choco", "Шоколад", "#3f2c25", ph("DgSeHnaI1aY"))],
        "Стьобаний пуховик із поясом, що підкреслює талію, і високим коміром.", "2026-11-28"),
    one("puhovyk-kant", "outer", "down", "Короткий пуховик з контрастним кантом",
        [("grey", "Світло-сірий", "#c9c8c3", ph("DgKkxhdIjz9"))],
        "Короткий пуховик зі стійкою та контрастним кантом по швах.", "2026-11-24"),
    one("puhovyk-bilyi", "outer", "down", "Білий пуховик з капюшоном",
        [("white", "Білий", "#eeeeee", ph("DgKVqdJIz7s"))],
        "Укорочений білий пуховик з капюшоном — світлий акцент зимового образу.", "2026-11-24"),
    one("puhovyk-hutro-kapyushon", "outer", "down", "Пуховик з хутряною опушкою",
        [("silver", "Срібно-сірий", "#b4b3b1", ph("DgKLpyiooz4"))],
        "Пуховик із хутряною опушкою капюшона та кишенями на блискавках.", "2026-11-24"),
    one("bomber-uteplenyi", "outer", "jacket", "Утеплений бомбер",
        [("grey", "Графіт", "#4f5053", ph("DgPux9QI4XL"))],
        "Утеплена куртка-бомбер з високим коміром — для щоденних зимових образів.", "2026-11-27"),
    one("kurtka-vyshyvka", "outer", "jacket", "Куртка з вишитими квітами",
        [("brown", "Коричнева", "#5a3a2c", ph("DgSNg6RoQlA"))],
        "Тепла куртка на блискавці з об'ємною вишивкою квітів.", "2026-11-28"),
    # ── Светри та костюми ──
    one("svetr-polo-romby", "knit", "knit", "Светр-поло з ромбами",
        [("choco", "Шоколад", "#4c3628", ph("DgZ3aanolWo")), ("olive", "Оливковий", "#5c5340", ph("DgMqZ2RoQbB")), ("grey", "Сірий", "#8e8d8b", ph("DgZy4ThIx1_"))],
        "Светр-поло з коміром на блискавці та класичним візерунком-ромбом.", "2026-12-01", True),
    one("dzhemper-lampasy", "knit", "knit", "Джемпер-поло на блискавці з лампасами",
        [("choco", "Шоколад", "#4a3a31", ph("Dgcd6yYIoGX"))],
        "М'який джемпер з коміром на блискавці та контрастними смужками на рукавах.", "2026-12-02", True),
    one("dzhemper-chervonyi", "knit", "knit", "Червоний джемпер на блискавці",
        [("red", "Червоний", "#d1121a", ph("DgaHdMKoJRT"))],
        "Яскравий джемпер з коміром-стійкою на блискавці.", "2026-12-02", True),
    one("dzhemper-blakytnyi", "knit", "knit", "Джемпер на блискавці, блакитний",
        [("blue", "Блакитний", "#4e83d1", ph("DgKh8EWIGGt"))],
        "Джемпер на блискавці насиченого блакитного кольору.", "2026-11-24"),
    one("svetr-polo-rubchyk", "knit", "knit", "Светр-поло в рубчик",
        [("choco", "Шоколад", "#4f3b2f", ph("DgKMTwdIH7a"))],
        "Светр у рубчик з коміром-поло на блискавці.", "2026-11-24"),
    one("svetr-kvity", "knit", "knit", "Светр з квітами",
        [("black", "Чорний з червоним", "#1c1416", ph("DgXdVPrIxaw")), ("wine", "Бордо з рожевим", "#5a2632", ph("DgNeZR9I0kX"))],
        "Теплий светр з великим квітковим візерунком.", "2026-11-30", True),
    one("kardygan-chornyi", "knit", "knit", "Чорний кардиган на ґудзиках",
        [("black", "Чорний", "#161616", ph("DgKnoPyIDbG"))],
        "Класичний чорний кардиган на ґудзиках — база гардероба.", "2026-11-24"),
    one("kardygan-pryntovanyi", "knit", "knit", "Кардиган-бомбер з принтом",
        [("milk", "Молочний", "#ece5d6", ph("DgXlOF8ogYM"))],
        "Кардиган на блискавці з графічним принтом і контрастними манжетами.", "2026-11-30", True),
    one("kostyum-trykotazhnyi", "knit", "set", "Трикотажний костюм: поло та штани",
        [("steel", "Сіро-блакитний", "#6d7a86", ph("DgZt35joSNT"))],
        "Трикотажний костюм — поло на блискавці та широкі штани.", "2026-12-01", True),
    one("kardygan-limonnyi", "knit", "knit", "Кардиган на блискавці, лимонний",
        [("lemon", "Лимонний", "#efeab0", ph("DgXZQHMIl4k"))],
        "Ніжний лимонний кардиган на блискавці — в образі з зеленими вельветовими штанами.", "2026-11-30"),
]

ED = [
    "DgZtpztojuT_0", "DgMqtXrIAHK_0", "DgSNqCPI-0t_0",
    "DgZ3aanolWo_0", "DgaHdMKoJRT_0", "DgXdVPrIxaw_0",
    "DgKy2wso6lm_0", "DgZt35joSNT_0", "DgXlOF8ogYM_0", "DgIiU7wI_e-_0", "DgKh8EWIGGt_0", "DgXdmrmIDmv_0",
]
