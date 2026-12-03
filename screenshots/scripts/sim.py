# Drive the iPhone simulator for docs screenshots.
#   sim.py ls                      list labelled elements (label, center)
#   sim.py tap "<label>" [n]       tap the nth element whose label matches
#   sim.py tapxy x y               tap a point (points, not pixels)
#   sim.py type "<text>"           type into the focused field
#   sim.py swipe x1 y1 x2 y2       scroll
#   sim.py shot <out.png>          save a screenshot
#   sim.py open <url>              open a deep link
import json, subprocess, sys, time
UDID = '69728096-11DD-4B16-B2AB-8F489D3407D3'
IDB = sys.prefix + '/bin/idb'
def idb(*a): return subprocess.run([IDB, *a, '--udid', UDID], capture_output=True, text=True)
def elements():
    out = idb('ui', 'describe-all').stdout
    els = []
    for e in json.loads(out or '[]'):
        label = e.get('AXLabel') or e.get('title') or ''
        f = e['frame']
        els.append((label.strip(), e.get('type'), f['x'] + f['width'] / 2, f['y'] + f['height'] / 2))
    return els
cmd, args = sys.argv[1], sys.argv[2:]
if cmd == 'ls':
    for l, t, x, y in elements():
        if l: print(f'{t:14} {l[:70]!r:74} {x:.0f},{y:.0f}')
elif cmd == 'tap':
    n = int(args[1]) if len(args) > 1 else 0
    def find():
        els = [e for e in elements() if e[0] and e[1] not in ('Application', 'Group')]
        return [e for e in els if e[0] == args[0]] or [e for e in els if args[0].lower() in e[0].lower()]
    for attempt in range(6):
        m = find()
        if len(m) <= n: sys.exit(f'no element {args[0]!r}')
        y = m[n][3]
        # Keep clear of the floating tab bar (bottom) and the header (top).
        if y > 770: idb('ui', 'swipe', '201', '650', '201', str(round(650 - min(y - 500, 400))), '--duration', '0.4'); time.sleep(2.5); continue
        if y < 0: idb('ui', 'swipe', '201', '300', '201', '600', '--duration', '0.4'); time.sleep(2.5); continue
        break
    idb('ui', 'tap', str(round(m[n][2])), str(round(m[n][3])), '--duration', '0.12'); time.sleep(1.5)
elif cmd == 'field':  # tap the nth text field (fields often have no label)
    n = int(args[0]) if args else 0
    out = json.loads(idb('ui', 'describe-all').stdout or '[]')
    f = [e['frame'] for e in out if e.get('type') in ('TextField', 'TextArea', 'SecureTextField')]
    if len(f) <= n: sys.exit('no field')
    idb('ui', 'tap', str(round(f[n]['x'] + f[n]['width'] / 2)), str(round(f[n]['y'] + f[n]['height'] / 2)), '--duration', '0.12'); time.sleep(1)
elif cmd == 'tapxy': idb('ui', 'tap', args[0], args[1], '--duration', '0.12'); time.sleep(1.5)
elif cmd == 'type': idb('ui', 'text', args[0]); time.sleep(0.5)
elif cmd == 'swipe': idb('ui', 'swipe', *args, '--duration', '0.4'); time.sleep(1.2)
elif cmd == 'shot':
    subprocess.run(['xcrun', 'simctl', 'io', UDID, 'screenshot', args[0]], capture_output=True)
elif cmd == 'open':
    subprocess.run(['xcrun', 'simctl', 'openurl', UDID, args[0]]); time.sleep(3)
