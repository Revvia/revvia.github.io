import { FieldName, fieldNames, fields } from '../fields';
import { fieldOptions } from './field-values';

export interface LayoutRow {
    // The language file has "field.<name>" as the label and "fieldHelp.<name>"
    // as the explanation.
    field: FieldName;
    // Where it is in the EM_V3-40 software, with its Chinese label
    original: string;
}

export interface LayoutGroup {
    // The language file has "group.<id>"
    id: string;
    rows: LayoutRow[];
}

export interface LayoutTab {
    // The language file has "tab.<id>"
    id: string;
    groups: LayoutGroup[];
}

const row = (field: FieldName, original: string): LayoutRow => ({
    field,
    original,
});

// The settings on each tab. Move a line to move a setting. The ports aren't in
// here, because they are all the same. See ports.ts.
export const settingsTabs: LayoutTab[] = [
    {
        id: 'basic',
        groups: [
            {
                id: 'battery',
                rows: [
                    row('voltage', 'Page 1, Battery Voltage(V), 电池电压'),
                    row('overvoltage', 'Page 1, Overvoltage(V), 过压'),
                    row(
                        'softUndervoltage',
                        'Page 1, Soft undervoltage(V), 软欠压'
                    ),
                    row('underVoltage', 'Page 1, Undervoltage(V), 欠压'),
                    row(
                        'undervoltageVariation',
                        'Page 1, Undervoltage variation, 欠压回差'
                    ),
                    row(
                        'voltageCalibration',
                        'Debug panel, vol cal, 电压标定值'
                    ),
                    row(
                        'doubleVoltageDetection',
                        'Page 3, Double-voltage, 双模使能'
                    ),
                    row(
                        'doubleVoltageDetectHigh',
                        'Page 3, Low/Hige, 低压/高压'
                    ),
                ],
            },
            {
                id: 'current',
                rows: [
                    row(
                        'busCurrentLimit',
                        'Page 1, Busbar current(A), 母线限流'
                    ),
                    row('phaseCurrentMax', 'Page 1, Phase current, 相线限流值'),
                    row(
                        'currentCalibration',
                        'Debug panel, cur cal, 电流标定值'
                    ),
                ],
            },
            {
                id: 'throttle',
                rows: [
                    row(
                        'throttleLowProtect',
                        'Page 1, low protect value, 低保护值'
                    ),
                    row('throttleStart', 'Page 1, start voltage, 启始电压'),
                    row(
                        'throttleEnd',
                        'Page 1, the end of the voltage, 结束电压'
                    ),
                    row(
                        'throttleHighProtect',
                        'Page 1, high protect value, 高保护值'
                    ),
                ],
            },
            {
                id: 'start',
                rows: [
                    row('startingTorque', 'Page 1, start torque, 起始扭矩'),
                    row(
                        'torqueSmoothingFactor',
                        'Page 1, combinative torque, 结合扭矩'
                    ),
                    row('rateOfRise', 'Page 1, rate of rise, 上升斜率'),
                    row('rateOfDecline', 'Page 1, rate of decline, 下降斜率'),
                    row('softStart', 'Page 2, Soft start enabled, 软启动使能'),
                    row(
                        'softStartGrade',
                        'Page 2, Soft start grade, 软启动级别'
                    ),
                    row('secureBoot', 'Page 3, Secure boot, 安全启动使能'),
                ],
            },
            {
                id: 'device',
                rows: [
                    row('model', 'Page 1, Model, 产品型号'),
                    row('brand', 'Page 1, brand, 厂家品牌'),
                    row('softwareVersion', 'Page 1, SW, 软件版本'),
                    row('hardwareVersion', 'Page 1, HW, 硬件版本'),
                ],
            },
        ],
    },
    {
        id: 'gears',
        groups: [
            {
                id: 'gearSpeed',
                rows: [
                    row('maxRpmGear1', 'Page 2, Low(%) left, 低速'),
                    row('maxRpmGear2', 'Page 2, Mid(%) left, 中速'),
                    row('maxRpmGear3', 'Page 2, Hige(%) left, 高速'),
                ],
            },
            {
                id: 'gearCurrent',
                rows: [
                    row('gear1AmpMax', 'Page 2, Low(%) right, 低速'),
                    row('gear2AmpMax', 'Page 2, Mid(%) right, 中速'),
                ],
            },
            {
                id: 'gearSelection',
                rows: [
                    row(
                        'gearChangingSwitch',
                        'Page 2, Button/Switch 3 speed, 点动三速/拨动三速'
                    ),
                    row(
                        'defaultGear',
                        'Page 2, Three speed default gear, 三速默认档位'
                    ),
                ],
            },
            {
                id: 'sportMode',
                rows: [
                    row(
                        'sportCurrentLimit',
                        'Page 2, Current-Limiting(A), 限流'
                    ),
                    row(
                        'fluxWeakening',
                        'Page 2, Flux-Weakening Value left, 弱磁值'
                    ),
                    row(
                        'sportModeTimeLimit',
                        'Page 2, Automatic logout enadlers, 自动退出使能'
                    ),
                    row(
                        'sportModeDuration',
                        'Page 2, Logout time(S), 退出时间'
                    ),
                    row(
                        'sportModeRecoveryTime',
                        'Page 2, Recovery time(S), 恢复时间'
                    ),
                ],
            },
            {
                id: 'speedLimits',
                rows: [
                    row(
                        'speedLimiter',
                        'Page 2, Speed limited enable, 限速使能'
                    ),
                    row('speedLimit', 'Page 2, Speed ratio(%), 限速比例'),
                    row(
                        'reverseSpeedMax',
                        'Page 3, Reversing the speed limit(%), 倒车限速'
                    ),
                    row('cruiseControl', 'Page 3, Cruise, 巡航使能'),
                ],
            },
            {
                id: 'hills',
                rows: [
                    row(
                        'hillDescentControlHDC',
                        'Page 2, HDC Enable, 下坡电刹车辅助使能'
                    ),
                    row(
                        'hillDescentControlSpeed',
                        'Page 2, HDC lowrst speed, 电刹车使能最低速度值'
                    ),
                    row(
                        'hillHoldControlHHC',
                        'Page 2, HHC Enable, 坡道起步驻车辅助使能'
                    ),
                ],
            },
            {
                id: 'walkAssist',
                rows: [
                    row(
                        'movingVehicleBooster',
                        'Page 3, Moving venicle booster, 移车助力使能'
                    ),
                    row(
                        'movingVehicleBoosterSpeed',
                        'Page 3, Moving venicle booster Speed ratio(%), 移车助力限速'
                    ),
                    row(
                        'movingVehicleBoosterTorque',
                        'Page 3, Moving venicle booster torque, 移车助力扭矩值'
                    ),
                ],
            },
        ],
    },
    {
        id: 'motor',
        groups: [
            {
                id: 'motorProfile',
                rows: [
                    row('motorVType', 'Page 3, Motor type, 电机类型'),
                    row('polePairs', 'Page 3, Pole pairs, 电机极对数'),
                    row(
                        'hallShiftAngle',
                        'Page 3, Hall shift Angle, 霍尔相移角'
                    ),
                    row(
                        'exchangeHallYellowBlue',
                        'Page 3, exchange hall wire color Yellow-Blue, 霍尔黄蓝对调'
                    ),
                    row(
                        'exchangePhaseBlueGreen',
                        'Page 3, exchange phase wire color Blue-Green, 相线蓝绿对调'
                    ),
                    row(
                        'motorRotationReversed',
                        'Page 3, positive inversion, 正反转'
                    ),
                ],
            },
            {
                id: 'motorTuning',
                rows: [
                    row(
                        'motorKP',
                        'Page 2, Hige Flux-Weakening Value left, 调整系数1'
                    ),
                    row(
                        'fluxWeakeningKI',
                        'Page 2, Flux-Weakening Value right, 弱磁值'
                    ),
                    row(
                        'weakFluxCalibration',
                        'Debug panel, weak flux, 弱磁系数值'
                    ),
                    row(
                        'fluxCompensation',
                        'Page 2, Flux-Weakening compensation, 弱磁补偿系数'
                    ),
                    row('overModulation', 'Page 2, Hige(%) right, 高速'),
                    row('damping', 'Page 3, T.C.2, 温度保护系数2'),
                ],
            },
            {
                id: 'phaseProtection',
                rows: [
                    row(
                        'startPhaseCurrent',
                        'Page 2, Mid Flux-Weakening Value left, 调整系数1'
                    ),
                    row(
                        'phaseLimitCurrent',
                        'Page 2, Hige Flux-Weakening Value right, 调整系数1'
                    ),
                    row(
                        'phaseLimitTime',
                        'Page 2, Mid Flux-Weakening Value right, 调整系数1'
                    ),
                ],
            },
            {
                id: 'temperature',
                rows: [
                    row(
                        'motorHighTemp',
                        'Page 3, Initial temperature, 起始保护温度'
                    ),
                    row(
                        'motorOverTemp',
                        'Page 3, Over-temperature, 过温保护温度'
                    ),
                    row(
                        'motorMaxTemp',
                        'Page 3, Max temperature, 最高保护温度'
                    ),
                    row('controllerTempLimit', 'Page 3, T.C.1, 温度保护系数1'),
                ],
            },
            {
                id: 'braking',
                rows: [
                    row(
                        'regenerativeBrakingEBS',
                        'Page 3, EBS ratio(%), EBS比例'
                    ),
                    row('lowBrake', 'Page 3, Low beake, 低刹使能'),
                ],
            },
            {
                id: 'speedometer',
                rows: [
                    row('speedometerOutputOneLin', 'Page 3, Out-put, 输出选择'),
                    row(
                        'speedometerAdjustment',
                        'Page 3, T.C.3, 温度保护系数3'
                    ),
                ],
            },
        ],
    },
];

// Checks at startup would only bother users, so test/layout.test.ts does this.
export const layoutProblems = (language: Record<string, string>) => {
    const shown = settingsTabs.flatMap((tab) =>
        tab.groups.flatMap((group) => group.rows.map((x) => x.field))
    );
    const needed = fieldNames.filter((x) => !x.startsWith('port'));
    const texts = [
        ...settingsTabs.map((x) => `tab.${x.id}`),
        ...settingsTabs.flatMap((x) => x.groups.map((y) => `group.${y.id}`)),
        ...shown.flatMap((x) => [`field.${x}`, `fieldHelp.${x}`]),
        ...fieldNames.flatMap((x) =>
            Object.values(fieldOptions(fields[x]) || {})
        ),
    ];

    return [
        ...needed
            .filter((x) => !shown.includes(x))
            .map((x) => `not shown: ${x}`),
        ...shown
            .filter((x, i) => shown.indexOf(x) !== i)
            .map((x) => `shown twice: ${x}`),
        ...texts.filter((x) => !language[x]).map((x) => `no text: ${x}`),
    ];
};
