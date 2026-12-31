import { html } from 'fudgel';
import type { TranslatedTerms } from '../../i18n/terms';

// See "The terms of use" in ../README.md before changing anything here.
export const terms: TranslatedTerms = {
    english: '9d45b7ecc25dd9ec',
    html: html`
        <p>
            En utilisant ce logiciel, la personne physique ou l’entité
            (« l’utilisateur ») accepte les conditions suivantes :
        </p>
        <ul>
            <li>
                <b>RISQUE :</b> Ce logiciel est fourni « en l’état », sans
                garantie d’aucune sorte. L’auteur et les contributeurs ne sont
                responsables d’aucun dommage ni d’aucune perte. L’utilisation du
                logiciel se fait aux propres risques de l’utilisateur.
            </li>
            <li>
                <b>RÉGLAGES :</b> Ce logiciel peut modifier les réglages d’un
                contrôleur de moteur. De mauvais réglages ou une écriture qui a
                échoué peuvent rendre un véhicule dangereux, l’endommager, ou
                rendre le contrôleur inutilisable, et il incombe à l’utilisateur
                de vérifier les réglages et de tester le véhicule en toute
                sécurité avant de l’utiliser. L’auteur et les contributeurs
                essaient d’éviter les erreurs, mais n’assument aucune
                responsabilité pour tout dommage causé par ce logiciel.
            </li>
            <li>
                <b>FIRMWARE :</b> Ce logiciel peut remplacer le firmware d’un
                contrôleur de moteur par un fichier choisi par l’utilisateur. Un
                mauvais fichier ou un téléversement interrompu peut rendre un
                véhicule dangereux ou rendre le contrôleur inutilisable, et il
                incombe à l’utilisateur de choisir le bon fichier et de tester
                le véhicule en toute sécurité avant de l’utiliser.
            </li>
            <li>
                <b>LÉGALITÉ :</b> Ce logiciel doit être utilisé uniquement à des
                fins licites et éthiques. Il ne peut être utilisé dans aucune
                juridiction où une telle utilisation est illicite ou impose des
                obligations à l’auteur ou aux contributeurs.
            </li>
            <li>
                <b>PORTÉE :</b> En cas d’utilisation pour le compte d’une
                organisation, d’une entreprise ou d’une autre entité juridique,
                l’utilisateur affirme qu’il a le pouvoir d’engager cette entité
                à respecter ces conditions, qui s’appliquent alors à la fois à
                l’utilisateur individuel et à l’entité.
            </li>
        </ul>
        <p>
            Veuillez aussi envisager d’accomplir spontanément un acte de
            gentillesse pour quelqu’un d’autre, sans rien attendre en retour.
            Ensemble, nous pouvons rendre le monde plus bienveillant.
        </p>
    `,
    version: 3,
};
