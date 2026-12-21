import django.db.models.deletion
from django.conf import settings
from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [
        ("testapp", "0005_club"),
        migrations.swappable_dependency(settings.AUTH_USER_MODEL),
    ]

    operations = [
        migrations.CreateModel(
            name="Routine",
            fields=[
                (
                    "id",
                    models.AutoField(
                        auto_created=True,
                        primary_key=True,
                        serialize=False,
                        verbose_name="ID",
                    ),
                ),
                ("name", models.CharField(max_length=120)),
                ("agent_id", models.CharField(max_length=255)),
                ("prompt", models.TextField()),
                ("schedule", models.JSONField()),
                ("timezone", models.CharField(max_length=64)),
                ("enabled", models.BooleanField(default=True)),
                ("paused_reason", models.TextField(blank=True, default="")),
                ("preapproved_tools", models.JSONField(blank=True, default=list)),
                (
                    "next_fire_at",
                    models.DateTimeField(blank=True, db_index=True, null=True),
                ),
                (
                    "last_run_id",
                    models.CharField(blank=True, default=None, max_length=255, null=True),
                ),
                (
                    "last_thread_id",
                    models.CharField(blank=True, default=None, max_length=255, null=True),
                ),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("updated_at", models.DateTimeField(auto_now=True)),
                (
                    "created_by",
                    models.ForeignKey(
                        blank=True,
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        related_name="+",
                        to=settings.AUTH_USER_MODEL,
                    ),
                ),
                (
                    "principal",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="+",
                        to=settings.AUTH_USER_MODEL,
                    ),
                ),
            ],
        ),
    ]
