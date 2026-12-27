import django.db.models.deletion
from django.conf import settings
from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [("testapp", "0006_routine")]

    operations = [
        migrations.RenameField("routine", "principal", "requester"),
        migrations.AlterField(
            "routine",
            "requester",
            models.ForeignKey(
                blank=True,
                null=True,
                on_delete=django.db.models.deletion.CASCADE,
                related_name="+",
                to=settings.AUTH_USER_MODEL,
            ),
        ),
        migrations.AddField(
            "routine", "actor", models.CharField(blank=True, default="", max_length=64)
        ),
    ]
