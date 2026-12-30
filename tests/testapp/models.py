from __future__ import annotations

from django.conf import settings
from django.contrib.contenttypes.fields import GenericForeignKey, GenericRelation
from django.contrib.contenttypes.models import ContentType
from django.db import models
from django_spec_agents.routines import AbstractRoutine, RoutinePolicy, RoutineSweep
from django_spec_agents.skills import AbstractSkill, SkillPolicy
from django_spec_agents.widgets.abstract_widget import AbstractWidget
from django_spec_agents.widgets.abstract_widget_pin import AbstractWidgetPin

from django_admin_agent.widgets.admin_widget_policy import AdminWidgetPolicy
from tests.testapp.ended_queue import EndedQueue


class Author(models.Model):
    name = models.CharField(max_length=200)
    email = models.EmailField(unique=True, null=True, blank=True)

    class Meta:
        app_label = "testapp"
        ordering = ("name",)
        verbose_name = "author"
        verbose_name_plural = "authors"


class Book(models.Model):
    title = models.CharField(max_length=200)
    author = models.ForeignKey(Author, on_delete=models.CASCADE, related_name="books")
    published = models.DateField(null=True, blank=True)

    class Meta:
        app_label = "testapp"
        indexes = [models.Index(fields=["title"], name="book_title_idx")]
        unique_together = (("title", "author"),)


class Profile(models.Model):
    author = models.OneToOneField(
        Author, primary_key=True, on_delete=models.CASCADE, related_name="profile"
    )
    bio = models.CharField(max_length=200)
    joined = models.DateField(null=True)
    exact = models.CharField(max_length=200)

    class Meta:
        app_label = "testapp"


class Note(models.Model):
    text = models.CharField(max_length=200)
    content_type = models.ForeignKey(ContentType, on_delete=models.CASCADE)
    object_id = models.PositiveIntegerField()
    about = GenericForeignKey()

    class Meta:
        app_label = "testapp"


class Shelf(models.Model):
    name = models.CharField(max_length=200)
    books = models.ManyToManyField(Book, related_name="shelves")
    notes = GenericRelation(Note, related_query_name="shelf")

    class Meta:
        app_label = "testapp"


class LockedShelf(Shelf):
    code = models.CharField(max_length=200)
    keeper = models.ForeignKey(Profile, null=True, on_delete=models.CASCADE)

    class Meta:
        app_label = "testapp"


class SealedShelf(LockedShelf):
    moved_from = models.ForeignKey(
        Shelf, null=True, on_delete=models.SET_NULL, related_name="moved_to"
    )

    class Meta:
        app_label = "testapp"


class Club(models.Model):
    name = models.CharField(max_length=200)
    members = models.ManyToManyField(Author, through="Membership", related_name="clubs")

    class Meta:
        app_label = "testapp"


class Membership(models.Model):
    club = models.ForeignKey(Club, on_delete=models.CASCADE)
    author = models.ForeignKey(Author, on_delete=models.CASCADE)

    class Meta:
        app_label = "testapp"


class ShownShelf(LockedShelf):
    class Meta:
        app_label = "testapp"
        proxy = True


class Skill(AbstractSkill):
    owner = models.ForeignKey(
        settings.AUTH_USER_MODEL, null=True, blank=True, on_delete=models.CASCADE, related_name="+"
    )
    locked = models.BooleanField(default=False)

    class Meta:
        app_label = "testapp"

    @classmethod
    def skill_policy(cls) -> SkillPolicy[Skill]:
        from tests.testapp.skill_policy import TestSkillPolicy  # noqa: PLC0415

        return TestSkillPolicy()


class Widget(AbstractWidget):
    class Meta:
        app_label = "testapp"
        permissions = [("share_widget", "Can share widgets")]

    @classmethod
    def widget_policy(cls) -> AdminWidgetPolicy[Widget]:
        return AdminWidgetPolicy(cls)


class WidgetPin(AbstractWidgetPin):
    widget = models.ForeignKey(Widget, on_delete=models.CASCADE)

    class Meta(AbstractWidgetPin.Meta):
        app_label = "testapp"


class Routine(AbstractRoutine):
    class Meta:
        app_label = "testapp"

    @classmethod
    def routine_policy(cls) -> RoutinePolicy[Routine]:
        from tests.testapp.routine_policy import OwnRoutinesPolicy  # noqa: PLC0415

        return OwnRoutinesPolicy()

    @classmethod
    def routine_sweep(cls) -> RoutineSweep:
        return RoutineSweep(queue=EndedQueue(), spec_name="run_routine")
