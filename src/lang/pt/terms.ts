import { html } from 'fudgel';
import type { TranslatedTerms } from '../../i18n/terms';

// See "The terms of use" in ../README.md before changing anything here.
export const terms: TranslatedTerms = {
    english: '9d45b7ecc25dd9ec',
    html: html`
        <p>
            Ao usar este software, a pessoa física ou a entidade ("o usuário")
            concorda com os seguintes termos:
        </p>
        <ul>
            <li>
                <b>RISCO:</b> Este software é fornecido "como está", sem
                garantias de qualquer tipo. O autor e os contribuidores não são
                responsáveis por quaisquer danos ou perdas. O uso do software é
                por conta e risco do próprio usuário.
            </li>
            <li>
                <b>CONFIGURAÇÕES:</b> Este software pode alterar as
                configurações de um controlador de motor. Configurações erradas
                ou uma gravação que falhou podem tornar um veículo perigoso,
                danificá-lo ou tornar o controlador inutilizável, e o usuário é
                responsável por verificar as configurações e testar o veículo
                com segurança antes de usá-lo. O autor e os contribuidores
                tentam evitar erros, mas não assumem nenhuma responsabilidade
                por qualquer dano causado por este software.
            </li>
            <li>
                <b>FIRMWARE:</b> Este software pode substituir o firmware de um
                controlador de motor por um arquivo que o usuário escolhe. Um
                arquivo errado ou um carregamento interrompido do firmware podem
                tornar um veículo perigoso ou tornar o controlador inutilizável,
                e o usuário é responsável por escolher o arquivo certo e testar
                o veículo com segurança antes de usá-lo.
            </li>
            <li>
                <b>LEGALIDADE:</b> Este software só deve ser usado para fins
                lícitos e éticos. Ele não pode ser usado em nenhuma jurisdição
                em que tal uso seja ilícito ou imponha obrigações ao autor ou
                aos contribuidores.
            </li>
            <li>
                <b>ÂMBITO:</b> Se o software for usado em nome de uma
                organização, empresa ou outra entidade jurídica, o usuário
                afirma que tem autoridade para vincular essa entidade a estes
                termos, que então se aplicarão tanto ao usuário individual
                quanto à entidade.
            </li>
        </ul>
        <p>
            Considere também, por favor, realizar um ato espontâneo de gentileza
            por outra pessoa, sem esperar nada em troca. Juntos, podemos tornar
            o mundo um lugar mais gentil.
        </p>
    `,
    version: 3,
};
