import { html } from 'fudgel';
import type { TranslatedTerms } from '../../i18n/terms';

// See "The terms of use" in ../README.md before changing anything here.
export const terms: TranslatedTerms = {
    english: '9d45b7ecc25dd9ec',
    html: html`
        <p>
            Al usar este software, la persona o entidad ("el usuario") acepta
            las siguientes condiciones:
        </p>
        <ul>
            <li>
                <b>RIESGO:</b> Este software se proporciona "tal cual", sin
                garantías de ningún tipo. El autor y los colaboradores no son
                responsables de ningún daño ni pérdida. El uso del software es
                por cuenta y riesgo del propio usuario.
            </li>
            <li>
                <b>AJUSTES:</b> Este software puede cambiar los ajustes de un
                controlador de motor. Unos ajustes equivocados o una escritura
                fallida pueden hacer que un vehículo sea peligroso, dañarlo o
                dejar inutilizable el controlador, y el usuario es responsable
                de comprobar los ajustes y de probar el vehículo de forma segura
                antes de usarlo. El autor y los colaboradores intentan evitar
                errores, pero no asumen ninguna responsabilidad por ningún daño
                causado por este software.
            </li>
            <li>
                <b>FIRMWARE:</b> Este software puede reemplazar el firmware de
                un controlador de motor por un archivo que el usuario elige. Un
                archivo equivocado o una carga interrumpida del firmware pueden
                hacer que un vehículo sea peligroso o dejar inutilizable el
                controlador, y el usuario es responsable de elegir el archivo
                correcto y de probar el vehículo de forma segura antes de
                usarlo.
            </li>
            <li>
                <b>LEGALIDAD:</b> Este software solo debe usarse con fines
                lícitos y éticos. No puede usarse en ninguna jurisdicción en la
                que dicho uso sea ilícito o imponga obligaciones al autor o a
                los colaboradores.
            </li>
            <li>
                <b>ALCANCE:</b> Si se usa en nombre de una organización, empresa
                u otra entidad jurídica, el usuario afirma que tiene la
                autoridad para vincular a esa entidad a estas condiciones, que
                entonces se aplicarán tanto al usuario individual como a la
                entidad.
            </li>
        </ul>
        <p>
            Considere también realizar un acto espontáneo de bondad por otra
            persona, sin esperar nada a cambio. Juntos podemos hacer del mundo
            un lugar más amable.
        </p>
    `,
    version: 3,
};
