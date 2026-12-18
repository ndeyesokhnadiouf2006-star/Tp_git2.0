from mon_application.models import Commune
from django.contrib.gis.utils import LayerMapping
from pathlib import Path
layer_mapping={
    "nom":"NOM_COMM",
    "poly":"POLYGON"
}

Limites_communes_thies_shp = Path(__file__).parent / 'data' /'data'/ 'Com_dept_Thies' / 'Limites_communes_thies.shp'
def run():
      
      #Charger les donnees des etablissements avec leurs categories
      print('Chargement des commune de sante ...')
      LayerMapping(Commune,Limites_communes_thies_shp,layer_mapping,transform=True).save(strict=False,)