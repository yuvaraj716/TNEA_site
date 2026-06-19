from django.db import models

# Create your models here.
from django.db import models

class College(models.Model):
    objects = None
    clg_code = models.CharField(max_length=10)
    clg_name = models.CharField(max_length=255)
    clg_address = models.TextField()
    clg_district = models.CharField(max_length=100)
