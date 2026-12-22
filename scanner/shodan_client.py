"""Asks Shodan what it already holds. The question goes to Shodan and nothing goes to the plant."""
import os


def find_assets(cidrs=None, org=None) -> dict:
    try:
        import shodan
    except ImportError as e:
        return {"error": "The shodan library is not installed", "details": str(e)}
    key = os.getenv("SHODAN_API_KEY")
    if not key:
        return {"error": "SHODAN_API_KEY is not set"}
    client = shodan.Shodan(key)
    questions = [f'net:"{c}"' for c in cidrs or []]
    if org:
        questions.append('org:"' + org.replace('"', "") + '"')
    found = []
    for q in questions:
        found += client.search(q).get("matches", [])
    items = [{
        "ip_str": m.get("ip_str"),
        "port": m.get("port"),
        "transport": m.get("transport"),
        "product": m.get("product") or (m.get("opts") or {}).get("product"),
        "data_snippet": (m.get("data") or "")[:400],
    } for m in found]
    return {"count": len(items), "items": items[:500]}
