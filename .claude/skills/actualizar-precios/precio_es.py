"""Precio español orientativo según los kilómetros.
Uso: python3 precio_es.py '[[km,precio],...]' km1 km2 ...
Anuncios españoles del mismo motor y años parecidos. Recta por mínimos cuadrados; si hay menos de 4
o la recta no tiene sentido, mediana con -0,03 €/km."""
import json, statistics as st, sys


def est(P):
    ks = [k for k, _ in P]; ps = [p for _, p in P]; mk = st.mean(ks); mp = st.mean(ps)
    v = sum((k - mk) ** 2 for k in ks); s = sum((k - mk) * (p - mp) for k, p in P) / v if v else 0
    if len(P) < 4 or not -.12 < s < -.01: s, mk, mp = -.03, st.median(ks), st.median(ps)
    lo, hi = min(ks), max(ks); lo = min(lo, mk - 30000) if len(P) < 4 else lo
    return lambda k: round((mp + s * (min(max(k, lo), max(hi, lo)) - mk)) / 10) * 10


if __name__ == '__main__':
    f = est(json.loads(sys.argv[1]))
    for k in sys.argv[2:]: print(k, f(float(k)))
