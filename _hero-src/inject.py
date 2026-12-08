import re, sys
p = sys.argv[1]; css = open(sys.argv[2]).read(); js = open('build-hero/dist/hero.js').read()
h = open(p).read()
h = re.sub(r'(<style id="deckbox-hero-css">)[\s\S]*?(</style>)', lambda m: m.group(1) + css + m.group(2), h, count=1)
h = re.sub(r'(<script id="deckbox-hero-js">)[\s\S]*?(</script>)', lambda m: m.group(1) + js.replace('</script', '<\\/script') + m.group(2), h, count=1)
open(p, 'w').write(h)
