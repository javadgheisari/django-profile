from django.db import models
from django_quill.fields import QuillField
from django.template.defaultfilters import truncatechars
from django_ckeditor_5.fields import CKEditor5Field

class Keyword(models.Model):
    name = models.CharField(max_length=256)

    def __str__(self):
        return self.name

class Blog(models.Model):
    title = models.CharField(max_length=256)
    description = QuillField()
    ckeditor_description = CKEditor5Field(
        config_name="default",
        blank=True,
    )
    created = models.DateTimeField(auto_now_add=True)
    updated = models.DateTimeField(auto_now=True)
    url = models.URLField(blank=True, null=True, default='')
    keywords = models.ManyToManyField(Keyword)

    def __str__(self) -> str:
        return self.title
    
    @property
    def short_description(self):
        return truncatechars(self.description.plain, 100)
    
    class Meta:
        verbose_name = "Article"
        verbose_name_plural = "Articles"