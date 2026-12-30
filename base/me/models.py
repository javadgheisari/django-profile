from html import unescape

from django.db import models
from django_ckeditor_5.fields import CKEditor5Field
from django.template.defaultfilters import striptags, truncatechars

class Keyword(models.Model):
    name = models.CharField(max_length=256)

    def __str__(self):
        return self.name

class Blog(models.Model):
    title = models.CharField(max_length=256)
    description = CKEditor5Field(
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
    def plain_description(self):
        return unescape(striptags(self.description))

    @property
    def short_description(self):
        return truncatechars(self.plain_description, 100)
    
    class Meta:
        verbose_name = "Article"
        verbose_name_plural = "Articles"


class Certification(models.Model):
    title = models.CharField(max_length=256)
    image = models.ImageField(upload_to="certifications/")
    link = models.URLField(blank=True, default="")

    def __str__(self):
        return self.title
