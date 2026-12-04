# Wyliczenie kcal i makro dla menu siłowni (FlexFit).
# Gramatury: Dorota Mańkowska, 04.12.2026 (WhatsApp). Wartości na 100 g: tabele składu żywności (IŻŻ / USDA), zaokrąglone.
# Uruchom: python tools/makro.py  -> wypisuje tabelę i JSON do wklejenia w public/menu.js
import json

# kcal, białko, tłuszcz, węglowodany (na 100 g)
F = {
    'pomidorki':      (18, 0.9, 0.2, 3.9),
    'ogorek':         (15, 0.7, 0.1, 3.6),
    'rzodkiewka':     (16, 0.7, 0.1, 3.4),
    'papryka':        (31, 1.0, 0.3, 6.0),
    'mix_salat':      (17, 1.4, 0.2, 2.9),
    'winegret':       (280, 0.3, 28.0, 6.0),   # ok. 30% oleju, ocet, musztarda, miód
    'filet_surowy':   (110, 23.0, 1.5, 0.0),
    'olej':           (884, 0.0, 100.0, 0.0),
    'jogurt_grecki':  (122, 3.6, 10.0, 4.0),
    'halloumi':       (321, 22.0, 25.0, 2.2),
    'fruzelina_zur':  (150, 0.2, 0.1, 37.0),
    'ryz_gotowany':   (130, 2.7, 0.3, 28.0),
    'warzywa_grill':  (25, 1.6, 0.3, 4.0),     # cukinia, papryka, marchew, pieczarki
    'tortilla':       (310, 8.0, 7.5, 52.0),
    'kurczak_panier': (230, 20.0, 11.0, 13.0), # filet z panierką, smażony
    'sezam':          (573, 18.0, 50.0, 12.0),
    'sos_mango_chili':(160, 0.5, 0.5, 38.0),   # mango, słodkie chili, ocet, cukier (typowe sosy gotowe 140-200 kcal)
    'karkowka_piecz': (290, 24.0, 21.0, 0.0),  # pieczona, szarpana
    'majonez':        (680, 1.1, 75.0, 1.5),
    'nalesnik':       (190, 7.0, 6.0, 26.0),   # standardowe ciasto naleśnikowe, usmażone
    'szpinak':        (23, 2.9, 0.4, 1.4),
    'cebula':         (40, 1.1, 0.1, 9.0),
    'feta':           (264, 14.0, 21.0, 4.0),
    'makaron_suchy':  (355, 12.5, 1.5, 71.0),  # spaghetti durum
    'karkowka_sur':   (260, 16.0, 21.5, 0.0),
    'passata':        (32, 1.3, 0.2, 6.0),
    'smietanka30':    (292, 2.4, 30.0, 3.1),
    'podgrzybki':     (32, 3.0, 0.6, 1.5),
    'ciasto_pierog':  (260, 7.5, 3.0, 50.0),
    'ziemniaki_got':  (77, 2.0, 0.1, 17.0),
    'twarog_poltl':   (133, 18.0, 4.7, 3.7),
    'smietana18':     (184, 2.5, 18.0, 3.6),
    'granat':         (83, 1.7, 1.2, 18.7),
    'mieso_wp_drob':  (220, 22.0, 14.0, 0.0),  # mielone wieprzowo-drobiowe, gotowane
}

BAZA = {'pomidorki': 60, 'ogorek': 40, 'rzodkiewka': 15, 'papryka': 40, 'winegret': 70, 'mix_salat': 60}
def czesc(d, k):
    return {a: g * k for a, g in d.items()}
WARZYWA = {a: g for a, g in BAZA.items() if a not in ('winegret',)}  # baza bez sosu

def plus(*ds):
    out = {}
    for d in ds:
        for a, g in d.items():
            out[a] = out.get(a, 0) + g
    return out

