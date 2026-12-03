# Zappiti

Siga y controle sus reproductores Zappiti desde Gladys, en su red local (sin nube).

## Instalación

1. En Gladys, abra **Integraciones** y después la tienda de integraciones externas.
2. Busque **Zappiti** y haga clic en **Instalar**.
3. Espere a que arranque el contenedor: la integración aparece en la lista.

## Configuración

Abra la pestaña **Configuración** e indique: la **dirección** del reproductor (IP o nombre de host), el **puerto** de su servicio HTTP (8990 por defecto), la **clave de API** si el reproductor la pide y el **intervalo de actualización**. El botón **Probar la conexión** permite comprobarlo.

## Uso

La integración crea un dispositivo **Reproductor Zappiti** con tres funciones: **Conectado**, **Reproducción** y **Último medio** (título, con temporada y episodio en una serie). Añádalas a sus paneles y úselas en sus escenas.

## Escenas y paneles

- **Disparadores**: _Reproducción iniciada_ y _Reproducción detenida_ (variable `title`), _Reproductor sin conexión_.
- **Acciones**: _Reproducir el último medio_ (salidas `started`, `title`) y _Actualizar el reproductor_ (salidas `online`, `playing`).
- **Widget** _Reproductor Zappiti_: conexión, reproducción, último medio y un botón para reanudar.

## Ayuda

¿Una pregunta o un problema? Pregunte en el [foro de la comunidad Gladys](https://community.gladysassistant.com) o abra una incidencia en el [repositorio de GitHub](https://github.com/gboulvin/gladys-zappiti/issues).
