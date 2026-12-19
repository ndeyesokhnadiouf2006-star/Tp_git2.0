import json

from django.shortcuts import get_object_or_404, redirect, render

from .forms import EtablissementModelForm
from .models import Commune, Etablissement
from django.http import JsonResponse


def etablissement_list(request):
    etablissements = Etablissement.objects.select_related("categorie")
    return render(request, "etablissement_list.html", {"etablissements": etablissements})


def detail_etablissement(request, id):
    etablissement = get_object_or_404(Etablissement, id=id)
    return render(request, "detail_etablissement.html", {"etablissement": etablissement})


def Home(request):
    return render(request, "Home.html")


def creer_etablissement(request):
    if request.method == "POST":
        form = EtablissementModelForm(request.POST)
        if form.is_valid():
            form.save()
            return redirect("etablissement_list")
    else:
        form = EtablissementModelForm()
    return render(request, "creer_etablissement.html", {"form": form})


def carte(request):
    return render(request, "carte.html")

def geojson_data(request):
    geojson={
  "type": "FeatureCollection",
  "features": []
    }
    etablissements=Etablissement.objects.select_related('categorie').all()

    for eta in etablissements:
       geojson['features'].append ({
      "type": "Feature",
      "properties": {
          "nom":eta.nom,
          "categorie_nom":eta.categorie.nom,},
       "geometry": {
          "type": "Point",
          "coordinates" : [
              eta.geom.x,
              eta.geom.y
          ]
       }
       })
       
    return JsonResponse(geojson,json_dumps_params={
        "ensure_ascii":False
    })


def geojson_commune_data(request):
    geojson={
  "type": "FeatureCollection",
  "features": []
    }
    communes=Commune.objects.exclude(poly__isnull=True)

    for commune in communes:
       geojson['features'].append ({
      "type": "Feature",
      "properties": {
          "nom":commune.nom,},
       "geometry": json.loads(commune.poly.geojson)
       })

    return JsonResponse(geojson,json_dumps_params={
        "ensure_ascii":False
    })