DANIA = {
    'Sałatka kurczak klasyk': plus(BAZA, {'filet_surowy': 120, 'olej': 5, 'jogurt_grecki': 70}),
    'Hallo halloumi': plus(BAZA, {'halloumi': 110, 'fruzelina_zur': 70}),
    'Fit Gyros': plus(BAZA, {'filet_surowy': 120, 'olej': 5, 'ryz_gotowany': 70, 'jogurt_grecki': 100}),
    'Sałatka na ciepło': {'warzywa_grill': 150, 'olej': 5, 'mix_salat': 50, 'pomidorki': 60, 'winegret': 70},
    'Sałatka na ciepło z kurczakiem': {'warzywa_grill': 150, 'olej': 10, 'mix_salat': 50, 'pomidorki': 60, 'winegret': 70, 'filet_surowy': 120},
    'Wrap grill kurczak': plus({'tortilla': 80}, czesc(WARZYWA, 0.5), {'filet_surowy': 80, 'olej': 3, 'jogurt_grecki': 70}),
    'Wrap słodkie halloumi': plus({'tortilla': 80}, czesc(WARZYWA, 0.5), {'halloumi': 80, 'fruzelina_zur': 60, 'granat': 15}),
    'Wrap orientalny': plus({'tortilla': 80}, czesc(WARZYWA, 0.5), {'kurczak_panier': 70, 'sezam': 5, 'sos_mango_chili': 70}),
    'Wrap szarpane z pieca': plus({'tortilla': 80}, czesc(WARZYWA, 0.5), {'karkowka_piecz': 80, 'majonez': 30, 'jogurt_grecki': 40}),
    'Naleśniki zielone z kurczakiem': plus({'nalesnik': 110, 'szpinak': 100, 'olej': 5, 'cebula': 10, 'filet_surowy': 80},
                                           czesc(WARZYWA, 0.3), {'winegret': 15}),
    'Naleśniki zielone z fetą': plus({'nalesnik': 110, 'szpinak': 100, 'olej': 5, 'cebula': 10, 'feta': 80},
                                     czesc(WARZYWA, 0.3), {'winegret': 15}),
    'Spaghetti bolognese': {'makaron_suchy': 90, 'karkowka_sur': 108, 'cebula': 9, 'passata': 63},
    'Makaron zielony z kurczakiem': {'makaron_suchy': 90, 'szpinak': 120, 'smietanka30': 30, 'cebula': 30, 'filet_surowy': 80},
    'Makaron zielony z fetą': {'makaron_suchy': 90, 'szpinak': 120, 'smietanka30': 30, 'cebula': 30, 'feta': 80},
    'Makaron beżowy (wege)': {'makaron_suchy': 90, 'podgrzybki': 75, 'smietanka30': 75},
    'Makaron beżowy z kurczakiem': {'makaron_suchy': 90, 'podgrzybki': 75, 'smietanka30': 75, 'filet_surowy': 80},
    'Pierogi ruskie (7 szt.)': {'ciasto_pierog': 105, 'ziemniaki_got': 89.25, 'twarog_poltl': 89.25, 'cebula': 51.5, 'olej': 10, 'smietana18': 25},
    'Pierogi z mięsem (7 szt.)': {'ciasto_pierog': 105, 'mieso_wp_drob': 195, 'cebula': 35, 'olej': 10, 'smietana18': 25},
}

def licz(d):
    k = b = t = w = 0
    for a, g in d.items():
        kc, p, f, c = F[a]
        k += kc * g / 100; b += p * g / 100; t += f * g / 100; w += c * g / 100
    return {'kcal': round(k), 'b': round(b), 't': round(t), 'w': round(w)}

if __name__ == '__main__':
    wyn = {n: licz(d) for n, d in DANIA.items()}
    print(f"{'Danie':34} {'kcal':>5} {'B':>4} {'T':>4} {'W':>4}")
    for n, m in wyn.items():
        print(f"{n:34} {m['kcal']:>5} {m['b']:>4} {m['t']:>4} {m['w']:>4}")
    print(json.dumps(wyn, ensure_ascii=False))
