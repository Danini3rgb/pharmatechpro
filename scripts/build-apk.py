import sys


def main() -> int:
    print(
        "AVISO: No se genera un archivo .apk renombrando un archivo .zip.\n"
        "Para Android, utiliza la instalación WebAPK/PWA desde el navegador "
        "o compila un paquete nativo real con Capacitor y Android Studio / Gradle."
    )
    return 1


if __name__ == "__main__":
    sys.exit(main())
