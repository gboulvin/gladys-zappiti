# Zappiti

Verfolgen und steuern Sie Ihre Zappiti-Player über Ihr lokales Netzwerk in Gladys (ohne Cloud).

## Installation

1. Öffnen Sie in Gladys **Integrationen** und dann den Store für externe Integrationen.
2. Suchen Sie **Zappiti** und klicken Sie auf **Installieren**.
3. Warten Sie, bis der Container gestartet ist: Die Integration erscheint in der Liste.

## Konfiguration

Öffnen Sie den Tab **Konfiguration** und tragen Sie ein: die **Adresse** des Players (IP oder Hostname), den **Port** seines HTTP-Dienstes (Standard 8990), den **API-Schlüssel**, falls der Player einen verlangt, und das **Aktualisierungsintervall**. Mit der Schaltfläche **Verbindung testen** können Sie prüfen.

## Verwendung

Die Integration erstellt ein Gerät **Zappiti-Player** mit drei Merkmalen: **Online**, **Wiedergabe** und **Letztes Medium** (Titel, bei Serien mit Staffel und Folge). Fügen Sie sie Ihren Dashboards hinzu und nutzen Sie sie in Szenen.

## Szenen und Dashboards

- **Auslöser**: _Wiedergabe gestartet_ und _Wiedergabe beendet_ (Variable `title`), _Player offline_.
- **Aktionen**: _Letztes Medium abspielen_ (Ausgaben `started`, `title`) und _Player aktualisieren_ (Ausgaben `online`, `playing`).
- **Widget** _Zappiti-Player_: Verbindung, Wiedergabe, letztes Medium und eine Taste zum Fortsetzen.

## Hilfe

Eine Frage oder ein Problem? Fragen Sie im [Gladys-Community-Forum](https://community.gladysassistant.com) oder eröffnen Sie ein Issue im [GitHub-Repository](https://github.com/gboulvin/gladys-zappiti/issues).
