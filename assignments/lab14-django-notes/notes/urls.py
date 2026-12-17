
from django.urls import path

from . import views

urlpatterns = [
    path("", views.notes_page, name="notes"),
    path("delete/<int:pk>/", views.delete_note, name="delete_note"),
    path("note/<int:pk>/", views.note_detail, name="note_detail"),
]
