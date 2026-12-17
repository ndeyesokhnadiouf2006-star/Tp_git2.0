from django.contrib.gis import admin

from .models import Categorie, Commune, Etablissement


@admin.register(Categorie)
class CategorieAdmin(admin.ModelAdmin):
    search_fields = ("nom",)


@admin.register(Commune)
class CommuneAdmin(admin.GISModelAdmin):
    search_fields = ("nom",)


@admin.register(Etablissement)
class EtablissementAdmin(admin.GISModelAdmin):
    list_display = ("nom", "categorie", "commune")
    list_filter = ("categorie", "commune")
    search_fields = ("nom",)
