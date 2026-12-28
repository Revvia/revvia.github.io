import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The French texts of en-us-ride.ts, in the same order
export const frRide: LanguageData = {
    'ride.page': 'Trajet',
    'tab.speedometer': 'Compteur',
    'tab.rides': 'Trajets',

    // GPS
    'gps.title': 'Vitesse par GPS',
    'gps.explainHtml': html`
        <p>
            Le GPS de votre téléphone ou ordinateur est utilisé pour mesurer la
            vitesse, la distance et l’altitude. Cela fonctionne avec ou sans
            contrôleur. Votre navigateur va ensuite vous demander
            l’autorisation.
        </p>
        <ul>
            <li>
                Votre position est stockée seulement dans les trajets que vous
                enregistrez, sur cet appareil. Revvia ne l’envoie jamais sur
                Internet, et il n’y a pas de carte.
            </li>
            <li>
                Quand vous enregistrez un trajet dans un fichier à partager, les
                positions et le relief sont omis, sauf si vous choisissez de les
                inclure.
            </li>
            <li>
                Le GPS est utilisé seulement quand le compteur est ouvert ou
                qu’un trajet est en cours d’enregistrement. Vous pouvez le
                désactiver à nouveau ici.
            </li>
        </ul>
    `,
    'gps.turnOn': 'Activer le GPS',
    'gps.turnOff': 'Désactiver le GPS',
    'gps.signal.checking': 'Vérification du GPS',
    'gps.signal.denied':
        'Le navigateur n’autorise pas Revvia à utiliser la position. Autorisez-la dans les réglages du navigateur pour ce site, et vérifiez que la localisation est activée.',
    'gps.signal.good': 'Bon signal GPS',
    'gps.signal.lost': 'Pas de signal GPS',
    'gps.signal.off': 'Le GPS est désactivé',
    'gps.signal.unsupported':
        'Ce navigateur ne fournit pas la position aux pages web.',
    'gps.signal.waiting':
        'En attente du GPS. Cela fonctionne mieux à l’extérieur.',
    'gps.signal.weak': 'Signal GPS faible',
    'gps.accuracy': 'position ± {accuracy}',
    'gps.derived':
        'Cet appareil ne donne pas de vitesse, elle est donc calculée à partir des positions. Elle a quelques secondes de retard et est moins exacte.',
    'gps.retry': 'Réessayer',
    'gps.unknownSpeed': 'Vitesse inconnue',
    'gps.notice':
        'Regardez la route, et non ceci. Démarrez avant de rouler et ne touchez à rien en roulant. Cela ne remplace pas le compteur de vitesse du véhicule.',
    'gps.units':
        'Les unités peuvent être changées dans les « Réglages de l’app ».',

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
    'ride.nothing.lost':
        'Rien n’est encore enregistré. Le GPS n’a pas de signal, et le contrôleur n’est pas connecté.',
    'ride.nothing.waiting':
        'Rien n’est encore enregistré. Le GPS n’a pas de signal, et le contrôleur n’est pas connecté.',
    'ride.lost':
        'Rien n’est enregistré en ce moment. Le trajet continue quand le contrôleur ou le GPS est de retour.',
    'ride.lost.controller':
        'Le contrôleur n’est plus connecté. Seul le GPS est enregistré jusqu’à ce que vous le reconnectiez.',
    'ride.noSignal':
        'Le GPS n’a pas de signal, il n’y a donc ni vitesse, ni distance, ni altitude jusqu’à son retour. Le contrôleur est enregistré.',
    'ride.onlyGps':
        'Le contrôleur n’est pas connecté, donc seul le GPS est enregistré, avec vos positions. Elles restent sur cet appareil. Le contrôleur est ajouté quand vous vous connectez.',
    'ride.withGps':
        'Le GPS est activé, donc un trajet contient aussi vos positions. Elles restent sur cet appareil.',
    'ride.onlyController':
        'Sans GPS, il n’y a ni vitesse, ni distance, ni altitude. Vous pouvez l’activer dans l’onglet « Compteur ».',
    'ride.keepOpen':
        'Gardez Revvia ouvert et au premier plan. Les navigateurs ne donnent pas de données aux pages cachées.',
    'ride.empty':
        'Il n’y avait rien à enregistrer, donc aucun trajet n’a été stocké.',
    'ride.bar': 'Trajet en cours d’enregistrement',
    'ride.bar.cutOff': 'Le dernier trajet a été coupé.',
    'ride.bar.problem': 'Il y a eu un problème avec un trajet.',
    'ride.cutOffNews':
        'Le dernier trajet a été coupé, car la page a été fermée ou rechargée. Tout ce qui précède est stocké. Rien n’est enregistré maintenant. Démarrez un nouveau trajet pour continuer.',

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
    'ride.notePlaceholder':
        'Qu’y avait-il de particulier ? Par exemple, un réglage modifié',
    'ride.warning.cutOff':
        'La fin manque, car la page a été fermée ou rien de plus ne pouvait être stocké.',
    'ride.warning.hiddenOnce':
        'Revvia a été une fois en arrière-plan. Il y a une lacune, car les navigateurs arrêtent alors les données.',
    'ride.warning.hidden':
        'Revvia a été {count} fois en arrière-plan. Il y a des lacunes, car les navigateurs arrêtent alors les données.',
    'ride.warning.clock':
        'L’horloge de cet appareil a été changée, ou il s’est mis en veille. Les heures et la durée peuvent être fausses.',
    'ride.warning.distance':
        'La distance n’est connue que pour {known} sur {all}. Le reste n’avait pas de bon signal GPS et n’est pas compté.',
    'ride.warning.noDistance':
        'La distance n’est pas connue. Le GPS a donné des positions, mais trop rarement, pas assez exactes ou sans vitesse.',
    'ride.warning.calculated':
        'Des vitesses ont été calculées à partir des positions, car cet appareil ne les a pas toutes données. La vitesse maximale serait trop inexacte, elle manque donc.',
    'ride.warning.energy':
        'L’énergie n’est connue que pour {known} sur {all}. Le reste n’avait pas de données du contrôleur et n’est pas compté.',
    'ride.warning.noEnergy':
        'L’énergie n’est pas connue. Le contrôleur a donné des valeurs, mais trop rarement.',
    'ride.warning.settings':
        'Les réglages ou le contrôleur ont changé pendant ce trajet.',
    'ride.warning.noHills':
        'Le relief a été omis lors de l’enregistrement de ce fichier, il n’y a donc pas d’altitude. La personne qui l’a enregistré peut l’inclure.',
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
    'ride.help.energy':
        'Tension de la batterie multipliée par le courant de batterie, additionnée. Un courant négatif charge probablement la batterie, car l’exemple dans la documentation du protocole l’a en même temps que « Regen ». Personne ne l’a encore confirmé sur un véhicule. Les valeurs pour {distance} nécessitent au moins 500 m (0,3 mi) avec à la fois le GPS et le contrôleur.',
    'ride.help.heat':
        'Les limites sont celles des réglages du contrôleur, à partir desquelles il commence à réduire la puissance. S’il n’y a pas de limites ici, les réglages n’ont pas été lus.',
    'ride.help.rpm':
        'À partir des parties du trajet avec une vitesse stable d’au moins 20 km/h (12 mph) et un bon signal GPS. Pour vérifier l’écran du véhicule : divisez la vitesse du moteur (RPM) par la vitesse affichée au même moment. Si le résultat est inférieur au nombre indiqué ici, l’écran affiche trop. Ne lisez jamais de nombres en roulant. Laissez un passager le faire, ou laissez une caméra filmer les deux.',
    'ride.help.rpmMissing':
        'Cela nécessite au moins 5 parties de 5 secondes avec une vitesse stable d’au moins 20 km/h (12 mph), un bon signal GPS, et le contrôleur.',
    'ride.help.hills':
        'L’altitude donnée par un téléphone est souvent fausse de 10 m (33 ft), et l’erreur change lentement, ce qui ressemble à des côtes. Un téléphone ne peut donc pas montrer les petites côtes. Le premier nombre ne contient que les côtes d’au moins {threshold}. Le deuxième contient chaque petit changement, les erreurs aussi. La vraie valeur est très probablement entre les deux, mais de très courtes côtes peuvent manquer dans les deux. Les premières altitudes d’un trajet sont souvent fausses, et aussi les premières après une perte du signal. Une côte qui se trouve seulement dans les 2 minutes qui suivent ne compte donc pas. Quand les deux nombres sont trop éloignés, ou s’il n’y a pas de grande côte, il n’y a pas de nombre. L’énergie est seulement le poids multiplié par la hauteur. La batterie fournit plus que cela, car une partie est perdue en chaleur. Descendre fait aussi avancer le véhicule, donc ne soustrayez pas cela de l’énergie utilisée pour comparer des trajets.',
    'ride.help.hillsMissing':
        'Cela nécessite des altitudes et un bon signal GPS pour presque tout le trajet, et au moins 500 m (0,3 mi). Quand le téléphone répète la même altitude pendant plus d’une minute de conduite, elle n’est pas utilisée.',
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
    'ride.fileHelp':
        'Pour une sauvegarde, un autre appareil, ou quelqu’un qui vous aide, y compris une IA. Le fichier contient toujours toutes les autres valeurs, votre note, le poids, la date et l’heure, et les réglages du contrôleur. Les positions, les altitudes et les montées et descentes totales n’y sont que si vous les choisissez ci-dessous. L’heure dans le nom du fichier est en UTC, elle ne montre donc pas votre fuseau horaire. Rien n’est envoyé sur Internet.',
    'ride.includeHills': 'Inclure le relief',
    'ride.includePositions': 'Inclure les positions',
    'ride.placesHelp':
        'Ne partagez ce fichier qu’avec des personnes de confiance. Il contient toujours votre note, le poids, la vitesse, la distance et, avec le contrôleur, la puissance. La puissance montre aussi à peu près où le trajet montait. Avec une carte, un programme peut parfois en déduire votre itinéraire, et donc où vous habitez. Avec le relief, c’est beaucoup plus facile. Les positions le montrent directement. Pour une sauvegarde, incluez les deux.',
    'ride.save': 'Enregistrer le fichier de trajet',

    // Comparing
    'ride.compare': 'Comparer',
    'ride.compareHelp':
        'Affiche un autre trajet à côté de celui-ci, et ce qui est différent dans les réglages.',
    'ride.compareFair':
        'Comparez des trajets sur le même itinéraire, avec une météo semblable, et avec un contrôleur aussi chaud au départ. Sinon, la chaleur et l’énergie diffèrent sans aucune modification des réglages.',
    'ride.compareMissing':
        '« - » signifie que ce n’est pas connu pour ce trajet. L’énergie pour le relief nécessite le poids, que vous pouvez saisir sur la page de chaque trajet.',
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
