from django.contrib import admin
from .models import Blog, Certification, Keyword

class BlogAdmin(admin.ModelAdmin):
    list_display = ('title', 'short_description', 'created', 'updated')
    search_fields = ("title__startswith", )
    list_filter = ("created", "updated", "keywords")

    class Media:
        css = {
            "all": ("admin/ckeditor-dark.css",),
        }
    
admin.site.register(Blog, BlogAdmin)
admin.site.register(Keyword)


@admin.register(Certification)
class CertificationAdmin(admin.ModelAdmin):
    list_display = ("title", "link")
    search_fields = ("title",)
