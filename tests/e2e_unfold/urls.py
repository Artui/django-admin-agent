from __future__ import annotations

from django import forms
from django.contrib import admin
from django.urls import path
from django_spec_agents.contrib.store.default_conversation_store import (
    DefaultConversationStore,
)
from unfold.admin import ModelAdmin, TabularInline

from django_admin_agent import AdminAgentServer
from tests.e2e.scripted_model import scripted_model
from tests.testapp.models import Author, Book

if Author in admin.site._registry:
    admin.site.unregister(Author)


class AuthorForm(forms.ModelForm):
    def clean(self) -> dict:
        if self.cleaned_data.get("name") == "Two problems":
            raise forms.ValidationError(["First problem.", "Second problem."])
        return self.cleaned_data


class BookInline(TabularInline):
    model = Book
    extra = 0


@admin.register(Author)
class AuthorAdmin(ModelAdmin):
    list_display = ("name", "email")
    list_editable = ("email",)
    form = AuthorForm
    inlines = (BookInline,)
    # Few enough per page that the list has a pagination row to stick.
    list_per_page = 50


urlpatterns = [
    path("admin/", admin.site.urls),
    path(
        "admin-agent/",
        AdminAgentServer(model=scripted_model, conversation_store=DefaultConversationStore()).urls,
    ),
]
