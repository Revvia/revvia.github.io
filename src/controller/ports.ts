import { FieldDef, fields } from '../fields';
import { PortId, portIds } from './port-functions';
import { readField, Settings } from './field-values';

export interface PortSettings {
    // A CAN channel, A to H, if the function is to select it
    channel: string | null;
    function: number;
    id: PortId;
    io: boolean;
    la: boolean;
    mode: string;
    name: string;
    sw: boolean;
}

export const readPorts = (settings: Settings): PortSettings[] =>
    portIds.map((id) => {
        const value = (field: FieldDef) => readField(settings, field);
        const program = value(fields[`port${id}Program`]);

        return {
            channel: program >= 120 ? 'HGFEDCBA'[program - 120] : null,
            function: program,
            id,
            io: !!value(fields[`port${id}Io`]),
            la: !!value(fields[`port${id}La`]),
            // Bits of U and D. Neither is F. Both isn't known to happen.
            mode: ['F', 'U', 'D', 'U+D'][value(fields[`port${id}Fud`])],
            name: id.toUpperCase(),
            sw: !!value(fields[`port${id}Sw`]),
        };
    });

// The ports that select the CAN ID. Normally there is one at most.
export const canIdPorts = (settings: Settings) =>
    readPorts(settings).filter((port) => port.channel);
