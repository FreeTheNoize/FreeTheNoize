"""Search SoundCloud and send results to the queue or to pre-listening.

No view of its own: the page gets `FTN.use("search")(query, container)`, which
Descargas calls when what you type is not a link (one box for both).
"""
from ...plugin import Plugin
from .api import routes
from .service import Search

PLUGIN = Plugin(
    id="search",
    title="Buscar",
    description="Escribe artista o tema en Descargas y busca en SoundCloud sin pegar enlaces.",
    service=Search,
    api=routes,
)
