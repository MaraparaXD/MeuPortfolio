"""Verifica tipos e propriedades dos JSON-LD com o vocabulário oficial local."""
import json
from pathlib import Path
import sys
from validate import ROOT, Page


def refs(obj, key):
    values = obj.get(key, [])
    return {v["@id"] for v in (values if isinstance(values, list) else [values])}


def ancestors(name):
    term = terms[name]
    assert term["@type"] == "rdfs:Class", name
    classes = {name}
    for parent in refs(term, "rdfs:subClassOf"):
        if parent.startswith("schema:"):
            classes.update(ancestors(parent))
    return classes


def validate(value):
    if isinstance(value, list):
        for item in value:
            validate(item)
    elif isinstance(value, dict):
        allowed = ancestors("schema:" + value["@type"]) if "@type" in value else set()
        for key, obj in value.items():
            if not key.startswith("@"):
                prop = terms["schema:" + key]
                assert prop["@type"] == "rdf:Property", key
                domains = refs(prop, "schema:domainIncludes")
                assert not domains or domains & allowed, (key, allowed, domains)
                ranges = refs(prop, "schema:rangeIncludes")
                for item in (obj if isinstance(obj, list) else [obj]):
                    if isinstance(item, dict) and "@type" in item:
                        assert not ranges or ranges & ancestors("schema:" + item["@type"]), (key, item)
            validate(obj)


if __name__ == "__main__":
    schema = json.loads(Path(sys.argv[1]).read_text(encoding="utf8"))
    terms = {term["@id"]: term for term in schema["@graph"]}
    count = 0
    for path in ROOT.rglob("*.html"):
        for attrs, data in Page(path).scripts:
            if attrs.get("type") == "application/ld+json":
                validate(json.loads(data))
                count += 1
    assert count == 17
    print(f"Schema.org OK em {count} grafos")
