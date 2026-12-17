
# author: Ayesha-Kaleem
from django.db import models


class Note(models.Model):
    # A model is a Python class. Each class becomes a table; each attribute becomes a column.
    title = models.CharField(max_length=100)
    text = models.TextField(max_length=2000)
    created = models.DateTimeField(auto_now_add=True)
    done = models.BooleanField(default=False)

    def __str__(self):
        return self.title
