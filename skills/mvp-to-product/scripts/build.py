#!/usr/bin/env python3
"""Fill the report template: build.py report-data.json report.html"""
import json
import pathlib
import sys

assets = pathlib.Path(__file__).resolve().parent.parent / "assets"
data = json.loads(pathlib.Path(sys.argv[1]).read_text(encoding="utf-8"))
header = (assets / "header.svg").read_text(encoding="utf-8").replace(' width="1200" height="300"', "", 1)
page = (assets / "report.html").read_text(encoding="utf-8")
page = page.replace("<!--HEADER-->", header, 1)
# "<" is escaped so text taken from a repository can never close the script tag.
page = page.replace("__DATA__", json.dumps(data, ensure_ascii=False).replace("<", "\\u003c"), 1)
pathlib.Path(sys.argv[2]).write_text(page, encoding="utf-8")
