import type { LanguageData } from '../../i18n/languages';

// The French texts of en-us-ride.ts, in the same order
export const frRide: LanguageData = {
    'ride.page': 'Trajet',
    'tab.speedometer': 'Compteur',
    'tab.rides': 'Trajets',

    // GPS
    'gps.title': 'Vitesse par GPS',
    'gps.turnOn': 'Activer le GPS',
    'gps.turnOff': 'Désactiver le GPS',
    'gps.signal.checking': 'Vérification du GPS',
    'gps.signal.good': 'Bon signal GPS',
    'gps.signal.lost': 'Pas de signal GPS',
    'gps.signal.off': 'Le GPS est désactivé',
    'gps.signal.unsupported':
        'Ce navigateur ne fournit pas la position aux pages web.',
    'gps.signal.waiting':
        'En attente du GPS. Cela fonctionne mieux à l’extérieur.',
    'gps.signal.weak': 'Signal GPS faible',
    'gps.accuracy': 'position ± {accuracy}',
    'gps.retry': 'Réessayer',
    'gps.unknownSpeed': 'Vitesse inconnue',

    // Recording
    'ride.start': 'Démarrer le trajet',
    'ride.stop': 'Arrêter le trajet',
    'ride.stopQuestion':
        'Terminer ce trajet ? Il est toujours en cours d’enregistrement.',
    'ride.keep': 'Continuer l’enregistrement',
    'ride.stopStore': 'Arrêter et stocker',
    'ride.stopping': 'Stockage du trajet',
    'ride.stored': 'Le trajet est stocké sur cet appareil.',
    'ride.showStored': 'Afficher ce trajet',
    'ride.time': 'Temps',
    'ride.distance': 'Distance',
    'ride.energy': 'Énergie utilisée',
    'ride.nothing':
        'Rien à enregistrer pour l’instant. Connectez le contrôleur, ou activez le GPS dans l’onglet « Compteur ».',
    'ride.nothing.denied':
        'Rien à enregistrer pour l’instant. Connectez le contrôleur, ou autorisez la position pour ce site.',
    'ride.nothing.unsupported':
        'Rien à enregistrer pour l’instant. Connectez le contrôleur.',
    'ride.lost.controller':
        'Le contrôleur n’est plus connecté. Seul le GPS est enregistré jusqu’à ce que vous le reconnectiez.',
    'ride.empty':
        'Il n’y avait rien à enregistrer, donc aucun trajet n’a été stocké.',
    'ride.bar': 'Trajet en cours d’enregistrement',
    'ride.bar.cutOff': 'Le dernier trajet a été coupé.',
    'ride.bar.problem': 'Il y a eu un problème avec un trajet.',

    // List
    'ride.list': 'Trajets sur cet appareil',
    'ride.none': 'Il n’y a pas encore de trajets.',
    'ride.title': '{date}, {time}',
    'ride.noGps': 'pas de GPS',
    'ride.distanceUnknown': 'distance inconnue',
    'ride.noController': 'pas de contrôleur',
    'ride.energyUnknown': 'énergie inconnue',
    'ride.imported': 'depuis un fichier',
    'ride.cutOff': 'la fin manque',
    'ride.inOtherTab':
        'En cours d’enregistrement ou d’ouverture dans un autre onglet',
    'ride.open': 'Afficher',
    'ride.openNamed': 'Afficher le trajet : {title}',
    'ride.openFile': 'Ouvrir un fichier de trajet',
    'ride.opening':
        'Ouverture du fichier. Un long trajet peut prendre un moment.',
    'ride.space':
        'Les trajets utilisent environ {used}. Il y a encore de la place pour environ {left}.',
    'ride.spaceUnknown': 'Les trajets utilisent environ {used}.',
    'ride.delete': 'Supprimer le trajet',
    'ride.deleteQuestion':
        'Supprimer ce trajet de cet appareil ? Cela ne peut pas être annulé. Les fichiers que vous avez enregistrés restent.',
    'ride.notExported':
        'Il n’est pas dans un fichier, ou il a été modifié depuis',

    // One ride
    'ride.back': 'Tous les trajets',
    'ride.loading': 'Chargement du trajet',
    'ride.note': 'Note',
    'ride.warning.cutOff':
        'La fin manque, car la page a été fermée ou rien de plus ne pouvait être stocké.',
    'ride.warning.clock':
        'L’horloge de cet appareil a été changée, ou il s’est mis en veille. Les heures et la durée peuvent être fausses.',
    'ride.warning.settings':
        'Les réglages ou le contrôleur ont changé pendant ce trajet.',
    'ride.group.ride': 'Trajet',
    'ride.group.energy': 'Énergie de la batterie',
    'ride.group.heat': 'Chaleur',
    'ride.group.rpm': 'Vitesse du moteur et vitesse GPS',
    'ride.group.hills': 'Relief (estimation)',
    'ride.number.duration': 'Durée',
    'ride.number.distance': 'Distance',
    'ride.number.averageSpeed': 'Vitesse moyenne',
    'ride.number.highestSpeed': 'Vitesse maximale',
    'ride.number.positive': 'Utilisée (courant positif)',
    'ride.number.positivePer': 'Utilisée pour {distance}',
    'ride.number.negative': 'Récupérée (courant négatif)',
    'ride.number.negativePer': 'Récupérée pour {distance}',
    'ride.number.controllerTempHighest': 'Contrôleur, maximum',
    'ride.number.controllerTempLimit': 'Contrôleur, limite',
    'ride.number.controllerTempNear':
        'Contrôleur, temps à moins de {margin} de la limite',
    'ride.number.controllerTempOver':
        'Contrôleur, temps à la limite ou au-dessus',
    'ride.number.motorTempHighest': 'Moteur, maximum',
    'ride.number.motorTempLimit': 'Moteur, première limite',
    'ride.number.motorTempNear':
        'Moteur, temps à moins de {margin} de la limite',
    'ride.number.motorTempOver': 'Moteur, temps à la limite ou au-dessus',
    'ride.number.rpmPerKmh': 'RPM pour chaque km/h',
    'ride.number.rpmPerMph': 'RPM pour chaque mph',
    'ride.number.rpmSpread': 'Plage habituelle, pour chaque {speed}',
    'ride.number.speedAt': 'Vitesse à 1000 RPM',
    'ride.number.climb': 'Montée',
    'ride.number.descent': 'Descente',
    'ride.number.lift': 'Énergie pour monter',
    'ride.number.drop': 'Énergie libérée en descendant',
    'ride.range': '{low} à {high} {unit}',
    'ride.tooRough': 'Trop approximatif pour le dire',
    'ride.weight': 'Poids total en {unit} : véhicule, conducteur et charge',
    'ride.weightInvalid': 'Saisissez un poids de {min} à {max} {unit}.',
    'ride.charts': 'Graphiques',
    'ride.axis': 'Graphiques selon',
    'ride.axis.time': 'Temps',
    'ride.axis.distance': 'Distance',
    'ride.chartHelp':
        'Pointez sur un graphique pour voir le même moment dans tous les autres. L’altitude est comptée à partir du départ.',
    'metric.gpsSpeed': 'Vitesse GPS',
    'metric.elevation': 'Changement d’altitude',

    // File
    'ride.file': 'Enregistrer dans un fichier',
    'ride.includeHills': 'Inclure le relief',
    'ride.includePositions': 'Inclure les positions',
    'ride.save': 'Enregistrer le fichier de trajet',

    // Comparing
    'ride.compare': 'Comparer',
    'ride.compareWith': 'Autre trajet',
    'ride.compareNone': 'Il faut pour cela un deuxième trajet.',
    'ride.compareTitle': 'Deux trajets',
    'ride.compareBack': 'Retour au trajet',
    'ride.first': 'Premier',
    'ride.second': 'Deuxième',
    'ride.value': 'Valeur',
    'ride.settings': 'Réglages différents',
    'ride.settingsSame': 'Les réglages sont identiques.',
    'ride.settingsUnknown':
        'Les réglages d’un de ces trajets n’ont pas été lus, ils ne peuvent donc pas être comparés.',
};
