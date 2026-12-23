"""CC0 MakeHuman core. Cache input data outside the game directory."""
from fetch import fetch
from concurrent.futures import ThreadPoolExecutor
from itertools import product
from pathlib import Path
import sys
import zipfile

root = "https://raw.githubusercontent.com/makehumancommunity/makehuman/a8bc2d54ff0ac92e78ff71431b1023eda42bf482/makehuman/data/"
archive = "https://files.makehumancommunity.org/asset_packs/makehuman_system_assets/makehuman_system_assets_cc0.zip"
choices = {
    'macrodetails': ['-'.join(p) for p in product(['caucasian','african'],['male','female'],['young','old'])] + ['caucasian-male-child'],
    'head': ['head-'+p for p in ['round','square','fat-incr','fat-decr','oval','rectangular',
                                  'diamond','invertedtriangular','triangular']],
    'nose': ['nose-'+p for p in ['scale-vert-incr','scale-vert-decr','point-up','point-down','hump-incr',
                                  'scale-horiz-incr','scale-horiz-decr','curve-convex','curve-concave','flaring-incr',
                                  'point-width-decr','scale-depth-decr','scale-depth-incr','width2-incr','width3-incr']],
    'chin': ['chin-'+p for p in ['width-incr','width-decr','height-incr','cleft-incr','prominent-incr',
                                  'bones-incr','height-decr','prominent-decr']],
    'cheek': [s+'-cheek-'+p for p in ['bones-incr','volume-incr','volume-decr'] for s in ['l','r']],
    'eyes': [s+'-eye-'+p for p in ['bag-incr','corner1-up','corner1-down','corner2-up','eyefold-down',
                                   'height2-decr','scale-decr'] for s in ['l','r']],
    'mouth': ['mouth-'+p for p in ['angles-up','angles-down','scale-horiz-incr','scale-horiz-decr',
                                    'upperlip-volume-incr','laugh-lines-in','cupidsbow-width-incr',
                                    'dimples-in','lowerlip-volume-incr']],
}
expressions=['eye-left-closure','eye-right-closure','eye-left-slit','eye-right-slit',
             'eyebrows-left-down','eyebrows-right-down','eyebrows-left-extern-up','eyebrows-right-extern-up',
             'mouth-corner-puller','mouth-compression','mouth-open','mouth-parling']

if __name__=='__main__':
    cache=Path(sys.argv[1])
    fetch(root+'3dobjs/base.obj',cache/'base.obj')
    targets=[(group+'/'+name,name) for group,names in choices.items() for name in names]
    for region,name in product(['caucasian','african'],expressions):
        targets.append(('expression/units/'+region+'/'+name,region+'-'+name))
    def target(item):
        source,name=item
        fetch(root+'targets/'+source+'.target',cache/(name+'.target'))
    with ThreadPoolExecutor(5) as pool:
        list(pool.map(target,targets))
    fetch(archive,cache/'core.zip')
    import hashlib
    if hashlib.sha256((cache/'core.zip').read_bytes()).hexdigest() != 'b542127a8e25547c7c29c19f2d1d2adb9a664c80396ecd694095dbc8028a0107':
        raise ValueError('Check the new asset pack against its licence and layout before continuing')
    with zipfile.ZipFile(cache/'core.zip') as contents:
        for entry in contents.namelist():
            if entry.startswith(('eyes/','skins/')) and '..' not in entry:
                contents.extract(entry,cache)
