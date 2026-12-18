import sys
import os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from pw_common import open_page
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b,pg,errs=open_page(p); print([e for e in errs if '404' not in e]); b.close()
