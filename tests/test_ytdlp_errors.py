from yt_dlp.utils import DownloadError

from freethenoize.ytdlp import error_message


def test_drm_is_explained_in_spanish():
    msg = error_message(DownloadError("ERROR: [soundcloud] 2406553980: This video is DRM protected"))
    assert "DRM" in msg and "no se puede" in msg


def test_geo_and_missing_tracks():
    assert "país" in error_message("ERROR: [soundcloud] 1: This track is not available in your country")
    assert "privado" in error_message("ERROR: [soundcloud] x: Unable to download JSON metadata: HTTP Error 404: Not Found")


def test_unknown_errors_keep_first_line():
    assert error_message(RuntimeError("ERROR: algo raro\nsegunda línea")) == "algo raro"
    assert error_message(RuntimeError("")) == "RuntimeError"
